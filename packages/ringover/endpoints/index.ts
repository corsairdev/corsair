import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { RingoverContext } from '../index';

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
		RingoverContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Ringover ' + id + ' input');
		const response = await send(
			ctx.key,
			method,
			path,
			parsed.data,
			emptyStatus,
		);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error('Invalid Ringover ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const outputformatnumber = z
	.object({
		raw: z.number().refine(Number.isInteger).optional(),
		country_code: z.string().optional(),
		country: z.string().optional(),
		e164: z.string().optional(),
		international: z.string().optional(),
		international_alt: z.string().optional(),
		national: z.string().optional(),
		national_alt: z.string().optional(),
		rfc3966: z.string().optional(),
		is_short_code: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputnumber = z
	.object({
		number: z.number().refine(Number.isInteger).optional(),
		label: z.string().optional(),
		type: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		ivr_id: z.number().refine(Number.isInteger).optional(),
		conference_id: z.number().refine(Number.isInteger).optional(),
		is_sms: z.boolean().optional(),
		is_sms_write: z.boolean().optional(),
		is_callable: z.boolean().optional(),
		format: outputformatnumber.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputuserfull = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		initial: z.string().optional(),
		color: z.string().optional(),
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		company: z.string().optional(),
		email: z.string().optional(),
		picture: z.string().optional(),
		concat_name: z.string().optional(),
		numbers: z.array(outputnumber).optional(),
		plan: z
			.object({
				id: z.number().refine(Number.isInteger).optional(),
				name: z.string().optional(),
				type: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		plantype: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputscenario = z
	.object({
		scenario_id: z.number().refine(Number.isInteger).optional(),
		ivr_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		color: z.string().optional(),
		scenario_type: z
			.enum(['menu', 'announce', 'queue', 'sms', 'webhook', 'input'])
			.optional(),
		is_default: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputivr = z
	.object({
		ivr_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		color: z
			.enum([
				'ff6b6b',
				'F06292',
				'BA68C8',
				'9575CD',
				'7986CB',
				'64B5F6',
				'4FC3F7',
				'4DD0E1',
				'4DB6AC',
				'81C784',
				'AED581',
				'DCE775',
				'FFD54F',
				'FFB74D',
				'FF8A65',
				'A1887F',
				'E0E0E0',
				'90A4AE',
			])
			.optional(),
		numbers: z.array(outputnumber).optional(),
		scenarios: z.array(outputscenario).optional(),
		is_open: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputconference = z
	.object({
		conference_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		numbers: z.array(outputnumber).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputtag = z
	.object({
		tag_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		color: z
			.enum([
				'ff6b6b',
				'F06292',
				'BA68C8',
				'9575CD',
				'7986CB',
				'64B5F6',
				'4FC3F7',
				'4DD0E1',
				'4DB6AC',
				'81C784',
				'AED581',
				'DCE775',
				'FFD54F',
				'FFB74D',
				'FF8A65',
				'A1887F',
				'E0E0E0',
				'90A4AE',
			])
			.optional(),
		description: z.string().optional(),
		creation_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputgrouplight = z
	.object({
		group_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		total_users_count: z.number().refine(Number.isInteger).optional(),
		color: z.string().optional(),
		is_jumper: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputteam = z
	.object({
		team_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		total_numbers_count: z.number().refine(Number.isInteger).optional(),
		numbers: z.array(outputnumber).optional(),
		total_users_count: z.number().refine(Number.isInteger).optional(),
		users: z.array(outputuserfull).optional(),
		total_ivrs_count: z.number().refine(Number.isInteger).optional(),
		ivrs: z.array(outputivr).optional(),
		total_conferences_count: z.number().refine(Number.isInteger).optional(),
		conferences: z.array(outputconference).optional(),
		total_tags_count: z.number().refine(Number.isInteger).optional(),
		tags: z.array(outputtag).optional(),
		total_groups_count: z.number().refine(Number.isInteger).optional(),
		groups: z.array(outputgrouplight).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputgrouplist = z
	.object({
		list_count: z.number().refine(Number.isInteger).optional(),
		list: z.array(outputgrouplight).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputgroupuser = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		initial: z.string().optional(),
		color: z.string().optional(),
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		company: z.string().optional(),
		email: z.string().optional(),
		picture: z.string().optional(),
		concat_name: z.string().optional(),
		ring_duration: z.number().refine(Number.isInteger).optional(),
		order: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputgroupfull = z
	.object({
		group_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		total_users_count: z.number().refine(Number.isInteger).optional(),
		color: z.string().optional(),
		is_jumper: z.boolean().optional(),
		users: z.array(outputgroupuser).nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputaddusergroup = z.array(z.number().refine(Number.isInteger));
const outputuserlist = z
	.object({
		list_count: z.number().refine(Number.isInteger).optional(),
		list: z.array(outputuserfull).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputtimeranges = z
	.object({
		day: z.number().refine(Number.isInteger).optional(),
		start: z.number().refine(Number.isInteger).optional(),
		end: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputuserplannings = z
	.object({
		team_id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		tz_identifier: z.string().optional(),
		tz_now: z.string().optional(),
		planning_enable: z.boolean().optional(),
		is_planning: z.boolean().optional(),
		is_snoozed: z.boolean().optional(),
		time_ranges: z.array(outputtimeranges).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputtimeranges = z.strictObject({
	day: z.number().refine(Number.isInteger).optional(),
	start: z.number().refine(Number.isInteger).optional(),
	end: z.number().refine(Number.isInteger).optional(),
});
const inputtimerangesshort = z.strictObject({
	start: z.number().refine(Number.isInteger).optional(),
	end: z.number().refine(Number.isInteger).optional(),
});
const outputuserpresences = z
	.object({
		team_id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		in_call: z.number().refine(Number.isInteger).optional(),
		connected_devices: z.number().refine(Number.isInteger).optional(),
		planning_enable: z.boolean().optional(),
		is_planning: z.boolean().optional(),
		is_planned_snooze: z.boolean().optional(),
		is_snoozed: z.boolean().optional(),
		snooze_type: z.string().optional(),
		snooze_end: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputsnoozelog = z
	.object({
		state: z.string().optional(),
		name: z.string().optional(),
		label: z.string().optional(),
		label_fr: z.string().optional(),
		label_en: z.string().optional(),
		label_es: z.string().optional(),
		comment: z.string().optional(),
		creation_date: z.string().optional(),
		end_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputsnoozeloglist = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		last_id_offset_setted: z.number().refine(Number.isInteger).optional(),
		limit_count_setted: z.number().refine(Number.isInteger).optional(),
		snooze_log_list_count: z.number().refine(Number.isInteger).optional(),
		snooze_log_list: z.array(outputsnoozelog).optional(),
		total_snooze_log_count: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputnumberlist = z
	.object({
		list_count: z.number().refine(Number.isInteger).optional(),
		list: z.array(outputnumber).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputivrwithoutnumber = z
	.object({
		ivr_id: z.number().refine(Number.isInteger).optional(),
		color: z
			.enum([
				'ff6b6b',
				'F06292',
				'BA68C8',
				'9575CD',
				'7986CB',
				'64B5F6',
				'4FC3F7',
				'4DD0E1',
				'4DB6AC',
				'81C784',
				'AED581',
				'DCE775',
				'FFD54F',
				'FFB74D',
				'FF8A65',
				'A1887F',
				'E0E0E0',
				'90A4AE',
			])
			.optional(),
		name: z.string().optional(),
		scenarios: z
			.array(
				z
					.object({
						scenario_id: z.number().refine(Number.isInteger).optional(),
						ivr_id: z.number().refine(Number.isInteger).optional(),
						name: z.string().optional(),
						color: z.string().optional(),
						scenario_type: z
							.enum(['menu', 'announce', 'queue', 'sms', 'webhook', 'input'])
							.optional(),
						is_default: z.boolean().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		is_open: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputivrlist = z
	.object({
		list_count: z.number().refine(Number.isInteger).optional(),
		list: z.array(outputivrwithoutnumber).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputscenariolist = z
	.object({
		list_count: z.number().refine(Number.isInteger).optional(),
		list: z.array(outputscenario).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputtaglist = z
	.object({
		list_count: z.number().refine(Number.isInteger).optional(),
		list: z.array(outputtag).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputconferencelist = z
	.object({
		list_count: z.number().refine(Number.isInteger).optional(),
		list: z.array(outputconference).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcalluserlight = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		initial: z.string().optional(),
		color: z.string().optional(),
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		company: z.string().optional(),
		email: z.string().optional(),
		picture: z.string().optional(),
		concat_name: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputivrlight = z
	.object({
		ivr_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		color: z
			.enum([
				'ff6b6b',
				'F06292',
				'BA68C8',
				'9575CD',
				'7986CB',
				'64B5F6',
				'4FC3F7',
				'4DD0E1',
				'4DB6AC',
				'81C784',
				'AED581',
				'DCE775',
				'FFD54F',
				'FFB74D',
				'FF8A65',
				'A1887F',
				'E0E0E0',
				'90A4AE',
			])
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcontact = z
	.object({
		contact_id: z.number().refine(Number.isInteger).optional(),
		is_shared: z.boolean().optional(),
		im_owner: z.string().optional(),
		social_service: z.string().nullable().optional(),
		social_service_id: z.string().optional(),
		social_profile_url: z.string().nullable().optional(),
		social_data: z.string().nullable().optional(),
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		company: z.string().optional(),
		concat_name: z.string().optional(),
		color: z.string().optional(),
		initial: z.string().optional(),
		profile_picture: z.string().nullable().optional(),
		creation_date: z.string().optional(),
		numbers: z.array(z.number().refine(Number.isInteger)).nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcallmediaerror = z
	.object({
		code: z.enum(['unavailable', 'error', 'invalid']).optional(),
		message: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcallsummary = z
	.object({
		status: z.string().optional(),
		language: z.string().optional(),
		text: z.string().nullable().optional(),
		error: outputcallmediaerror.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcalltranscription = z
	.object({
		status: z.string().optional(),
		status_message: z.string().optional(),
		duration: z.number().optional(),
		speech_duration: z.number().nullable().optional(),
		prediction_time: z.number().optional(),
		language: z.string().optional(),
		speeches: z
			.array(
				z
					.object({
						channelId: z.number().refine(Number.isInteger).optional(),
						speaker_id: z.number().refine(Number.isInteger).optional(),
						start: z.number().optional(),
						end: z.number().optional(),
						duration: z.number().optional(),
						text: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		error: outputcallmediaerror.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcall = z
	.object({
		cdr_id: z.number().refine(Number.isInteger).optional(),
		call_id: z.string().optional(),
		channel_id: z.string().optional(),
		type: z.string().optional(),
		direction: z.enum(['in', 'out']).optional(),
		is_answered: z.boolean().optional(),
		last_state: z
			.enum([
				'CANCELLED',
				'ANSWERED',
				'MISSED',
				'FAILED',
				'QUEUE_TIMEOUT',
				'BLIND_TRANSFERED',
				'VOICEMAIL',
				'PERMANENT_TRANSFERED',
				'NOANSWER_TRANSFERED',
				'FAX_RECEIVED',
				'FAX_FAILED',
				'FAX_OUT_SENT',
				'INCORRECT_PINCODE',
				'FAX_OUT_NOT_SENT',
				'ANNOUNCE',
			])
			.optional(),
		start_time: z.string().optional(),
		answered_time: z.string().optional(),
		end_time: z.string().optional(),
		incall_duration: z.number().refine(Number.isInteger).optional(),
		total_duration: z.number().refine(Number.isInteger).optional(),
		contact_number: z.string().optional(),
		queue_duration: z.number().optional(),
		ringing_duration: z.number().optional(),
		hold_duration: z.number().optional(),
		aftercall_duration: z.number().optional(),
		ivr_duration: z.number().optional(),
		hangup_by: z.string().optional(),
		from_number: z.string().optional(),
		to_number: z.string().optional(),
		note: z.string().optional(),
		star: z.string().optional(),
		tags: z.array(outputtag).optional(),
		voicemail: z.string().optional(),
		record: z.string().optional(),
		private_record: z.string().optional(),
		fax: z.string().optional(),
		user: outputcalluserlight.optional(),
		conference: outputconference.optional(),
		ivr: outputivrlight.optional(),
		contact: z.union([outputcontact, z.null()]).optional(),
		summary: z.union([outputcallsummary, z.null()]).optional(),
		transcription: z.union([outputcalltranscription, z.null()]).optional(),
		amd: z.boolean().optional(),
		is_archived: z.number().refine(Number.isInteger).optional(),
		scenario_name: z.string().optional(),
		scenario_id: z.string().optional(),
		digits_entered: z.array(z.string()).optional(),
		missed: z.string().optional(),
		notes: z.record(z.string(), z.json()).optional(),
		locations: z.string().optional(),
		groups: z.array(z.number().refine(Number.isInteger)).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcallslist = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		limit_count_setted: z.number().refine(Number.isInteger).optional(),
		limit_offset_setted: z.number().refine(Number.isInteger).optional(),
		last_id_offset_setted: z.number().refine(Number.isInteger).optional(),
		filter: z.string().optional(),
		call_list_count: z.number().refine(Number.isInteger).optional(),
		call_list: z.array(outputcall).optional(),
		total_call_count: z.number().refine(Number.isInteger).optional(),
		total_missed_call_count: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputivrfilter = z.strictObject({
	ivr_id: z.number().refine(Number.isInteger).optional(),
	numbers: z.array(z.int()).nullable().optional(),
	scenarios: z.array(z.number().refine(Number.isInteger)).nullable().optional(),
});
const inputcallsfilter = z.strictObject({
	filter: z.enum(['ALL', 'DIRECT', 'IVR', 'ADVANCED']).nullable().optional(),
	start_date: z.string().nullable().optional(),
	end_date: z.string().nullable().optional(),
	ascending_order: z.boolean().optional(),
	call_type: z
		.array(z.enum(['ANSWERED', 'MISSED', 'OUT', 'VOICEMAIL']))
		.nullable()
		.optional(),
	advanced: z
		.strictObject({
			ivrs: z.array(inputivrfilter).nullable().optional(),
			groups: z
				.array(z.number().refine(Number.isInteger))
				.nullable()
				.optional(),
			users: z.array(z.number().refine(Number.isInteger)).nullable().optional(),
			ext_numbers: z
				.array(z.number().refine(Number.isInteger))
				.nullable()
				.optional(),
			int_numbers: z
				.array(z.number().refine(Number.isInteger))
				.nullable()
				.optional(),
		})
		.nullable()
		.optional(),
	stars: z
		.array(z.enum(['STAR1', 'STAR2', 'STAR3', 'CHECK', 'WARNING']))
		.nullable()
		.optional(),
	contacts: z.array(z.number().refine(Number.isInteger)).nullable().optional(),
	tags: z.array(z.number().refine(Number.isInteger)).nullable().optional(),
	out_planning: z.boolean().nullable().optional(),
	no_digit: z.boolean().nullable().optional(),
	ringing: z.boolean().nullable().optional(),
	note: z.boolean().nullable().optional(),
	tag: z.boolean().nullable().optional(),
	short: z.boolean().nullable().optional(),
	long: z.boolean().nullable().optional(),
	amd: z.boolean().nullable().optional(),
	exclude_short_value: z
		.number()
		.refine(Number.isInteger)
		.nullable()
		.optional(),
	exclude_long_value: z.number().refine(Number.isInteger).nullable().optional(),
	limit_count: z.number().refine(Number.isInteger).nullable().optional(),
	limit_offset: z.number().refine(Number.isInteger).nullable().optional(),
	last_id_returned: z.number().refine(Number.isInteger).nullable().optional(),
});
const outputcallslistid = z
	.object({
		list_count: z.number().refine(Number.isInteger).optional(),
		list: z.array(outputcall).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputsurvey = z
	.object({
		channel_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		value: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputsurveyslist = z
	.object({
		total_count: z.number().refine(Number.isInteger).optional(),
		survey_list: z.array(outputsurvey).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputcurrentcallsfilter = z.strictObject({
	status: z
		.array(z.enum(['ANSWERED', 'RINGING']))
		.nullable()
		.optional(),
	interface: z
		.array(z.enum(['WEBRTC', 'SIP', 'MOBILE', 'APP']))
		.nullable()
		.optional(),
	direction: z.enum(['IN', 'OUT']).nullable().optional(),
	advanced: z
		.strictObject({
			ivrs: z.array(inputivrfilter).nullable().optional(),
			groups: z
				.array(z.number().refine(Number.isInteger))
				.nullable()
				.optional(),
			users: z.array(z.number().refine(Number.isInteger)).nullable().optional(),
		})
		.nullable()
		.optional(),
	limit_count: z.number().refine(Number.isInteger).nullable().optional(),
	limit_offset: z.number().refine(Number.isInteger).nullable().optional(),
});
const outputcurrentcall = z
	.object({
		call_id: z.string().optional(),
		type: z.string().optional(),
		direction: z.enum(['IN', 'OUT']).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		ivr_id: z.number().refine(Number.isInteger).optional(),
		from_number: z.string().optional(),
		to_number: z.string().optional(),
		interface: z.enum(['WEBRTC', 'SIP', 'MOBILE', 'APP']).nullable().optional(),
		status: z.enum(['ANSWERED', 'RINGING']).nullable().optional(),
		recording: z.boolean().optional(),
		mute: z.boolean().optional(),
		hold: z.boolean().optional(),
		channel_id: z.string().optional(),
		creation_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcurrentcallslist = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		limit_offset_setted: z.number().refine(Number.isInteger).optional(),
		limit_count_setted: z.number().refine(Number.isInteger).optional(),
		total_current_calls_count: z.number().refine(Number.isInteger).optional(),
		current_calls_list_count: z.number().refine(Number.isInteger).optional(),
		current_calls_list: z.array(outputcurrentcall).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcampaigncallscript = z
	.object({
		script_uuid: z.string().optional(),
		generic_uuid: z.string().optional(),
		name: z.string().optional(),
		data: z.string().optional(),
		is_enabled: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcampaigncalllistlight = z
	.object({
		campaign_calllist_uuid: z.string().optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		campaign_tags: z.array(z.number().refine(Number.isInteger)).optional(),
		users_list: z.array(z.number().refine(Number.isInteger)).optional(),
		groups_list: z.array(z.number().refine(Number.isInteger)).optional(),
		fifo_left_to_call: z.number().refine(Number.isInteger).optional(),
		update_date: z.string().optional(),
		creation_date: z.string().optional(),
		deletion_date: z.string().optional(),
		max_retry: z.number().refine(Number.isInteger).optional(),
		retry_time: z.number().refine(Number.isInteger).optional(),
		ivr_id: z.number().refine(Number.isInteger).optional(),
		start_date: z.string().optional(),
		campaign_count_numbers: z.number().refine(Number.isInteger).optional(),
		campaign_count_active_numbers: z
			.number()
			.refine(Number.isInteger)
			.optional(),
		campaign_count_users: z.number().refine(Number.isInteger).optional(),
		campaign_count_groups: z.number().refine(Number.isInteger).optional(),
		is_private: z.boolean().optional(),
		is_running: z.boolean().optional(),
		stop_reason: z.string().optional(),
		script: outputcampaigncallscript.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcampaigncalllistlist = z
	.object({
		team_id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		limit_offset_setted: z.number().refine(Number.isInteger).optional(),
		limit_count_setted: z.number().refine(Number.isInteger).optional(),
		campaign_calllist_list: z
			.array(outputcampaigncalllistlight)
			.nullable()
			.optional(),
		campaign_calllist_list_count: z
			.number()
			.refine(Number.isInteger)
			.optional(),
		total_team_campaigns: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcampaigncalllistarchivelogs = z
	.object({
		team_id: z.number().refine(Number.isInteger).optional(),
		archived_by_user_id: z.number().refine(Number.isInteger).optional(),
		unarchived_by_user_id: z.number().refine(Number.isInteger).optional(),
		archived_start_date: z.string().optional(),
		unarchived_start_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcampaigncallliststartlogs = z
	.object({
		team_id: z.number().refine(Number.isInteger).optional(),
		started_by_user_id: z.number().refine(Number.isInteger).optional(),
		stopped_by_user_id: z.number().refine(Number.isInteger).optional(),
		start_date: z.string().optional(),
		stop_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcampaigncalllistfull = z
	.object({
		campaign_calllist_uuid: z.string().optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		campaign_tags: z.array(z.number().refine(Number.isInteger)).optional(),
		users_list: z.array(z.number().refine(Number.isInteger)).optional(),
		groups_list: z.array(z.number().refine(Number.isInteger)).optional(),
		fifo_left_to_call: z.number().refine(Number.isInteger).optional(),
		update_date: z.string().optional(),
		creation_date: z.string().optional(),
		deletion_date: z.string().optional(),
		max_retry: z.number().refine(Number.isInteger).optional(),
		retry_time: z.number().refine(Number.isInteger).optional(),
		ivr_id: z.number().refine(Number.isInteger).optional(),
		start_date: z.string().optional(),
		campaign_count_numbers: z.number().refine(Number.isInteger).optional(),
		campaign_count_active_numbers: z
			.number()
			.refine(Number.isInteger)
			.optional(),
		campaign_count_users: z.number().refine(Number.isInteger).optional(),
		campaign_count_groups: z.number().refine(Number.isInteger).optional(),
		is_private: z.boolean().optional(),
		is_running: z.boolean().optional(),
		stop_reason: z.string().optional(),
		script: outputcampaigncallscript.optional(),
		total_numbers_list_count: z.number().refine(Number.isInteger).optional(),
		total_archive_logs: z.number().refine(Number.isInteger).optional(),
		archive_logs: z.array(outputcampaigncalllistarchivelogs).optional(),
		total_start_logs: z.number().refine(Number.isInteger).optional(),
		start_logs: z.array(outputcampaigncallliststartlogs).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputcampaigncallstart = z.strictObject({
	start_date: z.string().optional(),
});
const outputcampaigncalllistnumbers = z
	.object({
		number_id: z.number().refine(Number.isInteger).optional(),
		campaign_calllist_uuid: z.string().optional(),
		to_number: z.number().refine(Number.isInteger).optional(),
		to_number_format: outputformatnumber.optional(),
		retry: z.number().refine(Number.isInteger).optional(),
		max_retry: z.number().refine(Number.isInteger).optional(),
		done_date: z.string().optional(),
		creation_date: z.string().optional(),
		scheduled_callback_date: z.string().optional(),
		call_by_user_id: z.number().refine(Number.isInteger).optional(),
		call_id: z.number().refine(Number.isInteger).optional(),
		json_csv_infos: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcampaigncalllistnumberslist = z
	.object({
		campaign_calllist_uuid: z.string().optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		campaign_tags: z.array(z.number().refine(Number.isInteger)).optional(),
		users_list: z.array(z.number().refine(Number.isInteger)).optional(),
		groups_list: z.array(z.number().refine(Number.isInteger)).optional(),
		fifo_left_to_call: z.number().refine(Number.isInteger).optional(),
		update_date: z.string().optional(),
		creation_date: z.string().optional(),
		deletion_date: z.string().optional(),
		max_retry: z.number().refine(Number.isInteger).optional(),
		retry_time: z.number().refine(Number.isInteger).optional(),
		ivr_id: z.number().refine(Number.isInteger).optional(),
		start_date: z.string().optional(),
		campaign_count_numbers: z.number().refine(Number.isInteger).optional(),
		campaign_count_active_numbers: z
			.number()
			.refine(Number.isInteger)
			.optional(),
		campaign_count_users: z.number().refine(Number.isInteger).optional(),
		campaign_count_groups: z.number().refine(Number.isInteger).optional(),
		is_private: z.boolean().optional(),
		is_running: z.boolean().optional(),
		stop_reason: z.string().optional(),
		script: outputcampaigncallscript.optional(),
		limit_offset_setted: z.number().refine(Number.isInteger).optional(),
		limit_count_setted: z.number().refine(Number.isInteger).optional(),
		total_numbers_list_count: z.number().refine(Number.isInteger).optional(),
		numbers_list: z.array(outputcampaigncalllistnumbers).nullable().optional(),
		numbers_list_len: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputcampaigncalllistaddnumbers = z.strictObject({
	to_numbers: z
		.array(
			z.strictObject({
				to_number: z.int().optional(),
				priority_order: z.int().optional(),
				json_csv_infos: z.string().optional(),
			}),
		)
		.optional(),
});
const outputnumberresp = z
	.object({ to_number: z.number().refine(Number.isInteger).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcampaigncalllistaddnumbersresponse = z
	.object({
		numbers_added_in_queue: z.array(outputnumberresp).optional(),
		numbers_already_in_queue: z.array(outputnumberresp).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputcampaigncalllistnumbersaddcolumns = z.strictObject({
	name: z.string(),
	numbers_data: z.record(z.string(), z.string()).optional(),
});
const inputcampaigncalllistnumberrenamecolumn = z.strictObject({
	old_name: z.string(),
	new_name: z.string(),
});
const inputcampaigncalllistnumbercolumn = z.strictObject({
	name: z.string(),
	in_social_data: z.boolean().optional(),
});
const inputcampaigncalllistnumberswitchcolumn = z.strictObject({
	column1: inputcampaigncalllistnumbercolumn.optional(),
	column2: inputcampaigncalllistnumbercolumn.optional(),
});
const outputcampaigncalllistgroups = z
	.object({
		campaign_calllist_uuid: z.string().optional(),
		group_id: z.number().refine(Number.isInteger).optional(),
		creation_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcampaigncalllistgroupslist = z
	.object({
		campaign_calllist_uuid: z.string().optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		campaign_tags: z.array(z.number().refine(Number.isInteger)).optional(),
		users_list: z.array(z.number().refine(Number.isInteger)).optional(),
		groups_list: z.array(outputcampaigncalllistgroups).nullable().optional(),
		fifo_left_to_call: z.number().refine(Number.isInteger).optional(),
		update_date: z.string().optional(),
		creation_date: z.string().optional(),
		deletion_date: z.string().optional(),
		max_retry: z.number().refine(Number.isInteger).optional(),
		retry_time: z.number().refine(Number.isInteger).optional(),
		ivr_id: z.number().refine(Number.isInteger).optional(),
		start_date: z.string().optional(),
		campaign_count_numbers: z.number().refine(Number.isInteger).optional(),
		campaign_count_active_numbers: z
			.number()
			.refine(Number.isInteger)
			.optional(),
		campaign_count_users: z.number().refine(Number.isInteger).optional(),
		campaign_count_groups: z.number().refine(Number.isInteger).optional(),
		is_private: z.boolean().optional(),
		is_running: z.boolean().optional(),
		stop_reason: z.string().optional(),
		script: outputcampaigncallscript.optional(),
		limit_offset_setted: z.number().refine(Number.isInteger).optional(),
		limit_count_setted: z.number().refine(Number.isInteger).optional(),
		total_groups_list_count: z.number().refine(Number.isInteger).optional(),
		groups_list_len: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputcampaigncalllistgroupscreate = z.strictObject({
	to_groups: z.array(z.number().refine(Number.isInteger)).optional(),
});
const outputcampaigncalllistgroupscreateresponse = z
	.object({
		groups_added_in_queue: z
			.array(z.number().refine(Number.isInteger))
			.optional(),
		groups_already_in_queue: z
			.array(z.number().refine(Number.isInteger))
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcampaigncalllistgroupsdeleteresponse = z
	.object({
		groups_deleted_from_queue: z
			.array(z.number().refine(Number.isInteger))
			.optional(),
		groups_not_in_queue: z
			.array(z.number().refine(Number.isInteger))
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcampaigncalllistusers = z
	.object({
		campaign_calllist_uuid: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		creation_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcampaigncalllistuserslist = z
	.object({
		campaign_calllist_uuid: z.string().optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		campaign_tags: z.array(z.number().refine(Number.isInteger)).optional(),
		users_list: z.array(outputcampaigncalllistusers).nullable().optional(),
		groups_list: z.array(z.number().refine(Number.isInteger)).optional(),
		fifo_left_to_call: z.number().refine(Number.isInteger).optional(),
		update_date: z.string().optional(),
		creation_date: z.string().optional(),
		deletion_date: z.string().optional(),
		max_retry: z.number().refine(Number.isInteger).optional(),
		retry_time: z.number().refine(Number.isInteger).optional(),
		ivr_id: z.number().refine(Number.isInteger).optional(),
		start_date: z.string().optional(),
		campaign_count_numbers: z.number().refine(Number.isInteger).optional(),
		campaign_count_active_numbers: z
			.number()
			.refine(Number.isInteger)
			.optional(),
		campaign_count_users: z.number().refine(Number.isInteger).optional(),
		campaign_count_groups: z.number().refine(Number.isInteger).optional(),
		is_private: z.boolean().optional(),
		is_running: z.boolean().optional(),
		stop_reason: z.string().optional(),
		script: outputcampaigncallscript.optional(),
		limit_offset_setted: z.number().refine(Number.isInteger).optional(),
		limit_count_setted: z.number().refine(Number.isInteger).optional(),
		total_users_list_count: z.number().refine(Number.isInteger).optional(),
		users_list_len: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputlogs = z
	.object({
		campaign_calllist_uuid: z.string().optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		log_type: z.string().optional(),
		action_type: z.string().optional(),
		creation_date: z.string().optional(),
		meta_datas: z.record(z.string(), z.json()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputworkflownode = z.strictObject({
	id: z.string().max(64),
	type: z.enum([
		'CALL',
		'SMS',
		'PUSH_SMS',
		'WHATSAPP',
		'EMAIL',
		'WAIT',
		'END',
		'RECYCLE',
	]),
	config: z.record(z.string(), z.json()).optional(),
});
const inputworkflowtrigger = z.strictObject({
	type: z.enum([
		'DELAY_ELAPSED',
		'CALL_ANSWERED',
		'CALL_NO_ANSWER',
		'SMS_REPLIED',
		'WHATSAPP_REPLIED',
		'EMAIL_REPLIED',
		'MANUAL_ACTION',
	]),
	action_uuid: z.string().optional(),
});
const inputworkflowedge = z.strictObject({
	id: z.string(),
	from: z.string(),
	to: z.string(),
	trigger: inputworkflowtrigger,
	delay_seconds: z.number().refine(Number.isInteger).optional(),
});
const inputworkflowgraph = z.strictObject({
	entry_node_id: z.string(),
	nodes: z.array(inputworkflownode),
	edges: z.array(inputworkflowedge),
});
const inputworkflowcreatetemplatebody = z.strictObject({
	name: z.string().min(1),
	graph: inputworkflowgraph.optional(),
});
const outputworkflowtemplate = z
	.object({
		uuid: z.string().optional(),
		name: z.string().optional(),
		status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional(),
		draft_version_uuid: z.string().optional(),
		published_version_uuid: z.string().optional(),
		creation_date: z.string().optional(),
		update_date: z.string().optional(),
		deletion_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputworkflowtemplatepage = z
	.object({
		items: z.array(outputworkflowtemplate).optional(),
		next_cursor: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputworkflownode = z.object({
	id: z.string(),
	type: z.enum([
		'CALL',
		'SMS',
		'PUSH_SMS',
		'WHATSAPP',
		'EMAIL',
		'WAIT',
		'END',
		'RECYCLE',
	]),
	config: z.record(z.string(), z.json()).optional(),
});
const outputworkflowtrigger = z.object({
	type: z.enum([
		'DELAY_ELAPSED',
		'CALL_ANSWERED',
		'CALL_NO_ANSWER',
		'SMS_REPLIED',
		'WHATSAPP_REPLIED',
		'EMAIL_REPLIED',
		'MANUAL_ACTION',
	]),
	action_uuid: z.string().optional(),
});
const outputworkflowedge = z.object({
	id: z.string(),
	from: z.string(),
	to: z.string(),
	trigger: outputworkflowtrigger,
	delay_seconds: z.number().refine(Number.isInteger).optional(),
});
const outputworkflowgraph = z.object({
	entry_node_id: z.string(),
	nodes: z.array(outputworkflownode),
	edges: z.array(outputworkflowedge),
});
const outputworkflowtemplateextended = z
	.object({
		uuid: z.string().optional(),
		name: z.string().optional(),
		status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional(),
		draft_version_uuid: z.string().optional(),
		published_version_uuid: z.string().optional(),
		creation_date: z.string().optional(),
		update_date: z.string().optional(),
		deletion_date: z.string().optional(),
		draft_graph: outputworkflowgraph.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputworkflowpatchtemplatebody = z.strictObject({
	name: z.string().min(1).optional(),
	archive: z.boolean().optional(),
});
const inputworkfloweditdraftbody = z.strictObject({
	graph: inputworkflowgraph,
});
const outputworkflowtemplateversion = z
	.object({
		uuid: z.string().optional(),
		version_number: z.number().refine(Number.isInteger).optional(),
		is_published: z.boolean().optional(),
		published_at: z.string().optional(),
		creation_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputworkflowcreatecampaignbody = z.strictObject({
	name: z.string().min(1),
	template_uuid: z.string(),
	version_uuid: z.string(),
	objective_type: z.string().optional(),
	objective_target: z.number().refine(Number.isInteger).optional(),
	agent_user_ids: z.array(z.number().refine(Number.isInteger)).optional(),
	queue_order: z.enum(['LIFO', 'FIFO']).optional(),
	script_uuid: z.string().optional(),
	tags: z.array(z.string()).max(20).optional(),
});
const outputworkflowagent = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		creation_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputworkflowcounters = z
	.object({
		total: z.number().refine(Number.isInteger).optional(),
		in_sequence: z.number().refine(Number.isInteger).optional(),
		by_status: z
			.record(z.string(), z.number().refine(Number.isInteger))
			.optional(),
		by_last_outcome: z
			.record(z.string(), z.number().refine(Number.isInteger))
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputworkflowcampaignextended = z
	.object({
		uuid: z.string().optional(),
		name: z.string().optional(),
		template_uuid: z.string().optional(),
		version_uuid: z.string().optional(),
		status: z
			.enum(['DRAFT', 'PUBLISHED', 'STARTED', 'PAUSED', 'ARCHIVED', 'DONE'])
			.optional(),
		objective_type: z.string().optional(),
		objective_target: z.number().refine(Number.isInteger).optional(),
		queue_order: z.enum(['LIFO', 'FIFO']).optional(),
		script_uuid: z.string().optional(),
		tags: z.array(z.string()).optional(),
		started_at: z.string().optional(),
		creation_date: z.string().optional(),
		update_date: z.string().optional(),
		deletion_date: z.string().optional(),
		agents: z.array(outputworkflowagent).optional(),
		my_senders: z.record(z.string(), z.string()).optional(),
		counters: outputworkflowcounters.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputworkflowcampaign = z
	.object({
		uuid: z.string().optional(),
		name: z.string().optional(),
		template_uuid: z.string().optional(),
		version_uuid: z.string().optional(),
		status: z
			.enum(['DRAFT', 'PUBLISHED', 'STARTED', 'PAUSED', 'ARCHIVED', 'DONE'])
			.optional(),
		objective_type: z.string().optional(),
		objective_target: z.number().refine(Number.isInteger).optional(),
		queue_order: z.enum(['LIFO', 'FIFO']).optional(),
		script_uuid: z.string().optional(),
		tags: z.array(z.string()).optional(),
		started_at: z.string().optional(),
		creation_date: z.string().optional(),
		update_date: z.string().optional(),
		deletion_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputworkflowcampaignpage = z
	.object({
		items: z.array(outputworkflowcampaign).optional(),
		next_cursor: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputworkflowpatchcampaignbody = z.strictObject({
	name: z.string().min(1).optional(),
	version_uuid: z.string().optional(),
	objective_type: z.string().optional(),
	objective_target: z.number().refine(Number.isInteger).optional(),
	agent_user_ids: z.array(z.number().refine(Number.isInteger)).optional(),
	archive: z.boolean().optional(),
	queue_order: z.enum(['LIFO', 'FIFO']).optional(),
	script_uuid: z.string().optional(),
	tags: z.array(z.string()).max(20).optional(),
});
const inputworkflowsetstatusbody = z.strictObject({
	status: z.enum(['STARTED', 'PAUSED', 'ARCHIVED']),
});
const outputworkflowsettingchange = z
	.object({
		uuid: z.string().optional(),
		setting: z.string().optional(),
		previous_value: z.string().optional(),
		new_value: z.string().optional(),
		changed_by: z.number().refine(Number.isInteger).optional(),
		creation_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputworkflowsettingchangepage = z
	.object({
		items: z.array(outputworkflowsettingchange).optional(),
		next_cursor: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputworkflowimportlead = z.strictObject({
	phone_number: z.string().optional(),
	email: z.string().optional(),
	external_id: z.string().optional(),
	variables: z.record(z.string(), z.string()).optional(),
});
const inputworkflowimportleadsbody = z.strictObject({
	leads: z.array(inputworkflowimportlead).min(1).max(1000),
});
const outputworkflowimportitem = z
	.object({
		index: z.number().refine(Number.isInteger).optional(),
		status: z.enum(['created', 'attached', 'skipped']).optional(),
		code: z.string().optional(),
		lead_uuid: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputworkflowimportreport = z
	.object({
		summary: z
			.object({
				created: z.number().refine(Number.isInteger).optional(),
				attached: z.number().refine(Number.isInteger).optional(),
				skipped: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		items: z.array(outputworkflowimportitem).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputworkflowlead = z
	.object({
		uuid: z.string().optional(),
		campaign_uuid: z.string().optional(),
		version_uuid: z.string().optional(),
		type: z.enum(['HUMAN', 'COMPANY']).optional(),
		phone_number: z.string().optional(),
		contact_entity_uuid: z.string().optional(),
		email: z.string().optional(),
		external_id: z.string().optional(),
		assigned_user_id: z.number().refine(Number.isInteger).optional(),
		variables: z.record(z.string(), z.string()).optional(),
		status: z
			.enum(['PENDING', 'RUNNING', 'WAITING', 'COMPLETED', 'STOPPED', 'FAILED'])
			.optional(),
		current_node_id: z.string().optional(),
		call_state: z.enum(['pending', 'in_flight', 'done']).optional(),
		attempts_count: z.number().refine(Number.isInteger).optional(),
		next_attempt_at: z.string().optional(),
		last_outcome: z.string().optional(),
		last_disposition: z.string().optional(),
		last_called_by: z.number().refine(Number.isInteger).optional(),
		creation_date: z.string().optional(),
		update_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputworkflowleadpage = z
	.object({
		items: z.array(outputworkflowlead).optional(),
		next_cursor: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputteamtaskrequest = z.strictObject({
	type: z.string().optional(),
	status: z.array(z.string()).optional(),
	group_ids: z.array(z.int()).optional(),
	user_ids: z.array(z.int()).optional(),
	creation_date_start: z.string().optional(),
	creation_date_end: z.string().optional(),
	limit_count: z.int().optional(),
	limit_offset: z.int().optional(),
	order_by: z.string().optional(),
	order_direction: z.string().optional(),
});
const outputtask = z
	.object({
		teamId: z.number().refine(Number.isInteger).optional(),
		userId: z.number().refine(Number.isInteger).optional(),
		type_id: z.number().refine(Number.isInteger).optional(),
		data: z.string().optional(),
		details: z.string().optional(),
		type: z.string().optional(),
		priority: z.number().refine(Number.isInteger).optional(),
		createdBy: z.number().refine(Number.isInteger).optional(),
		status: z.string().optional(),
		scheduledDate: z.string().optional(),
		deletionDate: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputcreatetaskbatch = z.strictObject({
	type: z.enum(['CALL', 'SMS', 'MEET']),
	data: z.string().optional(),
	status: z.enum(['IN_PROGRESS', 'PENDING', 'DONE', 'DELETED']),
	details: z.string().optional(),
	priority: z.int().optional(),
	scheduled_date: z.string(),
	numbers: z.array(z.string()),
	call_uuid: z.string().optional(),
	user_id: z.number().refine(Number.isInteger).optional(),
});
const outputuserlight = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		initial: z.string().optional(),
		color: z.string().optional(),
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		company: z.string().optional(),
		email: z.string().optional(),
		picture: z.string().optional(),
		concat_name: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputtranscriptionsobject = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		standard_id: z.number().refine(Number.isInteger).nullable().optional(),
		cdr_id: z.number().refine(Number.isInteger).optional(),
		call_id: z.string().optional(),
		channel_id: z.string().optional(),
		provider: z.string().optional(),
		user: outputuserlight.optional(),
		contact: outputcontact.optional(),
		transcription_data: z
			.object({
				duration: z.string().optional(),
				num_channels: z.number().refine(Number.isInteger).optional(),
				speeches: z
					.array(
						z
							.object({
								channelId: z.number().refine(Number.isInteger).optional(),
								start: z.number().optional(),
								end: z.number().optional(),
								duration: z.number().optional(),
								text: z.string().optional(),
								words: z
									.array(
										z
											.object({
												text: z.string().optional(),
												start: z.number().optional(),
												end: z.number().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
									)
									.optional(),
								named_entities: z
									.array(
										z
											.object({
												label: z.string().optional(),
												text: z.string().optional(),
												score: z.number().optional(),
												start: z.number().refine(Number.isInteger).optional(),
												end: z.number().refine(Number.isInteger).optional(),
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
				text: z.string().optional(),
				prediction_time: z.number().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		transcription_status: z.string().optional(),
		creation_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputtranscriptionlist = z.array(outputtranscriptionsobject);
const inputinviteuseruserrequest = z.strictObject({
	number: z.number().refine(Number.isInteger).optional(),
	email: z.string().optional(),
	firstname: z.string().optional(),
	lastname: z.string().optional(),
	plan_id: z.int().optional(),
});
const inputinviteuserrequest = z.strictObject({
	invited_by: z.number().refine(Number.isInteger).optional(),
	users: z.array(inputinviteuseruserrequest).optional(),
});
const outputinviteuserresponse = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		email: z.string().optional(),
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		is_admin: z.boolean().optional(),
		is_billing: z.boolean().optional(),
		is_supervisor_currentscalls: z.boolean().optional(),
		is_supervisor_logs: z.boolean().optional(),
		is_supervisor_stats: z.boolean().optional(),
		is_supervisor_campaign: z.boolean().optional(),
		is_technical: z.boolean().optional(),
		plan_id: z.number().refine(Number.isInteger).optional(),
		plan_name: z.string().optional(),
		superadmin: z.boolean().optional(),
		user_status: z.string().optional(),
		avatar: z.string().optional(),
		admin: z.string().optional(),
		waiting: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputplansdataresponse = z.array(
	z
		.object({
			plan_id: z.number().refine(Number.isInteger).optional(),
			plan_name: z.string().optional(),
			nb_licences_used: z.number().refine(Number.isInteger).optional(),
			nb_licences: z.number().refine(Number.isInteger).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
);
const outputkeyword = z
	.object({
		keyword_id: z.number().refine(Number.isInteger).optional(),
		label: z.string().optional(),
		language: z.string().optional(),
		segment_id: z.number().refine(Number.isInteger).optional(),
		created_by: z.number().refine(Number.isInteger).optional(),
		creation_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmoment = z
	.object({
		moment_id: z.number().refine(Number.isInteger).optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		label: z.string().optional(),
		color: z.string().optional(),
		emoji: z.string().optional(),
		keywords: z.array(outputkeyword).optional(),
		group_ids: z.array(z.number().refine(Number.isInteger)).optional(),
		created_by: z.number().refine(Number.isInteger).optional(),
		updated_by: z.number().refine(Number.isInteger).optional(),
		creation_date: z.string().optional(),
		update_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputspeaker = z
	.object({
		phone_number: z.number().optional(),
		channel_index: z.number().optional(),
		user_id: z.number().optional(),
		mood_score: z.number().optional(),
		speech_time: z.number().optional(),
		words_rate: z.number().optional(),
		longest_monologue: z.number().optional(),
		number_of_pauses_within_speech: z.number().optional(),
		average_duration_of_pauses_within_speech: z.number().optional(),
		number_of_pauses_between_speakers: z.number().optional(),
		average_duration_of_pauses_between_speakers: z.number().optional(),
		number_of_interruptions: z.number().optional(),
		number_of_questions: z.number().optional(),
		creation_date: z.string().optional(),
		update_date: z.string().optional(),
		interruptions: z
			.object({ segment_id: z.number().optional() })
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		speaker_type: z.enum(['client', 'agent']).optional(),
		mood_label: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputnote = z
	.object({
		note_id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		message: z.string().optional(),
		creation_date: z.string().optional(),
		update_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputgetCallEmpowerResBody = z
	.object({
		call_uuid: z.string().optional(),
		call_id: z.string().optional(),
		channel_id: z.string().optional(),
		external_id: z.string().optional(),
		audio_url: z.string().optional(),
		video_url: z.string().optional(),
		audio_duration: z.number().optional(),
		call_direction: z.string().optional(),
		call_source: z.string().optional(),
		favorite: z.boolean().optional(),
		title: z.string().optional(),
		call_date: z.string().optional(),
		creation_date: z.string().optional(),
		language: z.string().optional(),
		state: z.string().optional(),
		moments: z.array(outputmoment).optional(),
		speakers: z.array(outputspeaker).optional(),
		tags_ids: z.array(z.number().refine(Number.isInteger)).optional(),
		transcription_url: z.string().optional(),
		summary_url: z.string().optional(),
		waveform_url: z.string().optional(),
		recap_url: z.string().optional(),
		manager_rating: z.number().refine(Number.isInteger).optional(),
		platform_name: z.string().optional(),
		duration: z.number().refine(Number.isInteger).optional(),
		num_channels: z.number().refine(Number.isInteger).optional(),
		dead_air: z.number().refine(Number.isInteger).optional(),
		notes: z.array(outputnote).optional(),
		visited: z.number().refine(Number.isInteger).optional(),
		last_visited: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputempowerLogsCallsRequest = z.strictObject({
	start_date: z.string().optional(),
	end_date: z.string().optional(),
	tags: z.array(z.number().refine(Number.isInteger)).optional(),
	related_to: z.array(z.number().refine(Number.isInteger)).optional(),
	related_meet: z.string().optional(),
	folder_uuid: z.string().optional(),
	number: z.number().refine(Number.isInteger).optional(),
	numbers: z.array(z.number().refine(Number.isInteger)).optional(),
	transcription_state: z.string().optional(),
	call_sources: z.array(z.string()).optional(),
	speaker_types: z.array(z.string()).optional(),
	agent_mood_labels: z.array(z.string()).optional(),
	mood_labels: z.array(z.string()).optional(),
	favorite: z.boolean().optional(),
	query_phrase: z.string().optional(),
	call_name: z.string().optional(),
	flags: z.array(z.string()).optional(),
	moments: z.array(z.number().refine(Number.isInteger)).optional(),
	call_category_uuid: z.string().optional(),
	call_category_uuid_string: z.string().optional(),
	languages: z.array(z.string()).optional(),
	cai_providers: z.array(z.string()).optional(),
	groups: z.array(z.number().refine(Number.isInteger)).optional(),
	users: z.array(z.number().refine(Number.isInteger)).optional(),
	lower_call_rating: z.number().refine(Number.isInteger).optional(),
	upper_call_rating: z.number().refine(Number.isInteger).optional(),
	lower_sales_framework_score: z.number().refine(Number.isInteger).optional(),
	upper_sales_framework_score: z.number().refine(Number.isInteger).optional(),
	framework_uuid: z.array(z.string()).optional(),
	lower_audio_duration: z.number().refine(Number.isInteger).optional(),
	upper_audio_duration: z.number().refine(Number.isInteger).optional(),
	limit_count: z.number().refine(Number.isInteger).optional(),
	limit_offset: z.number().refine(Number.isInteger).optional(),
	call_uuids: z.array(z.string()).optional(),
	is_persona: z.boolean().optional(),
	contexts: z.array(z.string()).optional(),
});
const outputempowerLogsCallsResponse = z
	.object({
		total_calls: z.number().refine(Number.isInteger).optional(),
		total_pages: z.number().refine(Number.isInteger).optional(),
		limit_offset_setted: z.number().refine(Number.isInteger).optional(),
		limit_count_setted: z.number().refine(Number.isInteger).optional(),
		cdr_list_count: z.number().refine(Number.isInteger).optional(),
		cdr_list: z
			.array(
				z
					.object({
						call_uuid: z.string().optional(),
						external_id: z.string().optional(),
						provider: z.string().nullable().optional(),
						call_date: z.string().optional(),
						audio_duration: z.number().optional(),
						context: z.string().nullable().optional(),
						call_source: z.string().optional(),
						is_favorite: z.boolean().optional(),
						language: z.string().optional(),
						transcription_state: z.string().optional(),
						moments: z.array(z.number().refine(Number.isInteger)).optional(),
						call_category_uuid: z.string().optional(),
						speakers: z
							.array(
								z
									.object({
										phone_number: z
											.number()
											.refine(Number.isInteger)
											.optional(),
										user_id: z.string().optional(),
										nickname: z.string().optional(),
										speaker_type: z.string().optional(),
										mood_label: z.string().optional(),
										CallUUIstr: z.string().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									),
							)
							.optional(),
						tags: z
							.array(z.number().refine(Number.isInteger))
							.nullable()
							.optional(),
						recap_url: z.string().optional(),
						sales_analysis_url: z.string().optional(),
						transcription_url: z.string().optional(),
						call_rating: z.number().refine(Number.isInteger).optional(),
						sales_framework_score: z.number().optional(),
						framework_uuid: z.string().nullable().optional(),
						updated_by: z.number().refine(Number.isInteger).optional(),
						update_date: z.string().optional(),
						platform_name: z.string().nullable().optional(),
						moment_keywords: z
							.array(
								z
									.object({
										moment_id: z.number().refine(Number.isInteger).optional(),
										keyword_count: z
											.number()
											.refine(Number.isInteger)
											.optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									),
							)
							.optional(),
						call_url: z.string().optional(),
						meet_url: z.string().optional(),
						meeting_name: z.string().optional(),
						call_name: z.string().optional(),
						is_private: z.number().refine(Number.isInteger).optional(),
						flags: z
							.array(z.number().refine(Number.isInteger))
							.nullable()
							.optional(),
						persona_uuid: z.string().nullable().optional(),
						metadata: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputChatHistoryItem = z.strictObject({
	role: z.string(),
	content: z.string(),
});
const outputmood = z
	.object({
		mood_id: z.number().refine(Number.isInteger).optional(),
		mood_score: z.number().optional(),
		mood_label: z.string().optional(),
		segment_id: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcallEmpower = z
	.object({
		call_uuid: z.string().optional(),
		call_id: z.string().optional(),
		channel_id: z.string().optional(),
		external_id: z.string().optional(),
		audio_url: z.string().optional(),
		video_url: z.string().optional(),
		audio_duration: z.number().optional(),
		call_direction: z.string().optional(),
		call_source: z.string().optional(),
		favorite: z.boolean().optional(),
		title: z.string().optional(),
		call_date: z.string().optional(),
		creation_date: z.string().optional(),
		language: z.string().optional(),
		state: z.string().optional(),
		moments: z.array(outputmoment).optional(),
		speakers: z.array(outputspeaker).optional(),
		tags_ids: z.array(z.number().refine(Number.isInteger)).optional(),
		transcription_url: z.string().optional(),
		summary_url: z.string().optional(),
		waveform_url: z.string().optional(),
		recap_url: z.string().optional(),
		manager_rating: z.number().refine(Number.isInteger).optional(),
		platform_name: z.string().optional(),
		duration: z.number().refine(Number.isInteger).optional(),
		num_channels: z.number().refine(Number.isInteger).optional(),
		dead_air: z.number().refine(Number.isInteger).optional(),
		moods: z.array(outputmood).optional(),
		notes: z.array(outputnote).optional(),
		visited: z.number().refine(Number.isInteger).optional(),
		last_visited: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputsummary = z
	.object({
		extractive: z
			.array(
				z
					.object({
						index: z.number().optional(),
						text: z.string().optional(),
						channelID: z.number().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		keywords: z
			.array(
				z
					.object({ score: z.number().optional(), text: z.string().optional() })
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputrecap = z
	.object({
		summary: z
			.object({
				french: z.string().optional(),
				english: z.string().optional(),
				spanish: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		type: z.string().optional(),
		importance: z.boolean().optional(),
		importance_score: z.number().refine(Number.isInteger).optional(),
		review_reasons: z.array(z.string()).optional(),
		call_rating: z.number().refine(Number.isInteger).optional(),
		politeness_professionalism: z.boolean().optional(),
		call_reasons: z.array(z.string()).optional(),
		pain_points: z.array(z.string()).optional(),
		follow_up_actions: z.array(z.string()).optional(),
		resolutions_steps: z.array(z.string()).optional(),
		call_outcome: z.string().optional(),
		customer_sentiment: z.string().optional(),
		salles_opportunities: z.array(z.string()).optional(),
		language: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputeventtransfer = z.strictObject({
	phone_number: z.number().refine(Number.isInteger).optional(),
});
const inputeventdtmf = z.strictObject({ dtmf: z.string().optional() });
const outputnumberlightwithformat = z
	.object({
		number: z.number().refine(Number.isInteger).optional(),
		type: z.string().optional(),
		format: outputformatnumber.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcontactfull = z
	.object({
		contact_id: z.number().refine(Number.isInteger).optional(),
		is_shared: z.boolean().optional(),
		im_owner: z.boolean().optional(),
		social_service: z.string().nullable().optional(),
		social_service_id: z.string().nullable().optional(),
		social_profile_url: z.string().nullable().optional(),
		social_data: z.string().nullable().optional(),
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		company: z.string().optional(),
		concat_name: z.string().optional(),
		color: z.string().optional(),
		initial: z.string().optional(),
		profile_picture: z.string().optional(),
		creation_date: z.string().optional(),
		emails: z.array(z.string()).nullable().optional(),
		numbers: z.array(outputnumberlightwithformat).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputcontactlist = z
	.object({
		list_count: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		limit_count_setted: z.number().refine(Number.isInteger).optional(),
		limit_offset_setted: z.number().refine(Number.isInteger).optional(),
		total_contact_count: z.number().refine(Number.isInteger).optional(),
		contact_list_count: z.number().refine(Number.isInteger).optional(),
		contact_list: z.array(outputcontactfull).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputcontactfilter = z.strictObject({
	pagination: z.string().nullable().optional(),
	alphabetical_order: z.string().nullable().optional(),
	search: z.string().nullable().optional(),
	limit_count: z.number().refine(Number.isInteger).nullable().optional(),
	limit_offset: z.number().refine(Number.isInteger).nullable().optional(),
});
const inputnewnumbercontact = z.strictObject({
	number: z.number().refine(Number.isInteger).optional(),
	type: z.enum(['home', 'office', 'mobile', 'fax', 'other']).optional(),
});
const inputnewcontact = z.strictObject({
	firstname: z.string().optional(),
	lastname: z.string().optional(),
	company: z.string().optional(),
	is_shared: z.boolean().optional(),
	numbers: z.array(inputnewnumbercontact).optional(),
});
const inputnewcontactrequest = z.strictObject({
	contacts: z.array(inputnewcontact).max(50).optional(),
});
const outputnewnumbercontact = z
	.object({
		number: z.number().refine(Number.isInteger).optional(),
		type: z.enum(['home', 'office', 'mobile', 'fax', 'other']).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputnewcontact = z
	.object({
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		company: z.string().optional(),
		is_shared: z.boolean().optional(),
		numbers: z.array(outputnewnumbercontact).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputnumbercontactlist = z.array(inputnewnumbercontact);
const inputnumberlight = z.strictObject({
	number: z.int().optional(),
	type: z.string().optional(),
});
const outputconvuserlight = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		initial: z.string().optional(),
		color: z.string().optional(),
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		company: z.string().optional(),
		concat_name: z.string().optional(),
		email: z.string().optional(),
		picture: z.string().optional(),
		is_sms_write: z.boolean().optional(),
		is_administrator: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmemberringover = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		initial: z.string().optional(),
		color: z.string().optional(),
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		company: z.string().optional(),
		concat_name: z.string().optional(),
		email: z.string().optional(),
		picture: z.string().optional(),
		is_sms_write: z.boolean().optional(),
		is_administrator: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmemberivr = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		scenario_id: z.number().refine(Number.isInteger).optional(),
		color: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmember = z
	.object({
		conversation_user_id: z.number().refine(Number.isInteger).optional(),
		user: outputmemberringover.optional(),
		ivr: outputmemberivr.optional(),
		group: z
			.object({
				id: z.number().refine(Number.isInteger).optional(),
				name: z.string().optional(),
				color: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		alphanumeric: z.string().nullable().optional(),
		number: outputformatnumber.optional(),
		contact: outputcontact.optional(),
		picture: z.string().nullable().optional(),
		is_administrator: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmessage = z
	.object({
		message_id: z.number().refine(Number.isInteger).optional(),
		mdr_uuid: z.string().optional(),
		thread: z
			.object({
				thread_uuid: z.string().optional(),
				conversation_id_linked: z.number().refine(Number.isInteger).optional(),
				conversation_sms_id_linked: z
					.number()
					.refine(Number.isInteger)
					.optional(),
				nb_response: z.number().refine(Number.isInteger).optional(),
				buffer_section: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		conversation_id: z.number().refine(Number.isInteger).optional(),
		conversation_user_id: z.number().refine(Number.isInteger).optional(),
		user: outputuserlight.optional(),
		contact: outputcontact.optional(),
		number: outputformatnumber.optional(),
		buffer: z.string().optional(),
		total_price: z.number().refine(Number.isInteger).optional(),
		total_plan: z.number().refine(Number.isInteger).optional(),
		is_failed: z.boolean().optional(),
		nb_fragments: z.number().refine(Number.isInteger).optional(),
		direction: z.enum(['IN', 'OUT']).nullable().optional(),
		is_archived: z.boolean().optional(),
		archive_date: z.string().optional(),
		creation_date: z.string().optional(),
		update_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputadminrulesitems = z
	.object({
		can_invite: z.boolean().optional(),
		can_leave: z.boolean().optional(),
		can_kick: z.boolean().optional(),
		can_join: z.boolean().optional(),
		can_view_history: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputconversationlight = z
	.object({
		conversation_id: z.number().refine(Number.isInteger).optional(),
		is_sms_write: z.boolean().optional(),
		is_mms_write: z.boolean().optional(),
		type: z.enum(['INTERNAL', 'EXTERNAL', 'COLLABORATIVE']).optional(),
		tags: z.array(z.string()).optional(),
		star: z
			.array(z.enum(['STAR1', 'STAR2', 'STAR3', 'CHECK', 'WARNING']))
			.nullable()
			.optional(),
		favorite: z.boolean().optional(),
		name: z.string().optional(),
		purpose: z.string().optional(),
		user_list: outputconvuserlight.optional(),
		internal: z.array(outputmember).nullable().optional(),
		external: z.array(outputmember).nullable().optional(),
		unread_messages_count: z.number().refine(Number.isInteger).optional(),
		last_message: outputmessage.optional(),
		total_messages_count: z.number().refine(Number.isInteger).optional(),
		is_archived: z.boolean().optional(),
		adminrules: z.array(outputadminrulesitems).optional(),
		can_thread_in: z.number().refine(Number.isInteger).optional(),
		is_commented_by: z.number().refine(Number.isInteger).optional(),
		unread_comment: z.number().refine(Number.isInteger).optional(),
		creation_date: z.string().optional(),
		update_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputconversationlist = z
	.object({
		team_id: z.number().refine(Number.isInteger).optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		filter: z.enum(['ALL', 'INTERNAL', 'EXTERNAL', 'COLLABORATIVE']).optional(),
		limit_offset_setted: z.number().refine(Number.isInteger).optional(),
		limit_count_setted: z.number().refine(Number.isInteger).optional(),
		total_conversation_count: z.number().refine(Number.isInteger).optional(),
		conversation_list: z.array(outputconversationlight).nullable().optional(),
		conversation_list_count: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputbodypurpose = z.strictObject({ purpose: z.string().optional() });
const outputmemberlist = z
	.object({
		conversation_id: z.number().refine(Number.isInteger).optional(),
		list_member: z.array(outputmember).nullable().optional(),
		list_member_count: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		list_internal_member: z.array(outputmember).nullable().optional(),
		list_internal_member_count: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		list_external_member: z.array(outputmember).nullable().optional(),
		list_external_member_count: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputconversationmessagelist = z
	.object({
		conversation_id: z.number().refine(Number.isInteger).optional(),
		is_sms_write: z.boolean().optional(),
		type: z.enum(['INTERNAL', 'EXTERNAL', 'COLLABORATIVE']).optional(),
		name: z.string().optional(),
		purpose: z.string().optional(),
		unread_messages_count: z.number().refine(Number.isInteger).optional(),
		last_id_returned_setted: z.number().refine(Number.isInteger).optional(),
		limit_count_setted: z.number().refine(Number.isInteger).optional(),
		total_messages_count: z.number().refine(Number.isInteger).optional(),
		message_list_count: z.number().refine(Number.isInteger).optional(),
		message_list: z.array(outputmessage).optional(),
		is_archived: z.boolean().optional(),
		creation_date: z.string().optional(),
		update_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputresponseonewaysms = z
	.object({ mdr_uuid: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputbodysmsoptout = z.strictObject({ phone_number: z.string() });
const inputbodysmsoptin = z.strictObject({ phone_number: z.string() });
const outputprofile = z
	.object({
		profile_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputprofilelist = z.array(outputprofile);
const outputuserspresences = z
	.object({
		list_count: z.number().refine(Number.isInteger).optional(),
		list: z.array(outputuserpresences).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputblacklist = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		number: z.number().refine(Number.isInteger).optional(),
		comment: z.string().nullable().optional(),
		direction: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputblacklistlist = z
	.object({
		team_id: z.number().refine(Number.isInteger).optional(),
		limit_offset_setted: z.number().refine(Number.isInteger).optional(),
		limit_count_setted: z.number().refine(Number.isInteger).optional(),
		total_blacklist_count: z.number().refine(Number.isInteger).optional(),
		blacklist_list_count: z.number().refine(Number.isInteger).optional(),
		blacklist_list: z.array(outputblacklist).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputrequestnewblacklist = z.strictObject({
	number: z.number().refine(Number.isInteger).optional(),
	comment: z.string().nullable().optional(),
	direction: z.string().optional(),
});
const inputrequestcallback = z.strictObject({
	from_number: z.number().refine(Number.isInteger).nullable().optional(),
	to_number: z.number().refine(Number.isInteger),
	timeout: z.number().refine(Number.isInteger).optional(),
	device: z.enum(['ALL', 'APP', 'WEB', 'SIP', 'MOB', 'EXT']),
	clir: z.boolean().optional(),
});
const outputcallbacklist = z
	.object({
		call_id: z.number().refine(Number.isInteger).optional(),
		channel_id: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputSalesforceIntegration = z.strictObject({
	object: z.string().optional(),
	object_id: z.string().optional(),
});
const inputIntegrations = z.strictObject({
	salesforce: inputSalesforceIntegration.optional(),
});
const inputrequestivrcallback = z.strictObject({
	from_number: z.number().refine(Number.isInteger).optional(),
	clir: z.boolean().optional(),
	to_number: z.number().refine(Number.isInteger).optional(),
	timeout: z.number().refine(Number.isInteger).optional(),
	integrations: inputIntegrations.optional(),
});
const outputsnoozelabel = z
	.object({
		name: z.string().optional(),
		label: z.string().optional(),
		label_fr: z.string().optional(),
		label_en: z.string().optional(),
		label_es: z.string().optional(),
		color: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputwhatsapptemplatecategory = z.enum([
	'MARKETING',
	'UTILITY',
	'AUTHENTICATION',
]);
const inputwhatsapptemplatebuttoninput = z.strictObject({
	type: z.enum(['QUICK_REPLY', 'URL', 'PHONE_NUMBER']),
	text: z.string(),
	url: z.string().optional(),
	phone_number: z.string().optional(),
});
const inputwhatsapptemplatevariable = z.strictObject({
	variable_label: z.string(),
	example_value: z.string().optional(),
});
const inputwhatsapptemplatecomponentinput = z.strictObject({
	type: z.enum(['HEADER', 'BODY', 'FOOTER', 'BUTTONS']),
	format: z.enum(['TEXT', 'IMAGE', 'VIDEO', 'DOCUMENT']).optional(),
	text: z.string().optional(),
	media_url: z.string().optional(),
	buttons: z.array(inputwhatsapptemplatebuttoninput).optional(),
	variables: z.array(inputwhatsapptemplatevariable).optional(),
});
const outputwhatsappaccount = z
	.object({
		account_name: z.string().optional(),
		account_namespace: z.string().optional(),
		account_number: z.number().refine(Number.isInteger).optional(),
		account_uuid: z.string().optional(),
		application_id: z.string().optional(),
		creation_date: z.string().optional(),
		status: z.string().optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		update_date: z.string().optional(),
		users: z.array(z.number().refine(Number.isInteger)).optional(),
		groups: z.array(z.number().refine(Number.isInteger)).optional(),
		uuid: z.string().optional(),
		waba_id: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputwhatsappaccountlist = z.array(outputwhatsappaccount);
const outputwhatsapptemplatevariable = z.object({
	variable_label: z.string(),
	example_value: z.string().optional(),
});
const outputwhatsapptemplatecomponent = z
	.object({
		type: z.enum(['HEADER', 'BODY', 'FOOTER', 'BUTTONS']).optional(),
		format: z.string().optional(),
		value: z.string().optional(),
		buttons: z
			.array(
				z
					.object({
						type: z.enum(['QUICK_REPLY', 'URL', 'PHONE_NUMBER']).optional(),
						text: z.string().optional(),
						url: z.string().optional(),
						phone_number: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		variables: z.array(outputwhatsapptemplatevariable).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputwhatsapptemplatelist = z.array(
	z
		.object({
			account_uuid: z.string().optional(),
			content: z.string().optional(),
			creation_date: z.string().optional(),
			status: z.string().optional(),
			template_uuid: z.string().optional(),
			title: z.string().optional(),
			components: z.array(outputwhatsapptemplatecomponent).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
);
const outputwhatsappconversation = z
	.object({
		account_name: z.string().optional(),
		account_namespace: z.string().optional(),
		account_number: z.number().refine(Number.isInteger).optional(),
		account_uuid: z.string().optional(),
		application_id: z.string().optional(),
		creation_date: z.string().optional(),
		external_number: z
			.object({
				alphanumeric: z.string().optional(),
				number: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		internal_number: z
			.object({
				alphanumeric: z.string().optional(),
				number: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		is_archived: z.boolean().optional(),
		is_favorite: z.boolean().optional(),
		last_message: z
			.object({
				OCost: z.number().refine(Number.isInteger).optional(),
				Orate: z.number().refine(Number.isInteger).optional(),
				creation_date: z.string().optional(),
				data: z.string().optional(),
				direction: z.string().optional(),
				failed_cause: z.string().nullable().optional(),
				is_failed: z.boolean().optional(),
				schedule_date: z.string().nullable().optional(),
				status: z.string().optional(),
				update_date: z.string().optional(),
				user_id: z.number().refine(Number.isInteger).optional(),
				uuid: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		last_message_data: z.string().optional(),
		note_count: z.number().refine(Number.isInteger).optional(),
		star: z.string().nullable().optional(),
		status: z.string().optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		unread_message_count: z.number().refine(Number.isInteger).optional(),
		unread_note_count: z.number().refine(Number.isInteger).optional(),
		update_date: z.string().optional(),
		uuid: z.string().optional(),
		waba_id: z.string().optional(),
		window_start_date: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputwhatsappconversationlist = z
	.object({
		limit_offset_setted: z.number().refine(Number.isInteger).optional(),
		limit_count_setted: z.number().refine(Number.isInteger).optional(),
		total_conversation_count: z.number().refine(Number.isInteger).optional(),
		conversation_list_count: z.number().refine(Number.isInteger).optional(),
		conversation_list: z.array(outputwhatsappconversation).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputwhatsappmessage = z
	.object({
		uuid: z.string().optional(),
		data: z.string().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		direction: z.string().optional(),
		status: z.string().optional(),
		is_failed: z.boolean().optional(),
		failed_cause: z.string().optional(),
		creation_date: z.string().optional(),
		update_date: z.string().optional(),
		schedule_date: z.string().optional(),
		reply_to: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputwhatsappmessagelist = z
	.object({
		total_messages_count: z.number().refine(Number.isInteger).optional(),
		messages: z.array(outputwhatsappmessage).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputmeetcreatebody = z.strictObject({
	type: z.enum(['instant', 'scheduled']),
	host_user_id: z.number().refine(Number.isInteger).optional(),
	title: z.string().optional(),
	description: z.string().optional(),
	start_time: z.string().optional(),
	end_time: z.string().optional(),
	participants: z.array(z.email()).optional(),
	hide_participant_emails: z.boolean().optional(),
});
const outputmeetcreated = z
	.object({
		event_uuid: z.string().optional(),
		type: z.enum(['instant', 'scheduled']).optional(),
		title: z.string().optional(),
		join_url: z.string().optional(),
		pin: z.string().optional(),
		calendar_synced: z.boolean().optional(),
		calendar_provider: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmeetteamparticipant = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		is_host: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmeetevent = z
	.object({
		event_uuid: z.string().optional(),
		event_sync_uuid: z.string().optional(),
		event_invitation_uuid: z.string().optional(),
		title: z.string().optional(),
		description: z.string().optional(),
		url: z.string().optional(),
		pin: z.string().optional(),
		type: z.string().optional(),
		host_name: z.string().optional(),
		host_email: z.string().optional(),
		host_user_id: z.number().refine(Number.isInteger).optional(),
		is_host: z.boolean().optional(),
		total_participants: z.number().refine(Number.isInteger).optional(),
		start_time: z.string().optional(),
		end_time: z.string().optional(),
		status: z.string().optional(),
		event_status: z.string().optional(),
		source: z.string().optional(),
		participants: z.array(outputmeetteamparticipant).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmeetpage = z
	.object({
		list: z.array(outputmeetevent).optional(),
		limit: z.number().refine(Number.isInteger).optional(),
		has_more: z.boolean().optional(),
		total_count: z.number().refine(Number.isInteger).optional(),
		next_offset: z.number().refine(Number.isInteger).optional(),
		next_cursor: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmeettoday = z
	.object({
		event_uuid: z.string().optional(),
		event_slug: z.string().optional(),
		title: z.string().optional(),
		description: z.string().optional(),
		created_at: z.string().optional(),
		source: z.string().optional(),
		egress_id: z.string().optional(),
		sync_to_empower: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmeettodaylist = z
	.object({ list: z.array(outputmeettoday).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputmeetcalendarbody = z.strictObject({
	search: z.string().optional(),
	scrolling_date: z.string().optional(),
	timezone: z.string().optional(),
	cursor: z.string().optional(),
	offset: z.int().min(0).optional(),
	limit: z.int().min(0).optional(),
	statuses: z.array(z.enum(['past', 'next', 'ongoing'])).min(1),
	platforms: z.array(z.string()).optional(),
});
const outputmeetsession = z
	.object({
		event_sync_uuid: z.string().optional(),
		event_uuid: z.string().optional(),
		title: z.string().optional(),
		meeting_status: z.string().optional(),
		start_time: z.string().optional(),
		end_time: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmeetsessionlist = z
	.object({ list: z.array(outputmeetsession).optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmeetparticipant = z
	.object({
		participant_uuid: z.string().optional(),
		email: z.string().optional(),
		calendar_email: z.string().optional(),
		name: z.string().optional(),
		is_host: z.boolean().optional(),
		user_id: z.number().refine(Number.isInteger).optional(),
		calendar_status: z.string().optional(),
		has_joined: z.boolean().optional(),
		is_invited: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmeetcontact = z
	.object({
		user_id: z.number().refine(Number.isInteger).optional(),
		team_id: z.number().refine(Number.isInteger).optional(),
		contact_uuid: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputmeetparticipants = z
	.object({
		participants: z.array(outputmeetparticipant).optional(),
		contacts: z.array(outputmeetcontact).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
// Only operations that document a no-content variant accept this receipt.
const noContent = z.strictObject({ status: z.literal(204) });
const operations = {
	'blacklist.deleteBlacklistsNumbersPhonenumber': operation(
		'blacklist.deleteBlacklistsNumbersPhonenumber',
		'DELETE',
		'/blacklists/numbers/{phoneNumber}',
		z.strictObject({
			phoneNumber: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Remove a number from the team blacklist',
		'destructive',
		200,
	),
	'blacklist.deleteUsersUseridBlacklistsNumbersPhonenumber': operation(
		'blacklist.deleteUsersUseridBlacklistsNumbersPhonenumber',
		'DELETE',
		'/users/{userId}/blacklists/numbers/{phoneNumber}',
		z.strictObject({
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			phoneNumber: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		"Remove a number from a user's blacklist",
		'destructive',
		200,
	),
	'blacklist.getBlacklistsNumbers': operation(
		'blacklist.getBlacklistsNumbers',
		'GET',
		'/blacklists/numbers',
		z.strictObject({
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
		}),
		z.union([noContent, outputblacklistlist]),
		'List team-wide blacklisted numbers',
		'read',
	),
	'blacklist.getBlacklistsNumbersPhonenumber': operation(
		'blacklist.getBlacklistsNumbersPhonenumber',
		'GET',
		'/blacklists/numbers/{phoneNumber}',
		z.strictObject({
			phoneNumber: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputblacklist,
		'Check if a number is in the team blacklist',
		'read',
	),
	'blacklist.getUsersUseridBlacklistsNumbers': operation(
		'blacklist.getUsersUseridBlacklistsNumbers',
		'GET',
		'/users/{userId}/blacklists/numbers',
		z.strictObject({
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.union([noContent, outputblacklistlist]),
		"Get a user's personal blacklist",
		'read',
	),
	'blacklist.getUsersUseridBlacklistsNumbersPhonenumber': operation(
		'blacklist.getUsersUseridBlacklistsNumbersPhonenumber',
		'GET',
		'/users/{userId}/blacklists/numbers/{phoneNumber}',
		z.strictObject({
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			phoneNumber: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputblacklist,
		"Check if a number is in a user's blacklist",
		'read',
	),
	'blacklist.patchBlacklistsNumbersPhonenumberCommentNewcomment': operation(
		'blacklist.patchBlacklistsNumbersPhonenumberCommentNewcomment',
		'PATCH',
		'/blacklists/numbers/{phoneNumber}/comment/{newComment}',
		z.strictObject({
			phoneNumber: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			newComment: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Update the comment on a team blacklisted number',
		'write',
		200,
	),
	'blacklist.patchUsersUseridBlacklistsNumbersPhonenumberCommentNewcomment':
		operation(
			'blacklist.patchUsersUseridBlacklistsNumbersPhonenumberCommentNewcomment',
			'PATCH',
			'/users/{userId}/blacklists/numbers/{phoneNumber}/comment/{newComment}',
			z.strictObject({
				userId: z
					.number()
					.refine(Number.isInteger)
					.refine(
						(v) =>
							String(v).trim().length > 0 &&
							!['.', '..'].includes(String(v).trim()),
						'Use a resource ID',
					),
				phoneNumber: z
					.number()
					.refine(Number.isInteger)
					.refine(
						(v) =>
							String(v).trim().length > 0 &&
							!['.', '..'].includes(String(v).trim()),
						'Use a resource ID',
					),
				newComment: z
					.string()
					.refine(
						(v) =>
							String(v).trim().length > 0 &&
							!['.', '..'].includes(String(v).trim()),
						'Use a resource ID',
					),
			}),
			z.object({ status: z.literal(200) }),
			"Update the comment on a user's blacklisted number",
			'write',
			200,
		),
	'blacklist.postBlacklistsNumbers': operation(
		'blacklist.postBlacklistsNumbers',
		'POST',
		'/blacklists/numbers',
		z.strictObject({ body: inputrequestnewblacklist }),
		z.object({ status: z.literal(200) }),
		'Add a number to the team blacklist',
		'write',
		200,
	),
	'blacklist.postUsersUseridBlacklistsNumbers': operation(
		'blacklist.postUsersUseridBlacklistsNumbers',
		'POST',
		'/users/{userId}/blacklists/numbers',
		z.strictObject({
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputrequestnewblacklist,
		}),
		z.object({ status: z.literal(200) }),
		"Add a number to a user's blacklist",
		'write',
		200,
	),
	'callbacks.postCallback': operation(
		'callbacks.postCallback',
		'POST',
		'/callback',
		z.strictObject({ body: inputrequestcallback }),
		outputcallbacklist,
		'Initiate a callback between two numbers',
		'destructive',
	),
	'callbacks.postIvrsIvridCallback': operation(
		'callbacks.postIvrsIvridCallback',
		'POST',
		'/ivrs/{ivrId}/callback',
		z.strictObject({
			ivrId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputrequestivrcallback,
		}),
		outputcallbacklist,
		'Initiate a callback through an IVR',
		'destructive',
	),
	'calls.archiveCallLogs': operation(
		'calls.archiveCallLogs',
		'DELETE',
		'/log',
		z.strictObject({
			body: z.strictObject({
				channel_ids: z.array(z.string()),
				archive_cdr: z.boolean(),
			}),
		}),
		z.object({ status: z.literal(200) }),
		'Archive call logs',
		'destructive',
		200,
	),
	'calls.deleteCallsCallid': operation(
		'calls.deleteCallsCallid',
		'DELETE',
		'/calls/{callId}',
		z.strictObject({
			callId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Archive a call by call ID',
		'destructive',
		200,
	),
	'calls.deleteCallsCallidChannelsChannelid': operation(
		'calls.deleteCallsCallidChannelsChannelid',
		'DELETE',
		'/calls/{callId}/channels/{channelId}',
		z.strictObject({
			callId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			channelId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Archive a specific call channel',
		'destructive',
		200,
	),
	'calls.getCalls': operation(
		'calls.getCalls',
		'GET',
		'/calls',
		z.strictObject({
			start_date: z.string().optional(),
			end_date: z.string().optional(),
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
			last_id_returned: z.number().refine(Number.isInteger).optional(),
			call_type: z.enum(['ANSWERED', 'MISSED', 'OUT', 'VOICEMAIL']).optional(),
			ascending_order: z.boolean().optional(),
			expand: z.array(z.enum(['summary', 'transcription'])).optional(),
		}),
		z.union([noContent, outputcallslist]),
		'List terminated calls',
		'read',
	),
	'calls.getCallsCallid': operation(
		'calls.getCallsCallid',
		'GET',
		'/calls/{callId}',
		z.strictObject({
			callId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.union([noContent, outputcallslistid]),
		'Get a specific call by ID',
		'read',
	),
	'calls.getCallsCallidSurveys': operation(
		'calls.getCallsCallidSurveys',
		'GET',
		'/calls/{callId}/surveys',
		z.strictObject({
			callId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.union([noContent, outputsurveyslist]),
		'Get survey answers for a call',
		'read',
	),
	'calls.postCalls': operation(
		'calls.postCalls',
		'POST',
		'/calls',
		z.strictObject({
			expand: z.array(z.enum(['summary', 'transcription'])).optional(),
			body: inputcallsfilter,
		}),
		z.union([noContent, outputcallslist]),
		'List terminated calls with advanced filters',
		'read',
	),
	'calls.postCallsCurrent': operation(
		'calls.postCallsCurrent',
		'POST',
		'/calls/current',
		z.strictObject({ body: inputcurrentcallsfilter }),
		z.union([noContent, outputcurrentcallslist]),
		'List current (live) calls',
		'read',
	),
	'campaigns.deleteCampaignsCallCampaignscalllistuuidGroups': operation(
		'campaigns.deleteCampaignsCallCampaignscalllistuuidGroups',
		'DELETE',
		'/campaigns/call/{campaignscalllistuuid}/groups',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			to_groups: z.array(z.number().refine(Number.isInteger)).optional(),
		}),
		outputcampaigncalllistgroupsdeleteresponse,
		'Remove groups from a campaign',
		'destructive',
	),
	'campaigns.deleteCampaignsCallCampaignscalllistuuidNumbers': operation(
		'campaigns.deleteCampaignsCallCampaignscalllistuuidNumbers',
		'DELETE',
		'/campaigns/call/{campaignscalllistuuid}/numbers',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			to_numbers: z.array(z.number().refine(Number.isInteger)).min(1),
		}),
		z.object({ status: z.literal(200) }),
		"Remove contacts from a campaign's call queue",
		'destructive',
		200,
	),
	'campaigns.deleteCampaignsCallCampaignscalllistuuidNumbersColumns': operation(
		'campaigns.deleteCampaignsCallCampaignscalllistuuidNumbersColumns',
		'DELETE',
		'/campaigns/call/{campaignscalllistuuid}/numbers/columns',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			name: z.string(),
		}),
		z.object({ status: z.literal(200) }),
		'Delete a custom data column from campaign contacts',
		'destructive',
		200,
	),
	'campaigns.deleteCampaignsCallCampaignscalllistuuidTags': operation(
		'campaigns.deleteCampaignsCallCampaignscalllistuuidTags',
		'DELETE',
		'/campaigns/call/{campaignscalllistuuid}/tags',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Remove all tags from a campaign',
		'destructive',
		200,
	),
	'campaigns.deleteCampaignsCallCampaignscalllistuuidTagsTagid': operation(
		'campaigns.deleteCampaignsCallCampaignscalllistuuidTagsTagid',
		'DELETE',
		'/campaigns/call/{campaignscalllistuuid}/tags/{tagID}',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			tagID: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Remove a specific tag from a campaign',
		'destructive',
		200,
	),
	'campaigns.deleteCampaignsCallCampaignscalllistuuidUsers': operation(
		'campaigns.deleteCampaignsCallCampaignscalllistuuidUsers',
		'DELETE',
		'/campaigns/call/{campaignscalllistuuid}/users',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			to_Users: z.array(z.number().refine(Number.isInteger)).optional(),
		}),
		z
			.object({
				Users_deleted_from_queue: z
					.array(z.number().refine(Number.isInteger))
					.optional(),
				Users_not_in_queue: z
					.array(z.number().refine(Number.isInteger))
					.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Remove users from a campaign',
		'destructive',
	),
	'campaigns.getCampaignsCall': operation(
		'campaigns.getCampaignsCall',
		'GET',
		'/campaigns/call',
		z.strictObject({
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
			ascending_order: z.enum(['asc']).optional(),
			is_running: z.boolean().optional(),
		}),
		z.union([noContent, outputcampaigncalllistlist]),
		'List all outbound call campaigns',
		'read',
	),
	'campaigns.getCampaignsCallCampaignscalllistuuid': operation(
		'campaigns.getCampaignsCallCampaignscalllistuuid',
		'GET',
		'/campaigns/call/{campaignscalllistuuid}',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputcampaigncalllistfull,
		'Get a specific campaign by UUID',
		'read',
	),
	'campaigns.getCampaignsCallCampaignscalllistuuidGroups': operation(
		'campaigns.getCampaignsCallCampaignscalllistuuidGroups',
		'GET',
		'/campaigns/call/{campaignscalllistuuid}/groups',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
		}),
		outputcampaigncalllistgroupslist,
		'List groups assigned to a campaign',
		'read',
	),
	'campaigns.getCampaignsCallCampaignscalllistuuidLogs': operation(
		'campaigns.getCampaignsCallCampaignscalllistuuidLogs',
		'GET',
		'/campaigns/call/{campaignscalllistuuid}/logs',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputlogs),
		'Get campaign audit logs',
		'read',
	),
	'campaigns.getCampaignsCallCampaignscalllistuuidNumbers': operation(
		'campaigns.getCampaignsCallCampaignscalllistuuidNumbers',
		'GET',
		'/campaigns/call/{campaignscalllistuuid}/numbers',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
		}),
		outputcampaigncalllistnumberslist,
		"List contacts in a campaign's call queue",
		'read',
	),
	'campaigns.getCampaignsCallCampaignscalllistuuidUsers': operation(
		'campaigns.getCampaignsCallCampaignscalllistuuidUsers',
		'GET',
		'/campaigns/call/{campaignscalllistuuid}/users',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
		}),
		outputcampaigncalllistuserslist,
		'List users assigned to a campaign',
		'read',
	),
	'campaigns.getCampaignsCallUser': operation(
		'campaigns.getCampaignsCallUser',
		'GET',
		'/campaigns/call/user',
		z.strictObject({
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
		}),
		z.union([noContent, outputcampaigncalllistlist]),
		'List active campaigns assigned to the current user',
		'read',
	),
	'campaigns.patchCampaignsCallCampaignscalllistuuidMaxretryNewmaxretry':
		operation(
			'campaigns.patchCampaignsCallCampaignscalllistuuidMaxretryNewmaxretry',
			'PATCH',
			'/campaigns/call/{campaignscalllistuuid}/maxretry/{newMaxRetry}',
			z.strictObject({
				campaignscalllistuuid: z
					.string()
					.refine(
						(v) =>
							String(v).trim().length > 0 &&
							!['.', '..'].includes(String(v).trim()),
						'Use a resource ID',
					),
				newMaxRetry: z
					.string()
					.refine(
						(v) =>
							String(v).trim().length > 0 &&
							!['.', '..'].includes(String(v).trim()),
						'Use a resource ID',
					),
			}),
			z.object({ status: z.literal(200) }),
			'Update maximum retry attempts',
			'destructive',
			200,
		),
	'campaigns.patchCampaignsCallCampaignscalllistuuidNameNewname': operation(
		'campaigns.patchCampaignsCallCampaignscalllistuuidNameNewname',
		'PATCH',
		'/campaigns/call/{campaignscalllistuuid}/name/{newname}',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			newname: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Rename a campaign',
		'destructive',
		200,
	),
	'campaigns.patchCampaignsCallCampaignscalllistuuidNumbers': operation(
		'campaigns.patchCampaignsCallCampaignscalllistuuidNumbers',
		'PATCH',
		'/campaigns/call/{campaignscalllistuuid}/numbers',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				to_numbers: z
					.array(
						z.strictObject({
							to_number: z.int().optional(),
							json_csv_infos: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.object({ status: z.literal(200) }),
		'Update metadata for campaign contacts',
		'destructive',
		200,
	),
	'campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsRename':
		operation(
			'campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsRename',
			'PATCH',
			'/campaigns/call/{campaignscalllistuuid}/numbers/columns/rename',
			z.strictObject({
				campaignscalllistuuid: z
					.string()
					.refine(
						(v) =>
							String(v).trim().length > 0 &&
							!['.', '..'].includes(String(v).trim()),
						'Use a resource ID',
					),
				body: inputcampaigncalllistnumberrenamecolumn,
			}),
			z.object({ status: z.literal(200) }),
			'Rename a custom data column in campaign contacts',
			'destructive',
			200,
		),
	'campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsSwitch':
		operation(
			'campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsSwitch',
			'PATCH',
			'/campaigns/call/{campaignscalllistuuid}/numbers/columns/switch',
			z.strictObject({
				campaignscalllistuuid: z
					.string()
					.refine(
						(v) =>
							String(v).trim().length > 0 &&
							!['.', '..'].includes(String(v).trim()),
						'Use a resource ID',
					),
				body: inputcampaigncalllistnumberswitchcolumn,
			}),
			z.object({ status: z.literal(200) }),
			'Swap the position of two custom columns',
			'destructive',
			200,
		),
	'campaigns.patchCampaignsCallCampaignscalllistuuidStart': operation(
		'campaigns.patchCampaignsCallCampaignscalllistuuidStart',
		'PATCH',
		'/campaigns/call/{campaignscalllistuuid}/start',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputcampaigncallstart,
		}),
		z.object({ status: z.literal(200) }),
		'Start a campaign',
		'destructive',
		200,
	),
	'campaigns.patchCampaignsCallCampaignscalllistuuidStartEdit': operation(
		'campaigns.patchCampaignsCallCampaignscalllistuuidStartEdit',
		'PATCH',
		'/campaigns/call/{campaignscalllistuuid}/start/edit',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputcampaigncallstart,
		}),
		z.object({ status: z.literal(200) }),
		"Edit a campaign's scheduled start date",
		'destructive',
		200,
	),
	'campaigns.patchCampaignsCallCampaignscalllistuuidStop': operation(
		'campaigns.patchCampaignsCallCampaignscalllistuuidStop',
		'PATCH',
		'/campaigns/call/{campaignscalllistuuid}/stop',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Stop a running campaign',
		'destructive',
		200,
	),
	'campaigns.postCampaignsCallCampaignscalllistuuidGroups': operation(
		'campaigns.postCampaignsCallCampaignscalllistuuidGroups',
		'POST',
		'/campaigns/call/{campaignscalllistuuid}/groups',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputcampaigncalllistgroupscreate,
		}),
		outputcampaigncalllistgroupscreateresponse,
		'Assign groups to a campaign',
		'destructive',
	),
	'campaigns.postCampaignsCallCampaignscalllistuuidNumbers': operation(
		'campaigns.postCampaignsCallCampaignscalllistuuidNumbers',
		'POST',
		'/campaigns/call/{campaignscalllistuuid}/numbers',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputcampaigncalllistaddnumbers,
		}),
		outputcampaigncalllistaddnumbersresponse,
		"Add contacts to a campaign's call queue",
		'destructive',
	),
	'campaigns.postCampaignsCallCampaignscalllistuuidNumbersColumns': operation(
		'campaigns.postCampaignsCallCampaignscalllistuuidNumbersColumns',
		'POST',
		'/campaigns/call/{campaignscalllistuuid}/numbers/columns',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputcampaigncalllistnumbersaddcolumns,
		}),
		z.object({ status: z.literal(200) }),
		'Add a custom data column to campaign contacts',
		'destructive',
		200,
	),
	'campaigns.postCampaignsCallCampaignscalllistuuidReset': operation(
		'campaigns.postCampaignsCallCampaignscalllistuuidReset',
		'POST',
		'/campaigns/call/{campaignscalllistuuid}/reset',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Reset a campaign to its initial state',
		'destructive',
		200,
	),
	'campaigns.postCampaignsCallCampaignscalllistuuidUsers': operation(
		'campaigns.postCampaignsCallCampaignscalllistuuidUsers',
		'POST',
		'/campaigns/call/{campaignscalllistuuid}/users',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ to_Users: z.array(z.int()).optional() }),
		}),
		z
			.object({
				Users_added_in_queue: z
					.array(z.number().refine(Number.isInteger))
					.optional(),
				Users_already_in_queue: z
					.array(z.number().refine(Number.isInteger))
					.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Assign individual users to a campaign',
		'destructive',
	),
	'campaigns.putCampaignsCallCampaignscalllistuuidScript': operation(
		'campaigns.putCampaignsCallCampaignscalllistuuidScript',
		'PUT',
		'/campaigns/call/{campaignscalllistuuid}/script',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ script_uuid: z.string().optional() }),
		}),
		z.object({ status: z.literal(200) }),
		'Assign or remove a call script',
		'destructive',
		200,
	),
	'campaigns.putCampaignsCallCampaignscalllistuuidTags': operation(
		'campaigns.putCampaignsCallCampaignscalllistuuidTags',
		'PUT',
		'/campaigns/call/{campaignscalllistuuid}/tags',
		z.strictObject({
			campaignscalllistuuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ tags: z.array(z.int()).optional() }),
		}),
		z.object({ status: z.literal(200) }),
		'Replace all tags on a campaign',
		'destructive',
		200,
	),
	'channels.postChannelsChannelidEventsDtmf': operation(
		'channels.postChannelsChannelidEventsDtmf',
		'POST',
		'/channels/{channelId}/events/dtmf',
		z.strictObject({
			channelId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputeventdtmf,
		}),
		z.object({ status: z.literal(201) }),
		'Send DTMF tones during a live call',
		'destructive',
		201,
	),
	'channels.postChannelsChannelidEventsHangup': operation(
		'channels.postChannelsChannelidEventsHangup',
		'POST',
		'/channels/{channelId}/events/hangup',
		z.strictObject({
			channelId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(201) }),
		'Hang up a live call channel',
		'destructive',
		201,
	),
	'channels.postChannelsChannelidEventsHoldToggle': operation(
		'channels.postChannelsChannelidEventsHoldToggle',
		'POST',
		'/channels/{channelId}/events/hold/toggle',
		z.strictObject({
			channelId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(201) }),
		'Toggle hold on a live call channel',
		'write',
		201,
	),
	'channels.postChannelsChannelidEventsMuteToggle': operation(
		'channels.postChannelsChannelidEventsMuteToggle',
		'POST',
		'/channels/{channelId}/events/mute/toggle',
		z.strictObject({
			channelId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(201) }),
		'Toggle mute on a live call channel',
		'write',
		201,
	),
	'channels.postChannelsChannelidEventsRecordToggle': operation(
		'channels.postChannelsChannelidEventsRecordToggle',
		'POST',
		'/channels/{channelId}/events/record/toggle',
		z.strictObject({
			channelId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(201) }),
		'Toggle recording on a live call channel',
		'destructive',
		201,
	),
	'channels.postChannelsChannelidEventsTransfer': operation(
		'channels.postChannelsChannelidEventsTransfer',
		'POST',
		'/channels/{channelId}/events/transfer',
		z.strictObject({
			channelId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputeventtransfer,
		}),
		z.object({ status: z.literal(201) }),
		'Transfer a live call to another number or user',
		'destructive',
		201,
	),
	'conferences.getConferences': operation(
		'conferences.getConferences',
		'GET',
		'/conferences',
		z.strictObject({}),
		z.union([noContent, outputconferencelist]),
		'List all conference rooms',
		'read',
	),
	'conferences.getConferencesConferenceid': operation(
		'conferences.getConferencesConferenceid',
		'GET',
		'/conferences/{conferenceId}',
		z.strictObject({
			conferenceId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputconference,
		'Get a conference room by ID',
		'read',
	),
	'conferences.patchConferencesConferenceidPincodePincodeid': operation(
		'conferences.patchConferencesConferenceidPincodePincodeid',
		'PATCH',
		'/conferences/{conferenceId}/pincode/{pincodeId}',
		z.strictObject({
			conferenceId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			pincodeId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Update a conference participant PIN code',
		'destructive',
		200,
	),
	'contacts.deleteContactsContactid': operation(
		'contacts.deleteContactsContactid',
		'DELETE',
		'/contacts/{contactId}',
		z.strictObject({
			contactId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(201) }),
		'Delete a contact',
		'destructive',
		201,
	),
	'contacts.deleteContactsContactidNumbers': operation(
		'contacts.deleteContactsContactidNumbers',
		'DELETE',
		'/contacts/{contactId}/numbers',
		z.strictObject({
			contactId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(201) }),
		'Delete all phone numbers of a contact',
		'destructive',
		201,
	),
	'contacts.deleteContactsContactidNumbersNumber': operation(
		'contacts.deleteContactsContactidNumbersNumber',
		'DELETE',
		'/contacts/{contactId}/numbers/{number}',
		z.strictObject({
			contactId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			number: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(201) }),
		'Delete a specific phone number from a contact',
		'destructive',
		201,
	),
	'contacts.getContacts': operation(
		'contacts.getContacts',
		'GET',
		'/contacts',
		z.strictObject({
			pagination: z.string().optional(),
			alphabetical_order: z.string().optional(),
			search: z.string().optional(),
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
		}),
		z.union([noContent, outputcontactlist]),
		'List your contacts',
		'read',
	),
	'contacts.getContactsContactid': operation(
		'contacts.getContactsContactid',
		'GET',
		'/contacts/{contactId}',
		z.strictObject({
			contactId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputcontactfull,
		'Get a specific contact',
		'read',
	),
	'contacts.patchContactsContactidCompanyCompany': operation(
		'contacts.patchContactsContactidCompanyCompany',
		'PATCH',
		'/contacts/{contactId}/company/{company}',
		z.strictObject({
			contactId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			company: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		"Update a contact's company",
		'write',
		200,
	),
	'contacts.patchContactsContactidFirstnameFirstname': operation(
		'contacts.patchContactsContactidFirstnameFirstname',
		'PATCH',
		'/contacts/{contactId}/firstname/{firstname}',
		z.strictObject({
			contactId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			firstname: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		"Update a contact's first name",
		'write',
		200,
	),
	'contacts.patchContactsContactidLastnameLastname': operation(
		'contacts.patchContactsContactidLastnameLastname',
		'PATCH',
		'/contacts/{contactId}/lastname/{lastname}',
		z.strictObject({
			contactId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			lastname: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		"Update a contact's last name",
		'write',
		200,
	),
	'contacts.patchContactsContactidSharedToggle': operation(
		'contacts.patchContactsContactidSharedToggle',
		'PATCH',
		'/contacts/{contactId}/shared/toggle',
		z.strictObject({
			contactId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Toggle shared status of a contact',
		'write',
		200,
	),
	'contacts.postContacts': operation(
		'contacts.postContacts',
		'POST',
		'/contacts',
		z.strictObject({
			body: z.union([inputcontactfilter, inputnewcontactrequest]),
		}),
		z.union([noContent, outputcontactlist]),
		'Retrieve or create contacts',
		'write',
	),
	'contacts.postContactsContactidNumbers': operation(
		'contacts.postContactsContactidNumbers',
		'POST',
		'/contacts/{contactId}/numbers',
		z.strictObject({
			contactId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputnumbercontactlist,
		}),
		z.object({ status: z.literal(200) }),
		'Add phone number(s) to a contact',
		'write',
		200,
	),
	'contacts.putContactsContactid': operation(
		'contacts.putContactsContactid',
		'PUT',
		'/contacts/{contactId}',
		z.strictObject({
			contactId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputnewcontact,
		}),
		outputnewcontact,
		'Update a contact',
		'write',
	),
	'contacts.putContactsContactidNumbersNumber': operation(
		'contacts.putContactsContactidNumbersNumber',
		'PUT',
		'/contacts/{contactId}/numbers/{number}',
		z.strictObject({
			contactId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			number: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputnumberlight,
		}),
		z.object({ status: z.literal(201) }),
		"Update a contact's phone number",
		'write',
		201,
	),
	'conversations.conversationDeleteArchive': operation(
		'conversations.conversationDeleteArchive',
		'DELETE',
		'/conversations/{convId}/archive',
		z.strictObject({
			convId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Permanently archive a conversation (level 2)',
		'destructive',
		200,
	),
	'conversations.conversationPostArchive': operation(
		'conversations.conversationPostArchive',
		'POST',
		'/conversations/{convId}/archive',
		z.strictObject({
			convId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Archive a conversation (level 1 — soft)',
		'destructive',
		200,
	),
	'conversations.conversationSetPurpose': operation(
		'conversations.conversationSetPurpose',
		'POST',
		'/conversations/{convId}/purpose',
		z.strictObject({
			convId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputbodypurpose,
		}),
		z.object({ status: z.literal(200) }),
		'Set the purpose of a conversation',
		'destructive',
		200,
	),
	'conversations.getConversations': operation(
		'conversations.getConversations',
		'GET',
		'/conversations',
		z.strictObject({
			filter: z
				.array(z.enum(['ALL', 'INTERNAL', 'EXTERNAL', 'COLLABORATIVE']))
				.optional(),
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
		}),
		z.union([noContent, outputconversationlist]),
		'List conversations',
		'read',
	),
	'conversations.getConversationsConvid': operation(
		'conversations.getConversationsConvid',
		'GET',
		'/conversations/{convId}',
		z.strictObject({
			convId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputconversationlight,
		'Get a specific conversation',
		'read',
	),
	'conversations.getConversationsConvidMembers': operation(
		'conversations.getConversationsConvidMembers',
		'GET',
		'/conversations/{convId}/members',
		z.strictObject({
			convId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.union([noContent, outputmemberlist]),
		'List members of a conversation',
		'read',
	),
	'conversations.postConversationsConvidRenameNewname': operation(
		'conversations.postConversationsConvidRenameNewname',
		'POST',
		'/conversations/{convId}/rename/{newName}',
		z.strictObject({
			convId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			newName: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Rename a conversation',
		'destructive',
		200,
	),
	'conversations.postConversationsConvidUnarchive': operation(
		'conversations.postConversationsConvidUnarchive',
		'POST',
		'/conversations/{convId}/unarchive',
		z.strictObject({
			convId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Unarchive a conversation',
		'destructive',
		200,
	),
	'empower.deleteEmpowerCalls': operation(
		'empower.deleteEmpowerCalls',
		'DELETE',
		'/empower/calls',
		z.strictObject({
			body: z.strictObject({
				call_uuids: z.array(z.string()),
				media_only: z.boolean().optional(),
				transcription_only: z.boolean().optional(),
			}),
		}),
		z.object({ status: z.literal(200) }),
		'Delete analyzed calls or their media',
		'destructive',
		200,
	),
	'empower.deleteEmpowerFlagFlagidCallCalluuid': operation(
		'empower.deleteEmpowerFlagFlagidCallCalluuid',
		'DELETE',
		'/empower/flag/{flag_id}/call/{call_uuid}',
		z.strictObject({
			flag_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			call_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Disassociate a flag from a call',
		'destructive',
		200,
	),
	'empower.getEmpowerCallCalluuid': operation(
		'empower.getEmpowerCallCalluuid',
		'GET',
		'/empower/call/{callUUID}',
		z.strictObject({
			callUUID: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputcallEmpower,
		'Get call details by UUID',
		'read',
	),
	'empower.getEmpowerCallCalluuidMoments': operation(
		'empower.getEmpowerCallCalluuidMoments',
		'GET',
		'/empower/call/{callUUID}/moments',
		z.strictObject({
			callUUID: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.array(outputmoment),
		'Get key moments detected in a call',
		'read',
	),
	'empower.getEmpowerCallCalluuidSummary': operation(
		'empower.getEmpowerCallCalluuidSummary',
		'GET',
		'/empower/call/{callUUID}/summary',
		z.strictObject({
			callUUID: z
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
				summary: z.array(outputsummary).optional(),
				recap: outputrecap.optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Get AI-generated call summary',
		'read',
	),
	'empower.getEmpowerCalls': operation(
		'empower.getEmpowerCalls',
		'GET',
		'/empower/calls',
		z.strictObject({
			call_source: z.string().optional(),
			call_direction: z.enum(['in', 'out']).optional(),
			call_date_from: z.string().optional(),
			call_date_to: z.string().optional(),
			creation_date_from: z.string().optional(),
			creation_date_to: z.string().optional(),
			audio_duration_from: z.number().optional(),
			audio_duration_to: z.number().optional(),
			language: z.string().optional(),
			favorite: z.boolean().optional(),
			state: z
				.enum(['pending', 'done', 'error', 'planified', 'invalid'])
				.optional(),
			moment_id: z.string().optional(),
			user_id: z.string().optional(),
			phone_number: z.string().optional(),
			speaker_type: z.enum(['client', 'agent']).optional(),
			mood_label: z.enum(['positive', 'negative', 'neutral']).optional(),
			tags: z.string().optional(),
			sort_order: z.enum(['DESC', 'ASC']).optional(),
			offset: z.int().optional(),
			limit: z.int().optional(),
			search_text: z.string().optional(),
		}),
		z.array(outputgetCallEmpowerResBody),
		'List analyzed calls',
		'read',
	),
	'empower.getEmpowerFlags': operation(
		'empower.getEmpowerFlags',
		'GET',
		'/empower/flags',
		z.strictObject({}),
		z.union([
			noContent,
			z.array(
				z
					.object({
						flag_id: z.string().optional(),
						team_id: z.number().refine(Number.isInteger).optional(),
						name: z.string().optional(),
						description: z.string().optional(),
						color: z.string().optional(),
						created_by: z.number().refine(Number.isInteger).optional(),
						reason: z.string().optional(),
						creation_date: z.string().optional(),
						update_date: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
		]),
		'List team flags',
		'read',
	),
	'empower.getEmpowerPlatformPlatformnameChannelChannelid': operation(
		'empower.getEmpowerPlatformPlatformnameChannelChannelid',
		'GET',
		'/empower/platform/{platformName}/channel/{channelID}',
		z.strictObject({
			platformName: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			channelID: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.string(),
		'Get call UUID from platform and channel',
		'read',
	),
	'empower.getSummaryByDateOrUserID': operation(
		'empower.getSummaryByDateOrUserID',
		'POST',
		'/empower/call',
		z.strictObject({
			body: z.strictObject({
				start_date: z.string(),
				end_date: z.string(),
				user_id: z.int(),
				limit: z.int(),
				offset: z.int(),
			}),
		}),
		z.union([
			noContent,
			z.array(
				z
					.object({
						recap: z
							.object({
								summary: z
									.object({
										french: z.string().optional(),
										english: z.string().nullable().optional(),
										spanish: z.string().nullable().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
								type: z.string().optional(),
								important: z.boolean().optional(),
								importance_score: z
									.number()
									.refine(Number.isInteger)
									.optional(),
								review_reasons: z.array(z.string()).optional(),
								customer_satisfaction_score: z
									.number()
									.refine(Number.isInteger)
									.nullable()
									.optional(),
								information_accuracy: z.string().nullable().optional(),
								politeness_professionalism: z.boolean().optional(),
								call_reasons: z.array(z.string()).optional(),
								pain_points: z.array(z.string()).optional(),
								follow_up_actions: z.array(z.string()).optional(),
								resolution_steps: z.array(z.string()).optional(),
								call_outcome: z.string().optional(),
								customer_sentiment: z.string().optional(),
								sales_opportunities: z.array(z.string()).optional(),
								call_rating: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							)
							.optional(),
						call_score: z.number().refine(Number.isInteger).optional(),
						moments: z.array(outputmoment).optional(),
						transcription: z
							.object({
								duration: z.number().optional(),
								num_channels: z
									.number()
									.refine(Number.isInteger)
									.nullable()
									.optional(),
								speeches: z
									.array(
										z
											.object({
												channelId: z
													.number()
													.refine(Number.isInteger)
													.optional(),
												start: z.number().optional(),
												end: z.number().optional(),
												duration: z.number().optional(),
												text: z.string().optional(),
												words: z
													.array(
														z
															.object({
																text: z.string().optional(),
																start: z.number().optional(),
																end: z.number().optional(),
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
								text: z.string().nullable().optional(),
								prediction_time: z.number().optional(),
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
			),
		]),
		'Retrieve call summaries by date range or user',
		'read',
	),
	'empower.postEmpowerAnalytics': operation(
		'empower.postEmpowerAnalytics',
		'POST',
		'/empower/analytics',
		z.strictObject({
			body: z.strictObject({
				user_id: z.array(z.number().refine(Number.isInteger)).optional(),
				group_id: z.array(z.number().refine(Number.isInteger)).optional(),
				time_frame: z
					.strictObject({ start_time: z.string(), end_time: z.string() })
					.optional(),
				output: z.literal('json').optional(),
				type: z.string().optional(),
			}),
		}),
		z.union([
			noContent,
			z
				.object({
					charts: z.record(z.string(), z.json()).optional(),
					graph: z
						.array(
							z
								.object({
									t_date: z.string().optional(),
									avg_talk_ratio: z.number().optional(),
									avg_longest_monologue: z.number().optional(),
									avg_number_of_interruptions: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									avg_words_rate: z.number().optional(),
									avg_call_rating: z.number().optional(),
									avg_number_of_interactivity: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									avg_duration_in_s: z.number().optional(),
									sum_mood_positive: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									sum_mood_neutral: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									sum_mood_negative: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									sum_mood_slightly_positive: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									sum_mood_slightly_negative: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									sum_mood_is_null: z
										.number()
										.refine(Number.isInteger)
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
					users: z
						.array(
							z
								.object({
									user_id: z.number().refine(Number.isInteger).optional(),
									total_call: z.number().refine(Number.isInteger).optional(),
									min_longest_monologue: z.number().optional(),
									max_longest_monologue: z.number().optional(),
									avg_talk_ratio: z.number().optional(),
									avg_longest_monologue: z.number().optional(),
									avg_call_rating: z.number().optional(),
									avg_duration_in_s: z.number().optional(),
									sum_mood_neutral: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									sum_mood_slightly_negative: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									most_used_moments: z
										.array(
											z
												.object({
													moment_id: z
														.number()
														.refine(Number.isInteger)
														.optional(),
													moment_label: z.string().optional(),
													count: z.number().refine(Number.isInteger).optional(),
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
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		]),
		'Download Empower analytics and statistics',
		'read',
	),
	'empower.postEmpowerChat': operation(
		'empower.postEmpowerChat',
		'POST',
		'/empower/chat',
		z.strictObject({
			body: z.strictObject({
				chat_history: z.array(inputChatHistoryItem),
				call_id: z.string(),
				related_to: z.array(z.int()).optional(),
				related_meet: z.string().nullable().optional(),
				message: z.string(),
				transcription: z.array(z.string()),
				user_id: z.int(),
			}),
		}),
		z
			.object({
				transcription: z.array(z.string()).optional(),
				response: z.string().optional(),
			})
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Send a message to Empower AI chat',
		'destructive',
	),
	'empower.postEmpowerFlagFlagidCallCalluuid': operation(
		'empower.postEmpowerFlagFlagidCallCalluuid',
		'POST',
		'/empower/flag/{flag_id}/call/{call_uuid}',
		z.strictObject({
			flag_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			call_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Associate a flag with a call',
		'write',
		200,
	),
	'empower.postEmpowerLogsCalls': operation(
		'empower.postEmpowerLogsCalls',
		'POST',
		'/empower/logs/calls',
		z.strictObject({ body: inputempowerLogsCallsRequest }),
		z.union([noContent, outputempowerLogsCallsResponse]),
		'Get Empower call logs',
		'read',
	),
	'groups.deleteGroupsGroupidUsers': operation(
		'groups.deleteGroupsGroupidUsers',
		'DELETE',
		'/groups/{groupId}/users',
		z.strictObject({
			groupId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.array(z.int()),
		}),
		z.object({ status: z.literal(200) }),
		'Remove users from a group',
		'destructive',
		200,
	),
	'groups.getGroups': operation(
		'groups.getGroups',
		'GET',
		'/groups',
		z.strictObject({
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
		}),
		outputgrouplist,
		'List groups',
		'read',
	),
	'groups.getGroupsGroupid': operation(
		'groups.getGroupsGroupid',
		'GET',
		'/groups/{groupId}',
		z.strictObject({
			groupId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
		}),
		outputgroupfull,
		'Get a group by ID',
		'read',
	),
	'groups.patchGroupsGroupidIsjumperToggle': operation(
		'groups.patchGroupsGroupidIsjumperToggle',
		'PATCH',
		'/groups/{groupId}/isjumper/toggle',
		z.strictObject({
			groupId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Toggle free access on a group',
		'write',
		200,
	),
	'groups.patchGroupsGroupidUsersUseridRingDurationRingduration': operation(
		'groups.patchGroupsGroupidUsersUseridRingDurationRingduration',
		'PATCH',
		'/groups/{groupId}/users/{userId}/ring_duration/{ringDuration}',
		z.strictObject({
			groupId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			ringDuration: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Update ring duration for a user in a group',
		'write',
		200,
	),
	'groups.postGroupsGroupidUsers': operation(
		'groups.postGroupsGroupidUsers',
		'POST',
		'/groups/{groupId}/users',
		z.strictObject({
			groupId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputaddusergroup,
		}),
		z.object({ status: z.literal(200) }),
		'Add a user to a group',
		'write',
		200,
	),
	'ivrs.getIvrs': operation(
		'ivrs.getIvrs',
		'GET',
		'/ivrs',
		z.strictObject({}),
		z.union([noContent, outputivrlist]),
		'List IVRs (Interactive Voice Response)',
		'read',
	),
	'ivrs.getIvrsIvrid': operation(
		'ivrs.getIvrsIvrid',
		'GET',
		'/ivrs/{ivrId}',
		z.strictObject({
			ivrId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputivr,
		'Get an IVR by ID',
		'read',
	),
	'ivrs.getIvrsIvridScenarios': operation(
		'ivrs.getIvrsIvridScenarios',
		'GET',
		'/ivrs/{ivrId}/scenarios',
		z.strictObject({
			ivrId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.union([noContent, outputscenariolist]),
		'List scenarios for a specific IVR',
		'read',
	),
	'ivrs.getIvrsIvridScenariosScenarioid': operation(
		'ivrs.getIvrsIvridScenariosScenarioid',
		'GET',
		'/ivrs/{ivrId}/scenarios/{scenarioId}',
		z.strictObject({
			ivrId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			scenarioId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputscenario,
		'Get a specific scenario for an IVR',
		'read',
	),
	'ivrs.getScenarios': operation(
		'ivrs.getScenarios',
		'GET',
		'/scenarios',
		z.strictObject({}),
		z.union([noContent, outputscenariolist]),
		'List all scenarios across all IVRs',
		'read',
	),
	'ivrs.getScenariosScenarioid': operation(
		'ivrs.getScenariosScenarioid',
		'GET',
		'/scenarios/{scenarioId}',
		z.strictObject({
			scenarioId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputscenario,
		'Get a specific scenario by ID',
		'read',
	),
	'meets.createMeet': operation(
		'meets.createMeet',
		'POST',
		'/meets',
		z.strictObject({ body: inputmeetcreatebody }),
		outputmeetcreated,
		'Create an instant or scheduled meet',
		'destructive',
	),
	'meets.getMeetSession': operation(
		'meets.getMeetSession',
		'GET',
		'/meets/sessions/{event_sync_uuid}',
		z.strictObject({
			event_sync_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			host_user_id: z.number().refine(Number.isInteger).optional(),
		}),
		outputmeetsession,
		'Get one live session of a meet',
		'read',
	),
	'meets.listMeetCalendar': operation(
		'meets.listMeetCalendar',
		'POST',
		'/meets/calendar',
		z.strictObject({
			host_user_id: z.number().refine(Number.isInteger).optional(),
			body: inputmeetcalendarbody,
		}),
		outputmeetpage,
		"List the host's calendar meetings",
		'read',
	),
	'meets.listMeetEvents': operation(
		'meets.listMeetEvents',
		'GET',
		'/meets',
		z.strictObject({
			host_user_id: z.number().refine(Number.isInteger).optional(),
			search: z.string().optional(),
			scrolling_date: z.string().optional(),
			timezone: z.string().optional(),
			offset: z.int().min(0).optional(),
			limit: z.int().min(0).optional(),
		}),
		outputmeetpage,
		"List the host's meetings for one day",
		'read',
	),
	'meets.listMeetParticipants': operation(
		'meets.listMeetParticipants',
		'GET',
		'/meets/participants',
		z.strictObject({
			host_user_id: z.number().refine(Number.isInteger).optional(),
			event_uuid: z.string(),
		}),
		outputmeetparticipants,
		'List participants of one meeting',
		'read',
	),
	'meets.listMeetSessions': operation(
		'meets.listMeetSessions',
		'GET',
		'/meets/{event_uuid}/sessions',
		z.strictObject({
			event_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			host_user_id: z.number().refine(Number.isInteger).optional(),
		}),
		outputmeetsessionlist,
		'List live sessions of one meet',
		'read',
	),
	'meets.listMeetsToday': operation(
		'meets.listMeetsToday',
		'GET',
		'/meets/today',
		z.strictObject({
			host_user_id: z.number().refine(Number.isInteger).optional(),
		}),
		outputmeettodaylist,
		"List the host's meetings for today",
		'read',
	),
	'messages.conversationDeleteMessageArchive': operation(
		'messages.conversationDeleteMessageArchive',
		'DELETE',
		'/conversations/{convId}/messages/{messageId}/archive',
		z.strictObject({
			convId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			messageId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Permanently archive a message (level 2)',
		'destructive',
		200,
	),
	'messages.conversationMessageUnarchive': operation(
		'messages.conversationMessageUnarchive',
		'POST',
		'/conversations/{convId}/messages/{messageId}/unarchive',
		z.strictObject({
			convId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			messageId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Unarchive a message',
		'destructive',
		200,
	),
	'messages.conversationPostMessageArchive': operation(
		'messages.conversationPostMessageArchive',
		'POST',
		'/conversations/{convId}/messages/{messageId}/archive',
		z.strictObject({
			convId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			messageId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Archive a message (level 1 — soft)',
		'destructive',
		200,
	),
	'messages.getConversationsConvidMessages': operation(
		'messages.getConversationsConvidMessages',
		'GET',
		'/conversations/{convId}/messages',
		z.strictObject({
			limit_count: z.number().refine(Number.isInteger).optional(),
			last_id_returned: z.number().refine(Number.isInteger).optional(),
			display_archived: z.boolean().optional(),
			convId: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.union([noContent, outputconversationmessagelist]),
		'List messages from a conversation',
		'read',
	),
	'numbers.getNumbers': operation(
		'numbers.getNumbers',
		'GET',
		'/numbers',
		z.strictObject({
			is_user: z.boolean().optional(),
			is_ivr: z.boolean().optional(),
			is_fax: z.boolean().optional(),
			is_conference: z.boolean().optional(),
			is_available: z.boolean().optional(),
		}),
		z.union([noContent, outputnumberlist]),
		'List team phone numbers',
		'read',
	),
	'numbers.getNumbersNumber': operation(
		'numbers.getNumbersNumber',
		'GET',
		'/numbers/{number}',
		z.strictObject({
			number: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputnumber,
		"Get a specific phone number's details",
		'read',
	),
	'numbers.patchNumbersNumber': operation(
		'numbers.patchNumbersNumber',
		'PATCH',
		'/numbers/{number}',
		z.strictObject({
			number: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				user_id: z.number().refine(Number.isInteger).optional(),
				ivr_id: z.number().refine(Number.isInteger).optional(),
				conference_id: z.number().refine(Number.isInteger).optional(),
			}),
		}),
		z.object({ status: z.literal(200) }),
		'Assign a phone number to a user, IVR, or conference',
		'destructive',
		200,
	),
	'presences.getPresences': operation(
		'presences.getPresences',
		'GET',
		'/presences',
		z.strictObject({}),
		outputuserspresences,
		'List all team presences',
		'read',
	),
	'presences.getUsersUseridPresences': operation(
		'presences.getUsersUseridPresences',
		'GET',
		'/users/{userId}/presences',
		z.strictObject({
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputuserpresences,
		"Get a user's presence status",
		'read',
	),
	'profiles.getProfiles': operation(
		'profiles.getProfiles',
		'GET',
		'/profiles',
		z.strictObject({}),
		z.union([noContent, outputprofilelist]),
		'List all team profiles',
		'read',
	),
	'profiles.getProfilesProfileid': operation(
		'profiles.getProfilesProfileid',
		'GET',
		'/profiles/{profileId}',
		z.strictObject({
			profileId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputprofile,
		'Get a profile by ID',
		'read',
	),
	'sms.postPushSms': operation(
		'sms.postPushSms',
		'POST',
		'/push/sms',
		z.strictObject({
			body: z.strictObject({
				archived_auto: z.boolean().nullable().optional(),
				from_number: z.string().min(1),
				to_number: z.string().min(1),
				content: z.string().min(1),
				user_id_forced: z.number().refine(Number.isInteger).optional(),
				scheduled_at: z.string().optional(),
			}),
		}),
		z.object({
			message_id: z.number().refine(Number.isInteger),
			conv_id: z.number().refine(Number.isInteger).optional(),
		}),
		'Send an SMS',
		'destructive',
	),
	'sms.postPushSmsV1': operation(
		'sms.postPushSmsV1',
		'POST',
		'/push/sms/v1',
		z.strictObject({
			body: z.strictObject({
				from_alphanum: z.string().min(1),
				to_number: z.int(),
				content: z.string().min(1),
				user_id: z.number().refine(Number.isInteger).optional(),
			}),
		}),
		outputresponseonewaysms,
		'Send a one-way SMS (admin only)',
		'destructive',
	),
	'sms.postSmsOptIn': operation(
		'sms.postSmsOptIn',
		'POST',
		'/sms/opt-in',
		z.strictObject({ body: inputbodysmsoptin }),
		z.object({ status: z.literal(200) }),
		'Opt a number back in to SMS',
		'destructive',
		200,
	),
	'sms.postSmsOptOut': operation(
		'sms.postSmsOptOut',
		'POST',
		'/sms/opt-out',
		z.strictObject({ body: inputbodysmsoptout }),
		z.object({ status: z.literal(200) }),
		'Opt a number out of SMS',
		'destructive',
		200,
	),
	'snoozes.getSnoozes': operation(
		'snoozes.getSnoozes',
		'GET',
		'/snoozes',
		z.strictObject({}),
		outputsnoozelabel,
		'List available snooze labels',
		'read',
	),
	'tags.getTags': operation(
		'tags.getTags',
		'GET',
		'/tags',
		z.strictObject({}),
		z.union([noContent, outputtaglist]),
		'List all call tags',
		'read',
	),
	'tags.getTagsTagid': operation(
		'tags.getTagsTagid',
		'GET',
		'/tags/{tagId}',
		z.strictObject({
			tagId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputtag,
		'Get a tag by ID',
		'read',
	),
	'tags.postTags': operation(
		'tags.postTags',
		'POST',
		'/tags',
		z.strictObject({
			body: z.strictObject({
				name: z.string().optional(),
				color: z
					.enum([
						'ff6b6b',
						'F06292',
						'BA68C8',
						'9575CD',
						'7986CB',
						'64B5F6',
						'4FC3F7',
						'4DD0E1',
						'4DB6AC',
						'81C784',
						'AED581',
						'DCE775',
						'FFD54F',
						'FFB74D',
						'FF8A65',
						'A1887F',
						'E0E0E0',
						'90A4AE',
					])
					.optional(),
				description: z.string().optional(),
			}),
		}),
		z.object({ status: z.literal(200) }),
		'Create a new call tag',
		'write',
		200,
	),
	'task.postPublicTasksTeam': operation(
		'task.postPublicTasksTeam',
		'POST',
		'/tasks/team',
		z.strictObject({ body: inputteamtaskrequest }),
		z.array(outputtask),
		'Get team tasks',
		'read',
	),
	'task.postPublicTasksTeamCreateBatch': operation(
		'task.postPublicTasksTeamCreateBatch',
		'POST',
		'/tasks/team/create_batch',
		z.strictObject({ body: inputcreatetaskbatch }),
		z.union([noContent, z.array(z.string())]),
		'Create a batch of tasks from a list of numbers',
		'destructive',
	),
	'teams.getTeamPlansData': operation(
		'teams.getTeamPlansData',
		'GET',
		'/teams/plans_data',
		z.strictObject({}),
		outputplansdataresponse,
		'Get team subscription plans',
		'read',
	),
	'teams.getTeams': operation(
		'teams.getTeams',
		'GET',
		'/teams',
		z.strictObject({}),
		outputteam,
		'Get team information',
		'read',
	),
	'transcriptions.getTranscriptions': operation(
		'transcriptions.getTranscriptions',
		'GET',
		'/transcriptions',
		z.strictObject({
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
			search: z.string().optional(),
			audio_duration_from: z.number().refine(Number.isInteger).optional(),
			audio_duration_to: z.number().refine(Number.isInteger).optional(),
			created_from: z.string().optional(),
			created_to: z.string().optional(),
		}),
		z.union([noContent, outputtranscriptionlist]),
		'List call transcriptions',
		'read',
	),
	'transcriptions.getTranscriptionsCallid': operation(
		'transcriptions.getTranscriptionsCallid',
		'GET',
		'/transcriptions/{callId}',
		z.strictObject({
			callId: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputtranscriptionlist,
		'Get a single transcription by call ID',
		'read',
	),
	'users.deleteUsersUserid': operation(
		'users.deleteUsersUserid',
		'DELETE',
		'/users/{userId}',
		z.strictObject({
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			type: z.enum(['DELETED', 'ARCHIVED']).optional(),
		}),
		z.object({ status: z.literal(200) }),
		'Delete or archive a user',
		'destructive',
		200,
	),
	'users.getUsers': operation(
		'users.getUsers',
		'GET',
		'/users',
		z.strictObject({}),
		outputuserlist,
		'List all team users',
		'read',
	),
	'users.getUsersUserid': operation(
		'users.getUsersUserid',
		'GET',
		'/users/{userId}',
		z.strictObject({
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputuserfull,
		'Get a user by ID',
		'read',
	),
	'users.getUsersUseridPlannings': operation(
		'users.getUsersUseridPlannings',
		'GET',
		'/users/{userId}/plannings',
		z.strictObject({
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputuserplannings,
		"Get a user's weekly planning",
		'read',
	),
	'users.getUsersUseridSnoozeLog': operation(
		'users.getUsersUseridSnoozeLog',
		'GET',
		'/users/{userId}/snooze/log',
		z.strictObject({
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit_count: z.number().refine(Number.isInteger).optional(),
			limit_offset: z.number().refine(Number.isInteger).optional(),
		}),
		outputsnoozeloglist,
		"Get a user's snooze history",
		'read',
	),
	'users.inviteUser': operation(
		'users.inviteUser',
		'POST',
		'/users/invite',
		z.strictObject({ body: inputinviteuserrequest }),
		outputinviteuserresponse,
		'Invite multiple users to the team',
		'destructive',
	),
	'users.postUsersUseridProfilesProfileid': operation(
		'users.postUsersUseridProfilesProfileid',
		'POST',
		'/users/{userId}/profiles/{profileId}',
		z.strictObject({
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			profileId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Assign a profile to a user',
		'write',
		200,
	),
	'users.putUsersUseridPlannings': operation(
		'users.putUsersUseridPlannings',
		'PUT',
		'/users/{userId}/plannings',
		z.strictObject({
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.array(inputtimeranges),
		}),
		z.object({ status: z.literal(200) }),
		"Replace a user's entire weekly planning",
		'write',
		200,
	),
	'users.putUsersUseridPlanningsDay': operation(
		'users.putUsersUseridPlanningsDay',
		'PUT',
		'/users/{userId}/plannings/{day}',
		z.strictObject({
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			day: z
				.enum([
					'monday',
					'tuesday',
					'wednesday',
					'thursday',
					'friday',
					'saturday',
					'sunday',
				])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.array(inputtimerangesshort),
		}),
		z.object({ status: z.literal(200) }),
		"Replace a user's planning for a specific day",
		'write',
		200,
	),
	'users.putUsersUseridSnooze': operation(
		'users.putUsersUseridSnooze',
		'PUT',
		'/users/{userId}/snooze',
		z.strictObject({
			userId: z
				.number()
				.refine(Number.isInteger)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				name: z.string().optional(),
				duration: z.int().nullable().optional(),
			}),
		}),
		z.object({ status: z.literal(200) }),
		"Set or clear a user's snooze status",
		'write',
		200,
	),
	'whatsapp.createWhatsappTemplate': operation(
		'whatsapp.createWhatsappTemplate',
		'POST',
		'/whatsapp/templates',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				account_uuid: z.string(),
				data: z.string().optional(),
				category: inputwhatsapptemplatecategory.optional(),
				components: z.array(inputwhatsapptemplatecomponentinput).optional(),
			}),
		}),
		z.string(),
		'Create a WhatsApp template',
		'destructive',
	),
	'whatsapp.deleteWhatsappTemplate': operation(
		'whatsapp.deleteWhatsappTemplate',
		'DELETE',
		'/whatsapp/templates/{template_uuid}',
		z.strictObject({
			template_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(200) }),
		'Delete a WhatsApp template',
		'destructive',
		200,
	),
	'whatsapp.getWhatsappAccounts': operation(
		'whatsapp.getWhatsappAccounts',
		'GET',
		'/whatsapp/accounts',
		z.strictObject({}),
		outputwhatsappaccountlist,
		'List WhatsApp accounts',
		'read',
	),
	'whatsapp.getWhatsappConversations': operation(
		'whatsapp.getWhatsappConversations',
		'POST',
		'/whatsapp/conversations',
		z.strictObject({
			body: z.strictObject({
				limit_count: z.int().min(0).optional(),
				limit_offset: z.int().min(0).optional(),
				account_uuid: z.string().optional(),
			}),
		}),
		outputwhatsappconversationlist,
		'List WhatsApp conversations',
		'read',
	),
	'whatsapp.getWhatsappMessages': operation(
		'whatsapp.getWhatsappMessages',
		'GET',
		'/whatsapp/conversations/{conversation_uuid}/messages',
		z.strictObject({
			conversation_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			limit_count: z.int().min(0).optional(),
			last_message_uuid: z.string().optional(),
		}),
		outputwhatsappmessagelist,
		'Get WhatsApp conversation messages',
		'read',
	),
	'whatsapp.getWhatsappTemplates': operation(
		'whatsapp.getWhatsappTemplates',
		'GET',
		'/whatsapp/{account_uuid}/templates',
		z.strictObject({
			account_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputwhatsapptemplatelist,
		'List templates for a WhatsApp account',
		'read',
	),
	'whatsapp.putWhatsappTemplate': operation(
		'whatsapp.putWhatsappTemplate',
		'PUT',
		'/whatsapp/templates/{template_uuid}',
		z.strictObject({
			template_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				category: inputwhatsapptemplatecategory,
				components: z.array(inputwhatsapptemplatecomponentinput),
			}),
		}),
		z.object({ status: z.literal(200) }),
		'Update a WhatsApp template',
		'destructive',
		200,
	),
	'whatsapp.sendWhatsappMessage': operation(
		'whatsapp.sendWhatsappMessage',
		'POST',
		'/whatsapp/messages',
		z.strictObject({
			body: z.strictObject({ conversation_uuid: z.string(), data: z.string() }),
		}),
		z.object({ status: z.literal(200) }),
		'Send a WhatsApp message',
		'destructive',
		200,
	),
	'whatsapp.sendWhatsappTemplate': operation(
		'whatsapp.sendWhatsappTemplate',
		'POST',
		'/whatsapp/templates/send',
		z.strictObject({
			body: z.strictObject({
				template_uuid: z.string(),
				external_number: z.int(),
				account_uuid: z.string().optional(),
				variables: z.record(z.string(), z.string()).optional(),
			}),
		}),
		z.object({ status: z.literal(200) }),
		'Send a WhatsApp template message',
		'destructive',
		200,
	),
	'workflow.createWorkflowCampaign': operation(
		'workflow.createWorkflowCampaign',
		'POST',
		'/workflow/campaigns',
		z.strictObject({ body: inputworkflowcreatecampaignbody }),
		outputworkflowcampaignextended,
		'Create a workflow campaign',
		'destructive',
	),
	'workflow.createWorkflowTemplate': operation(
		'workflow.createWorkflowTemplate',
		'POST',
		'/workflow/templates',
		z.strictObject({ body: inputworkflowcreatetemplatebody }),
		outputworkflowtemplate,
		'Create a workflow template',
		'destructive',
	),
	'workflow.deleteWorkflowCampaign': operation(
		'workflow.deleteWorkflowCampaign',
		'DELETE',
		'/workflow/campaigns/{campaign_uuid}',
		z.strictObject({
			campaign_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a workflow campaign that never ran',
		'destructive',
		204,
	),
	'workflow.editWorkflowTemplateDraft': operation(
		'workflow.editWorkflowTemplateDraft',
		'PUT',
		'/workflow/templates/{template_uuid}/draft',
		z.strictObject({
			template_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputworkfloweditdraftbody,
		}),
		outputworkflowtemplateversion,
		'Replace the draft graph of a workflow template',
		'destructive',
	),
	'workflow.getWorkflowCampaign': operation(
		'workflow.getWorkflowCampaign',
		'GET',
		'/workflow/campaigns/{campaign_uuid}',
		z.strictObject({
			campaign_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputworkflowcampaignextended,
		'Get a workflow campaign with its agents and counters',
		'read',
	),
	'workflow.getWorkflowLead': operation(
		'workflow.getWorkflowLead',
		'GET',
		'/workflow/leads/{lead_uuid}',
		z.strictObject({
			lead_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputworkflowlead,
		'Get a workflow lead',
		'read',
	),
	'workflow.getWorkflowTemplate': operation(
		'workflow.getWorkflowTemplate',
		'GET',
		'/workflow/templates/{template_uuid}',
		z.strictObject({
			template_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputworkflowtemplateextended,
		'Get a workflow template with its draft graph',
		'read',
	),
	'workflow.importWorkflowLeads': operation(
		'workflow.importWorkflowLeads',
		'POST',
		'/workflow/campaigns/{campaign_uuid}/leads',
		z.strictObject({
			campaign_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputworkflowimportleadsbody,
		}),
		outputworkflowimportreport,
		'Import leads into a workflow campaign (JSON)',
		'destructive',
	),
	'workflow.listWorkflowCampaignSettingChanges': operation(
		'workflow.listWorkflowCampaignSettingChanges',
		'GET',
		'/workflow/campaigns/{campaign_uuid}/setting-changes',
		z.strictObject({
			campaign_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			cursor: z.string().optional(),
			limit: z.number().refine(Number.isInteger).optional(),
		}),
		outputworkflowsettingchangepage,
		'List recorded setting changes of a workflow campaign',
		'read',
	),
	'workflow.listWorkflowCampaigns': operation(
		'workflow.listWorkflowCampaigns',
		'GET',
		'/workflow/campaigns',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.number().refine(Number.isInteger).optional(),
			status: z
				.enum(['DRAFT', 'PUBLISHED', 'STARTED', 'PAUSED', 'ARCHIVED', 'DONE'])
				.optional(),
		}),
		outputworkflowcampaignpage,
		'List workflow campaigns',
		'read',
	),
	'workflow.listWorkflowLeads': operation(
		'workflow.listWorkflowLeads',
		'GET',
		'/workflow/campaigns/{campaign_uuid}/leads',
		z.strictObject({
			campaign_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			cursor: z.string().optional(),
			limit: z.number().refine(Number.isInteger).optional(),
			status: z
				.enum([
					'PENDING',
					'RUNNING',
					'WAITING',
					'COMPLETED',
					'STOPPED',
					'FAILED',
				])
				.optional(),
			call_state: z.enum(['pending', 'in_flight', 'done']).optional(),
			last_outcome: z.string().optional(),
			last_disposition: z.string().optional(),
			assigned_to: z.number().refine(Number.isInteger).optional(),
			search: z.string().optional(),
			sort: z.string().optional(),
		}),
		outputworkflowleadpage,
		'List the leads of a workflow campaign',
		'read',
	),
	'workflow.listWorkflowTemplates': operation(
		'workflow.listWorkflowTemplates',
		'GET',
		'/workflow/templates',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.number().refine(Number.isInteger).optional(),
			status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional(),
		}),
		outputworkflowtemplatepage,
		'List workflow templates',
		'read',
	),
	'workflow.patchWorkflowCampaign': operation(
		'workflow.patchWorkflowCampaign',
		'PATCH',
		'/workflow/campaigns/{campaign_uuid}',
		z.strictObject({
			campaign_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputworkflowpatchcampaignbody,
		}),
		outputworkflowcampaignextended,
		'Update a workflow campaign',
		'destructive',
	),
	'workflow.patchWorkflowTemplate': operation(
		'workflow.patchWorkflowTemplate',
		'PATCH',
		'/workflow/templates/{template_uuid}',
		z.strictObject({
			template_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputworkflowpatchtemplatebody,
		}),
		outputworkflowtemplate,
		'Rename or archive a workflow template',
		'destructive',
	),
	'workflow.publishWorkflowTemplate': operation(
		'workflow.publishWorkflowTemplate',
		'POST',
		'/workflow/templates/{template_uuid}/publish',
		z.strictObject({
			template_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputworkflowtemplate,
		'Publish the draft of a workflow template',
		'destructive',
	),
	'workflow.setWorkflowCampaignStatus': operation(
		'workflow.setWorkflowCampaignStatus',
		'PATCH',
		'/workflow/campaigns/{campaign_uuid}/status',
		z.strictObject({
			campaign_uuid: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputworkflowsetstatusbody,
		}),
		outputworkflowcampaignextended,
		'Start, pause or archive a workflow campaign',
		'destructive',
	),
};
export const ringoverEndpoints = {
	blacklist: {
		deleteBlacklistsNumbersPhonenumber:
			operations['blacklist.deleteBlacklistsNumbersPhonenumber'].endpoint,
		deleteUsersUseridBlacklistsNumbersPhonenumber:
			operations['blacklist.deleteUsersUseridBlacklistsNumbersPhonenumber']
				.endpoint,
		getBlacklistsNumbers: operations['blacklist.getBlacklistsNumbers'].endpoint,
		getBlacklistsNumbersPhonenumber:
			operations['blacklist.getBlacklistsNumbersPhonenumber'].endpoint,
		getUsersUseridBlacklistsNumbers:
			operations['blacklist.getUsersUseridBlacklistsNumbers'].endpoint,
		getUsersUseridBlacklistsNumbersPhonenumber:
			operations['blacklist.getUsersUseridBlacklistsNumbersPhonenumber']
				.endpoint,
		patchBlacklistsNumbersPhonenumberCommentNewcomment:
			operations['blacklist.patchBlacklistsNumbersPhonenumberCommentNewcomment']
				.endpoint,
		patchUsersUseridBlacklistsNumbersPhonenumberCommentNewcomment:
			operations[
				'blacklist.patchUsersUseridBlacklistsNumbersPhonenumberCommentNewcomment'
			].endpoint,
		postBlacklistsNumbers:
			operations['blacklist.postBlacklistsNumbers'].endpoint,
		postUsersUseridBlacklistsNumbers:
			operations['blacklist.postUsersUseridBlacklistsNumbers'].endpoint,
	},
	callbacks: {
		postCallback: operations['callbacks.postCallback'].endpoint,
		postIvrsIvridCallback:
			operations['callbacks.postIvrsIvridCallback'].endpoint,
	},
	calls: {
		archiveCallLogs: operations['calls.archiveCallLogs'].endpoint,
		deleteCallsCallid: operations['calls.deleteCallsCallid'].endpoint,
		deleteCallsCallidChannelsChannelid:
			operations['calls.deleteCallsCallidChannelsChannelid'].endpoint,
		getCalls: operations['calls.getCalls'].endpoint,
		getCallsCallid: operations['calls.getCallsCallid'].endpoint,
		getCallsCallidSurveys: operations['calls.getCallsCallidSurveys'].endpoint,
		postCalls: operations['calls.postCalls'].endpoint,
		postCallsCurrent: operations['calls.postCallsCurrent'].endpoint,
	},
	campaigns: {
		deleteCampaignsCallCampaignscalllistuuidGroups:
			operations['campaigns.deleteCampaignsCallCampaignscalllistuuidGroups']
				.endpoint,
		deleteCampaignsCallCampaignscalllistuuidNumbers:
			operations['campaigns.deleteCampaignsCallCampaignscalllistuuidNumbers']
				.endpoint,
		deleteCampaignsCallCampaignscalllistuuidNumbersColumns:
			operations[
				'campaigns.deleteCampaignsCallCampaignscalllistuuidNumbersColumns'
			].endpoint,
		deleteCampaignsCallCampaignscalllistuuidTags:
			operations['campaigns.deleteCampaignsCallCampaignscalllistuuidTags']
				.endpoint,
		deleteCampaignsCallCampaignscalllistuuidTagsTagid:
			operations['campaigns.deleteCampaignsCallCampaignscalllistuuidTagsTagid']
				.endpoint,
		deleteCampaignsCallCampaignscalllistuuidUsers:
			operations['campaigns.deleteCampaignsCallCampaignscalllistuuidUsers']
				.endpoint,
		getCampaignsCall: operations['campaigns.getCampaignsCall'].endpoint,
		getCampaignsCallCampaignscalllistuuid:
			operations['campaigns.getCampaignsCallCampaignscalllistuuid'].endpoint,
		getCampaignsCallCampaignscalllistuuidGroups:
			operations['campaigns.getCampaignsCallCampaignscalllistuuidGroups']
				.endpoint,
		getCampaignsCallCampaignscalllistuuidLogs:
			operations['campaigns.getCampaignsCallCampaignscalllistuuidLogs']
				.endpoint,
		getCampaignsCallCampaignscalllistuuidNumbers:
			operations['campaigns.getCampaignsCallCampaignscalllistuuidNumbers']
				.endpoint,
		getCampaignsCallCampaignscalllistuuidUsers:
			operations['campaigns.getCampaignsCallCampaignscalllistuuidUsers']
				.endpoint,
		getCampaignsCallUser: operations['campaigns.getCampaignsCallUser'].endpoint,
		patchCampaignsCallCampaignscalllistuuidMaxretryNewmaxretry:
			operations[
				'campaigns.patchCampaignsCallCampaignscalllistuuidMaxretryNewmaxretry'
			].endpoint,
		patchCampaignsCallCampaignscalllistuuidNameNewname:
			operations['campaigns.patchCampaignsCallCampaignscalllistuuidNameNewname']
				.endpoint,
		patchCampaignsCallCampaignscalllistuuidNumbers:
			operations['campaigns.patchCampaignsCallCampaignscalllistuuidNumbers']
				.endpoint,
		patchCampaignsCallCampaignscalllistuuidNumbersColumnsRename:
			operations[
				'campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsRename'
			].endpoint,
		patchCampaignsCallCampaignscalllistuuidNumbersColumnsSwitch:
			operations[
				'campaigns.patchCampaignsCallCampaignscalllistuuidNumbersColumnsSwitch'
			].endpoint,
		patchCampaignsCallCampaignscalllistuuidStart:
			operations['campaigns.patchCampaignsCallCampaignscalllistuuidStart']
				.endpoint,
		patchCampaignsCallCampaignscalllistuuidStartEdit:
			operations['campaigns.patchCampaignsCallCampaignscalllistuuidStartEdit']
				.endpoint,
		patchCampaignsCallCampaignscalllistuuidStop:
			operations['campaigns.patchCampaignsCallCampaignscalllistuuidStop']
				.endpoint,
		postCampaignsCallCampaignscalllistuuidGroups:
			operations['campaigns.postCampaignsCallCampaignscalllistuuidGroups']
				.endpoint,
		postCampaignsCallCampaignscalllistuuidNumbers:
			operations['campaigns.postCampaignsCallCampaignscalllistuuidNumbers']
				.endpoint,
		postCampaignsCallCampaignscalllistuuidNumbersColumns:
			operations[
				'campaigns.postCampaignsCallCampaignscalllistuuidNumbersColumns'
			].endpoint,
		postCampaignsCallCampaignscalllistuuidReset:
			operations['campaigns.postCampaignsCallCampaignscalllistuuidReset']
				.endpoint,
		postCampaignsCallCampaignscalllistuuidUsers:
			operations['campaigns.postCampaignsCallCampaignscalllistuuidUsers']
				.endpoint,
		putCampaignsCallCampaignscalllistuuidScript:
			operations['campaigns.putCampaignsCallCampaignscalllistuuidScript']
				.endpoint,
		putCampaignsCallCampaignscalllistuuidTags:
			operations['campaigns.putCampaignsCallCampaignscalllistuuidTags']
				.endpoint,
	},
	channels: {
		postChannelsChannelidEventsDtmf:
			operations['channels.postChannelsChannelidEventsDtmf'].endpoint,
		postChannelsChannelidEventsHangup:
			operations['channels.postChannelsChannelidEventsHangup'].endpoint,
		postChannelsChannelidEventsHoldToggle:
			operations['channels.postChannelsChannelidEventsHoldToggle'].endpoint,
		postChannelsChannelidEventsMuteToggle:
			operations['channels.postChannelsChannelidEventsMuteToggle'].endpoint,
		postChannelsChannelidEventsRecordToggle:
			operations['channels.postChannelsChannelidEventsRecordToggle'].endpoint,
		postChannelsChannelidEventsTransfer:
			operations['channels.postChannelsChannelidEventsTransfer'].endpoint,
	},
	conferences: {
		getConferences: operations['conferences.getConferences'].endpoint,
		getConferencesConferenceid:
			operations['conferences.getConferencesConferenceid'].endpoint,
		patchConferencesConferenceidPincodePincodeid:
			operations['conferences.patchConferencesConferenceidPincodePincodeid']
				.endpoint,
	},
	contacts: {
		deleteContactsContactid:
			operations['contacts.deleteContactsContactid'].endpoint,
		deleteContactsContactidNumbers:
			operations['contacts.deleteContactsContactidNumbers'].endpoint,
		deleteContactsContactidNumbersNumber:
			operations['contacts.deleteContactsContactidNumbersNumber'].endpoint,
		getContacts: operations['contacts.getContacts'].endpoint,
		getContactsContactid: operations['contacts.getContactsContactid'].endpoint,
		patchContactsContactidCompanyCompany:
			operations['contacts.patchContactsContactidCompanyCompany'].endpoint,
		patchContactsContactidFirstnameFirstname:
			operations['contacts.patchContactsContactidFirstnameFirstname'].endpoint,
		patchContactsContactidLastnameLastname:
			operations['contacts.patchContactsContactidLastnameLastname'].endpoint,
		patchContactsContactidSharedToggle:
			operations['contacts.patchContactsContactidSharedToggle'].endpoint,
		postContacts: operations['contacts.postContacts'].endpoint,
		postContactsContactidNumbers:
			operations['contacts.postContactsContactidNumbers'].endpoint,
		putContactsContactid: operations['contacts.putContactsContactid'].endpoint,
		putContactsContactidNumbersNumber:
			operations['contacts.putContactsContactidNumbersNumber'].endpoint,
	},
	conversations: {
		conversationDeleteArchive:
			operations['conversations.conversationDeleteArchive'].endpoint,
		conversationPostArchive:
			operations['conversations.conversationPostArchive'].endpoint,
		conversationSetPurpose:
			operations['conversations.conversationSetPurpose'].endpoint,
		getConversations: operations['conversations.getConversations'].endpoint,
		getConversationsConvid:
			operations['conversations.getConversationsConvid'].endpoint,
		getConversationsConvidMembers:
			operations['conversations.getConversationsConvidMembers'].endpoint,
		postConversationsConvidRenameNewname:
			operations['conversations.postConversationsConvidRenameNewname'].endpoint,
		postConversationsConvidUnarchive:
			operations['conversations.postConversationsConvidUnarchive'].endpoint,
	},
	empower: {
		deleteEmpowerCalls: operations['empower.deleteEmpowerCalls'].endpoint,
		deleteEmpowerFlagFlagidCallCalluuid:
			operations['empower.deleteEmpowerFlagFlagidCallCalluuid'].endpoint,
		getEmpowerCallCalluuid:
			operations['empower.getEmpowerCallCalluuid'].endpoint,
		getEmpowerCallCalluuidMoments:
			operations['empower.getEmpowerCallCalluuidMoments'].endpoint,
		getEmpowerCallCalluuidSummary:
			operations['empower.getEmpowerCallCalluuidSummary'].endpoint,
		getEmpowerCalls: operations['empower.getEmpowerCalls'].endpoint,
		getEmpowerFlags: operations['empower.getEmpowerFlags'].endpoint,
		getEmpowerPlatformPlatformnameChannelChannelid:
			operations['empower.getEmpowerPlatformPlatformnameChannelChannelid']
				.endpoint,
		getSummaryByDateOrUserID:
			operations['empower.getSummaryByDateOrUserID'].endpoint,
		postEmpowerAnalytics: operations['empower.postEmpowerAnalytics'].endpoint,
		postEmpowerChat: operations['empower.postEmpowerChat'].endpoint,
		postEmpowerFlagFlagidCallCalluuid:
			operations['empower.postEmpowerFlagFlagidCallCalluuid'].endpoint,
		postEmpowerLogsCalls: operations['empower.postEmpowerLogsCalls'].endpoint,
	},
	groups: {
		deleteGroupsGroupidUsers:
			operations['groups.deleteGroupsGroupidUsers'].endpoint,
		getGroups: operations['groups.getGroups'].endpoint,
		getGroupsGroupid: operations['groups.getGroupsGroupid'].endpoint,
		patchGroupsGroupidIsjumperToggle:
			operations['groups.patchGroupsGroupidIsjumperToggle'].endpoint,
		patchGroupsGroupidUsersUseridRingDurationRingduration:
			operations['groups.patchGroupsGroupidUsersUseridRingDurationRingduration']
				.endpoint,
		postGroupsGroupidUsers:
			operations['groups.postGroupsGroupidUsers'].endpoint,
	},
	ivrs: {
		getIvrs: operations['ivrs.getIvrs'].endpoint,
		getIvrsIvrid: operations['ivrs.getIvrsIvrid'].endpoint,
		getIvrsIvridScenarios: operations['ivrs.getIvrsIvridScenarios'].endpoint,
		getIvrsIvridScenariosScenarioid:
			operations['ivrs.getIvrsIvridScenariosScenarioid'].endpoint,
		getScenarios: operations['ivrs.getScenarios'].endpoint,
		getScenariosScenarioid: operations['ivrs.getScenariosScenarioid'].endpoint,
	},
	meets: {
		createMeet: operations['meets.createMeet'].endpoint,
		getMeetSession: operations['meets.getMeetSession'].endpoint,
		listMeetCalendar: operations['meets.listMeetCalendar'].endpoint,
		listMeetEvents: operations['meets.listMeetEvents'].endpoint,
		listMeetParticipants: operations['meets.listMeetParticipants'].endpoint,
		listMeetSessions: operations['meets.listMeetSessions'].endpoint,
		listMeetsToday: operations['meets.listMeetsToday'].endpoint,
	},
	messages: {
		conversationDeleteMessageArchive:
			operations['messages.conversationDeleteMessageArchive'].endpoint,
		conversationMessageUnarchive:
			operations['messages.conversationMessageUnarchive'].endpoint,
		conversationPostMessageArchive:
			operations['messages.conversationPostMessageArchive'].endpoint,
		getConversationsConvidMessages:
			operations['messages.getConversationsConvidMessages'].endpoint,
	},
	numbers: {
		getNumbers: operations['numbers.getNumbers'].endpoint,
		getNumbersNumber: operations['numbers.getNumbersNumber'].endpoint,
		patchNumbersNumber: operations['numbers.patchNumbersNumber'].endpoint,
	},
	presences: {
		getPresences: operations['presences.getPresences'].endpoint,
		getUsersUseridPresences:
			operations['presences.getUsersUseridPresences'].endpoint,
	},
	profiles: {
		getProfiles: operations['profiles.getProfiles'].endpoint,
		getProfilesProfileid: operations['profiles.getProfilesProfileid'].endpoint,
	},
	sms: {
		postPushSms: operations['sms.postPushSms'].endpoint,
		postPushSmsV1: operations['sms.postPushSmsV1'].endpoint,
		postSmsOptIn: operations['sms.postSmsOptIn'].endpoint,
		postSmsOptOut: operations['sms.postSmsOptOut'].endpoint,
	},
	snoozes: { getSnoozes: operations['snoozes.getSnoozes'].endpoint },
	tags: {
		getTags: operations['tags.getTags'].endpoint,
		getTagsTagid: operations['tags.getTagsTagid'].endpoint,
		postTags: operations['tags.postTags'].endpoint,
	},
	task: {
		postPublicTasksTeam: operations['task.postPublicTasksTeam'].endpoint,
		postPublicTasksTeamCreateBatch:
			operations['task.postPublicTasksTeamCreateBatch'].endpoint,
	},
	teams: {
		getTeamPlansData: operations['teams.getTeamPlansData'].endpoint,
		getTeams: operations['teams.getTeams'].endpoint,
	},
	transcriptions: {
		getTranscriptions: operations['transcriptions.getTranscriptions'].endpoint,
		getTranscriptionsCallid:
			operations['transcriptions.getTranscriptionsCallid'].endpoint,
	},
	users: {
		deleteUsersUserid: operations['users.deleteUsersUserid'].endpoint,
		getUsers: operations['users.getUsers'].endpoint,
		getUsersUserid: operations['users.getUsersUserid'].endpoint,
		getUsersUseridPlannings:
			operations['users.getUsersUseridPlannings'].endpoint,
		getUsersUseridSnoozeLog:
			operations['users.getUsersUseridSnoozeLog'].endpoint,
		inviteUser: operations['users.inviteUser'].endpoint,
		postUsersUseridProfilesProfileid:
			operations['users.postUsersUseridProfilesProfileid'].endpoint,
		putUsersUseridPlannings:
			operations['users.putUsersUseridPlannings'].endpoint,
		putUsersUseridPlanningsDay:
			operations['users.putUsersUseridPlanningsDay'].endpoint,
		putUsersUseridSnooze: operations['users.putUsersUseridSnooze'].endpoint,
	},
	whatsapp: {
		createWhatsappTemplate:
			operations['whatsapp.createWhatsappTemplate'].endpoint,
		deleteWhatsappTemplate:
			operations['whatsapp.deleteWhatsappTemplate'].endpoint,
		getWhatsappAccounts: operations['whatsapp.getWhatsappAccounts'].endpoint,
		getWhatsappConversations:
			operations['whatsapp.getWhatsappConversations'].endpoint,
		getWhatsappMessages: operations['whatsapp.getWhatsappMessages'].endpoint,
		getWhatsappTemplates: operations['whatsapp.getWhatsappTemplates'].endpoint,
		putWhatsappTemplate: operations['whatsapp.putWhatsappTemplate'].endpoint,
		sendWhatsappMessage: operations['whatsapp.sendWhatsappMessage'].endpoint,
		sendWhatsappTemplate: operations['whatsapp.sendWhatsappTemplate'].endpoint,
	},
	workflow: {
		createWorkflowCampaign:
			operations['workflow.createWorkflowCampaign'].endpoint,
		createWorkflowTemplate:
			operations['workflow.createWorkflowTemplate'].endpoint,
		deleteWorkflowCampaign:
			operations['workflow.deleteWorkflowCampaign'].endpoint,
		editWorkflowTemplateDraft:
			operations['workflow.editWorkflowTemplateDraft'].endpoint,
		getWorkflowCampaign: operations['workflow.getWorkflowCampaign'].endpoint,
		getWorkflowLead: operations['workflow.getWorkflowLead'].endpoint,
		getWorkflowTemplate: operations['workflow.getWorkflowTemplate'].endpoint,
		importWorkflowLeads: operations['workflow.importWorkflowLeads'].endpoint,
		listWorkflowCampaignSettingChanges:
			operations['workflow.listWorkflowCampaignSettingChanges'].endpoint,
		listWorkflowCampaigns:
			operations['workflow.listWorkflowCampaigns'].endpoint,
		listWorkflowLeads: operations['workflow.listWorkflowLeads'].endpoint,
		listWorkflowTemplates:
			operations['workflow.listWorkflowTemplates'].endpoint,
		patchWorkflowCampaign:
			operations['workflow.patchWorkflowCampaign'].endpoint,
		patchWorkflowTemplate:
			operations['workflow.patchWorkflowTemplate'].endpoint,
		publishWorkflowTemplate:
			operations['workflow.publishWorkflowTemplate'].endpoint,
		setWorkflowCampaignStatus:
			operations['workflow.setWorkflowCampaignStatus'].endpoint,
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
export const ringoverEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const ringoverEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const ringoverEndpointInputSchemas = project('input');
export const ringoverEndpointOutputSchemas = project('output');
