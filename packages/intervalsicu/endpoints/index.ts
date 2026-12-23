import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { IntervalsIcuContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	route: (args: z.output<I>) => Request,
	riskLevel: 'read' | 'write' | 'destructive' = 'read',
) {
	const endpoint: CorsairEndpoint<
		IntervalsIcuContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid IntervalsIcu input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'request'),
			);
		const changing = riskLevel !== 'read';
		const value = await request(
			ctx.key,
			route(parsed.data),
			changing,
			ctx.options?.authType,
		);
		const result = output.safeParse(value);
		if (!result.success)
			throw new Error(
				'Invalid IntervalsIcu response.' +
					(changing ? ' Check the outcome before retrying.' : ''),
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}

// Intervals.icu leaves custom fields and nested records open. Keep those fields on reads and edits.
const record = z.record(z.string(), z.unknown());
const text = z.string(),
	number = z.number(),
	bool = z.boolean();
const identifier = z.union([text.min(1), z.int()]);
const segment = identifier.refine(
	(v) => !['.', '..'].includes(String(v)) && !/[\\/\p{Cc}]/u.test(String(v)),
);
const numberValue = z.union([number, text]);
const part = (v: string | number) => encodeURIComponent(String(v));
const date = z.iso.date();
const workoutFormat = z.enum(['.zwo', '.mrc', '.erg', '.fit']);
const fileSuffix = z.enum(['', '.csv']).optional();
const filter = z.union([
	text,
	z.looseObject({
		field_id: text.optional(),
		operator: text.optional(),
		value: z.unknown().optional(),
	}),
]);
const csv = (value: readonly (number | string | boolean)[] | undefined) =>
	value?.join(',');
const asFilters = (value: readonly (string | object)[] | undefined) =>
	value?.map((f) => (typeof f === 'string' ? f : JSON.stringify(f)));

const inputMessage = z.looseObject({
	id: numberValue.nullish(),
	athlete_id: identifier.nullish(),
	name: text.nullish(),
	created: text.nullish(),
	type: text.nullish(),
	content: text.nullish(),
	activity_id: identifier.nullish(),
	start_index: number.nullish(),
	end_index: number.nullish(),
	answer: text.nullish(),
	activity: record.nullish(),
	attachment_url: text.nullish(),
	attachment_mime_type: text.nullish(),
	deleted: text.nullish(),
	deleted_by_id: identifier.nullish(),
	join_group_id: numberValue.nullish(),
	accept_coaching_group_id: numberValue.nullish(),
	seen: bool.nullish(),
});
const resultFolder = z
	.looseObject({
		athlete_id: identifier.nullish(),
		id: numberValue.nullish(),
		type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		children: z.array(record).nullish(),
		start_date_local: text.nullish(),
	})
	.transform(({ shareToken, ...rest }) => rest);
const resultChat = z
	.looseObject({
		id: numberValue.nullish(),
		type: text.nullish(),
		coaching_group: text.nullish(),
		updated: text.nullish(),
		name: text.nullish(),
		picture: text.nullish(),
		description: text.nullish(),
		athlete_id: identifier.nullish(),
		activity_id: identifier.nullish(),
	})
	.extend({ sharedFolders: resultFolder.array().nullish() });
const resultWorkout = z.looseObject({
	athlete_id: identifier.nullish(),
	id: numberValue.nullish(),
	icu_training_load: numberValue.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	moving_time: numberValue.nullish(),
	updated: text.nullish(),
	day: numberValue.nullish(),
	distance: numberValue.nullish(),
});
const inputWorkoutEx = z.looseObject({
	athlete_id: identifier.nullish(),
	id: numberValue.nullish(),
	icu_training_load: number.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	indoor: bool.nullish(),
	color: text.nullish(),
	moving_time: number.nullish(),
	updated: text.nullish(),
	joules: number.nullish(),
	joules_above_ftp: number.nullish(),
	workout_doc: z.unknown().nullish(),
	folder_id: numberValue.nullish(),
	day: number.nullish(),
	days: number.nullish(),
	plan_applied: text.nullish(),
	hide_from_athlete: bool.nullish(),
	target: text.nullish(),
	targets: z.array(text).nullish(),
	carbs_per_hour: number.nullish(),
	tags: z.array(text).nullish(),
	attachments: z.array(record).nullish(),
	time: text.nullish(),
	sub_type: text.nullish(),
	for_week: bool.nullish(),
	file_contents: text.nullish(),
	file_contents_base64: text.nullish(),
	filename: text.nullish(),
	distance: number.nullish(),
	icu_intensity: number.nullish(),
});
const resultWellness = z.looseObject({
	id: identifier.nullish(),
	ctl: numberValue.nullish(),
	atl: numberValue.nullish(),
	rampRate: numberValue.nullish(),
	ctlLoad: numberValue.nullish(),
	atlLoad: numberValue.nullish(),
	updated: text.nullish(),
	weight: numberValue.nullish(),
	restingHR: numberValue.nullish(),
});
const inputWellness = z.looseObject({
	id: identifier.nullish(),
	ctl: number.nullish(),
	atl: number.nullish(),
	rampRate: number.nullish(),
	ctlLoad: number.nullish(),
	atlLoad: number.nullish(),
	sportInfo: z.array(record).nullish(),
	updated: text.nullish(),
	weight: number.nullish(),
	restingHR: number.nullish(),
	hrv: number.nullish(),
	hrvSDNN: number.nullish(),
	menstrualPhase: text.nullish(),
	menstrualPhasePredicted: text.nullish(),
	kcalConsumed: number.nullish(),
	sleepSecs: number.nullish(),
	sleepScore: number.nullish(),
	sleepQuality: number.nullish(),
	avgSleepingHR: number.nullish(),
	soreness: number.nullish(),
	fatigue: number.nullish(),
	stress: number.nullish(),
	mood: number.nullish(),
	motivation: number.nullish(),
	injury: number.nullish(),
	spO2: number.nullish(),
	systolic: number.nullish(),
	diastolic: number.nullish(),
	hydration: number.nullish(),
	hydrationVolume: number.nullish(),
	readiness: number.nullish(),
	baevskySI: number.nullish(),
	bloodGlucose: number.nullish(),
	lactate: number.nullish(),
	bodyFat: number.nullish(),
	abdomen: number.nullish(),
	vo2max: number.nullish(),
	comments: text.nullish(),
	steps: number.nullish(),
	floorsClimbed: number.nullish(),
	respiration: number.nullish(),
	carbohydrates: number.nullish(),
	protein: number.nullish(),
	fatTotal: number.nullish(),
	locked: bool.nullish(),
	tempWeight: bool.nullish(),
	tempRestingHR: bool.nullish(),
});
const resultWeatherConfig = z.looseObject({
	forecasts: z.array(record).nullish(),
});
const inputWeatherConfig = z.looseObject({
	forecasts: z.array(record).nullish(),
});
const resultAthleteTrainingPlan = z
	.looseObject({
		athlete_id: identifier.nullish(),
		training_plan_id: numberValue.nullish(),
		training_plan_start_date: text.nullish(),
		timezone: text.nullish(),
		training_plan_last_applied: text.nullish(),
		training_plan: z.unknown().nullish(),
	})
	.extend({ training_plan: resultFolder.nullish() });
const inputAthleteTrainingPlanUpdate = z.looseObject({
	id: identifier.nullish(),
	training_plan_id: numberValue.nullish(),
	training_plan_start_date: text.nullish(),
	training_plan_alias: text.nullish(),
});
const resultAthleteRoute = z.looseObject({
	athlete_id: identifier.nullish(),
	route_id: numberValue.nullish(),
	name: text.nullish(),
	rename_activities: bool.nullish(),
	commute: bool.nullish(),
	tags: z.array(text).nullish(),
	description: text.nullish(),
});
const inputAthleteRoute = z.looseObject({
	athlete_id: identifier.nullish(),
	route_id: numberValue.nullish(),
	name: text.nullish(),
	rename_activities: bool.nullish(),
	commute: bool.nullish(),
	tags: z.array(text).nullish(),
	description: text.nullish(),
	replaced_by_route_id: numberValue.nullish(),
	latlngs: z.array(z.array(number)).nullish(),
});
const inputGearReminder = z.looseObject({
	id: numberValue.nullish(),
	gear_id: identifier.nullish(),
	name: text.nullish(),
	distance: number.nullish(),
	time: number.nullish(),
	activities: number.nullish(),
	days: number.nullish(),
	last_reset: text.nullish(),
	starting_distance: number.nullish(),
	starting_time: number.nullish(),
	starting_activities: number.nullish(),
	snoozed_until: text.nullish(),
	percent_used: number.nullish(),
	time_used: number.nullish(),
	activities_used: number.nullish(),
	days_used: number.nullish(),
	distance_used: number.nullish(),
});
const resultGear = z.looseObject({
	id: identifier.nullish(),
	athlete_id: identifier.nullish(),
	type: text.nullish(),
	name: text.nullish(),
	purchased: text.nullish(),
	notes: text.nullish(),
	distance: numberValue.nullish(),
	activities: numberValue.nullish(),
});
const inputGear = z.looseObject({
	id: identifier.nullish(),
	athlete_id: identifier.nullish(),
	type: text.nullish(),
	name: text.nullish(),
	purchased: text.nullish(),
	notes: text.nullish(),
	distance: number.nullish(),
	time: number.nullish(),
	activities: number.nullish(),
	use_elapsed_time: bool.nullish(),
	retired: text.nullish(),
	component_ids: z.array(text).nullish(),
	reminders: z.array(record).nullish(),
	activity_filters: z.array(record).nullish(),
	component: bool.nullish(),
});
const inputWorkout = z.looseObject({
	athlete_id: identifier.nullish(),
	id: numberValue.nullish(),
	icu_training_load: number.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	indoor: bool.nullish(),
	color: text.nullish(),
	moving_time: number.nullish(),
	updated: text.nullish(),
	joules: number.nullish(),
	joules_above_ftp: number.nullish(),
	workout_doc: z.unknown().nullish(),
	folder_id: numberValue.nullish(),
	day: number.nullish(),
	days: number.nullish(),
	plan_applied: text.nullish(),
	hide_from_athlete: bool.nullish(),
	target: text.nullish(),
	targets: z.array(text).nullish(),
	carbs_per_hour: number.nullish(),
	tags: z.array(text).nullish(),
	attachments: z.array(record).nullish(),
	time: text.nullish(),
	sub_type: text.nullish(),
	for_week: bool.nullish(),
	distance: number.nullish(),
	icu_intensity: number.nullish(),
});
const resultSharedWith = z.looseObject({
	id: identifier.nullish(),
	name: text.nullish(),
	profile_medium: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	country: text.nullish(),
});
const inputSharedWith = z.looseObject({
	id: identifier.nullish(),
	name: text.nullish(),
	profile_medium: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	country: text.nullish(),
	timezone: text.nullish(),
	sex: text.nullish(),
	bio: text.nullish(),
	website: text.nullish(),
	email: text.nullish(),
	canEdit: bool.nullish(),
});
const inputFolder = z
	.looseObject({
		athlete_id: identifier.nullish(),
		id: numberValue.nullish(),
		type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		children: z.array(record).nullish(),
		visibility: text.nullish(),
		start_date_local: text.nullish(),
		rollout_weeks: number.nullish(),
		auto_rollout_day: number.nullish(),
		read_only_workouts: bool.nullish(),
		starting_ctl: number.nullish(),
		starting_atl: number.nullish(),
		activity_types: z.array(text).nullish(),
		num_workouts: number.nullish(),
		duration_weeks: number.nullish(),
		hours_per_week_min: number.nullish(),
		hours_per_week_max: number.nullish(),
		workout_targets: z.array(text).nullish(),
		blurb: text.nullish(),
		canEdit: bool.nullish(),
		sharedWithCount: number.nullish(),
		owner: record.nullish(),
	})
	.refine((a) => !Object.hasOwn(a, 'shareToken'), { path: ['shareToken'] });
const resultEvent = z.looseObject({
	id: numberValue.nullish(),
	start_date_local: text.nullish(),
	icu_training_load: numberValue.nullish(),
	icu_atl: numberValue.nullish(),
	icu_ctl: numberValue.nullish(),
	type: text.nullish(),
	athlete_id: identifier.nullish(),
	category: text.nullish(),
	end_date_local: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	moving_time: numberValue.nullish(),
	updated: text.nullish(),
	distance: numberValue.nullish(),
	external_id: identifier.nullish(),
});
const inputEventEx = z.looseObject({
	id: numberValue.nullish(),
	start_date_local: text.nullish(),
	icu_training_load: number.nullish(),
	icu_atl: number.nullish(),
	icu_ctl: number.nullish(),
	type: text.nullish(),
	carbs_used: number.nullish(),
	ss_p_max: number.nullish(),
	ss_w_prime: number.nullish(),
	ss_cp: number.nullish(),
	calendar_id: numberValue.nullish(),
	uid: text.nullish(),
	athlete_id: identifier.nullish(),
	category: text.nullish(),
	end_date_local: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	indoor: bool.nullish(),
	color: text.nullish(),
	moving_time: number.nullish(),
	icu_ftp: number.nullish(),
	w_prime: number.nullish(),
	p_max: number.nullish(),
	atl_days: number.nullish(),
	ctl_days: number.nullish(),
	updated: text.nullish(),
	not_on_fitness_chart: bool.nullish(),
	show_as_note: bool.nullish(),
	show_on_ctl_line: bool.nullish(),
	for_week: bool.nullish(),
	target: text.nullish(),
	joules: number.nullish(),
	joules_above_ftp: number.nullish(),
	workout_doc: z.unknown().nullish(),
	push_errors: z.array(record).nullish(),
	athlete_cannot_edit: bool.nullish(),
	hide_from_athlete: bool.nullish(),
	structure_read_only: bool.nullish(),
	created_by_id: identifier.nullish(),
	shared_event_id: numberValue.nullish(),
	entered: bool.nullish(),
	carbs_per_hour: number.nullish(),
	sub_type: text.nullish(),
	distance: number.nullish(),
	tags: z.array(text).nullish(),
	attachments: z.array(record).nullish(),
	oauth_client_id: numberValue.nullish(),
	external_id: identifier.nullish(),
	load_target: number.nullish(),
	time_target: number.nullish(),
	distance_target: number.nullish(),
	training_availability: text.nullish(),
	max_training_time: number.nullish(),
	can_train_sports: z.array(text).nullish(),
	plan_athlete_id: identifier.nullish(),
	plan_folder_id: numberValue.nullish(),
	plan_workout_id: numberValue.nullish(),
	plan_applied: text.nullish(),
	workout: record.nullish(),
	file_contents: text.nullish(),
	file_contents_base64: text.nullish(),
	filename: text.nullish(),
	icu_intensity: number.nullish(),
	strain_score: number.nullish(),
});
const inputDoomedEvent = z.looseObject({
	id: numberValue.nullish(),
	external_id: identifier.nullish(),
});
const resultDeleteEventsResponse = z.looseObject({
	eventsDeleted: numberValue.nullish(),
});
const inputEvent = z.looseObject({
	id: numberValue.nullish(),
	start_date_local: text.nullish(),
	icu_training_load: number.nullish(),
	icu_atl: number.nullish(),
	icu_ctl: number.nullish(),
	type: text.nullish(),
	carbs_used: number.nullish(),
	ss_p_max: number.nullish(),
	ss_w_prime: number.nullish(),
	ss_cp: number.nullish(),
	calendar_id: numberValue.nullish(),
	uid: text.nullish(),
	athlete_id: identifier.nullish(),
	category: text.nullish(),
	end_date_local: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	indoor: bool.nullish(),
	color: text.nullish(),
	moving_time: number.nullish(),
	icu_ftp: number.nullish(),
	w_prime: number.nullish(),
	p_max: number.nullish(),
	atl_days: number.nullish(),
	ctl_days: number.nullish(),
	updated: text.nullish(),
	not_on_fitness_chart: bool.nullish(),
	show_as_note: bool.nullish(),
	show_on_ctl_line: bool.nullish(),
	for_week: bool.nullish(),
	target: text.nullish(),
	joules: number.nullish(),
	joules_above_ftp: number.nullish(),
	workout_doc: z.unknown().nullish(),
	push_errors: z.array(record).nullish(),
	athlete_cannot_edit: bool.nullish(),
	hide_from_athlete: bool.nullish(),
	structure_read_only: bool.nullish(),
	created_by_id: identifier.nullish(),
	shared_event_id: numberValue.nullish(),
	entered: bool.nullish(),
	carbs_per_hour: number.nullish(),
	sub_type: text.nullish(),
	distance: number.nullish(),
	tags: z.array(text).nullish(),
	attachments: z.array(record).nullish(),
	oauth_client_id: numberValue.nullish(),
	external_id: identifier.nullish(),
	load_target: number.nullish(),
	time_target: number.nullish(),
	distance_target: number.nullish(),
	training_availability: text.nullish(),
	max_training_time: number.nullish(),
	can_train_sports: z.array(text).nullish(),
	plan_athlete_id: identifier.nullish(),
	plan_folder_id: numberValue.nullish(),
	plan_workout_id: numberValue.nullish(),
	plan_applied: text.nullish(),
	icu_intensity: number.nullish(),
	strain_score: number.nullish(),
});
const resultCustomItem = z.looseObject({
	id: numberValue.nullish(),
	athlete_id: identifier.nullish(),
	type: text.nullish(),
	visibility: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	content: z.unknown().nullish(),
	index: numberValue.nullish(),
	updated: text.nullish(),
});
const inputCustomItem = z.looseObject({
	id: numberValue.nullish(),
	athlete_id: identifier.nullish(),
	type: text.nullish(),
	visibility: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	image: text.nullish(),
	content: z.unknown().nullish(),
	usage_count: number.nullish(),
	index: number.nullish(),
	hide_script: bool.nullish(),
	hidden_by_id: identifier.nullish(),
	updated: text.nullish(),
	from_athlete: record.nullish(),
	from_id: numberValue.nullish(),
});
const resultWithSportSettings = z
	.looseObject({
		id: identifier.nullish(),
		name: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		profile_medium: text.nullish(),
		measurement_preference: text.nullish(),
		weight: numberValue.nullish(),
		status: text.nullish(),
	})
	.transform(({ icu_api_key, icu_friend_invite_token, ...rest }) => rest);
const inputAthleteUpdateDTO = z
	.looseObject({
		id: identifier.nullish(),
		name: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		profile_medium: text.nullish(),
		measurement_preference: text.nullish(),
		weight_pref_lb: bool.nullish(),
		fahrenheit: bool.nullish(),
		wind_speed: text.nullish(),
		rain: text.nullish(),
		weight: number.nullish(),
		email: text.nullish(),
		sex: text.nullish(),
		city: text.nullish(),
		state: text.nullish(),
		country: text.nullish(),
		countries: z.array(text).nullish(),
		languages: z.array(text).nullish(),
		bikes: z.array(record).nullish(),
		shoes: z.array(record).nullish(),
		timezone: text.nullish(),
		locale: text.nullish(),
		date_format: text.nullish(),
		time_format: text.nullish(),
		visibility: text.nullish(),
		icu_last_seen: text.nullish(),
		status: text.nullish(),
		status_updated: text.nullish(),
		icu_resting_hr: number.nullish(),
		icu_weight: number.nullish(),
		icu_weight_sync: text.nullish(),
		icu_activated: text.nullish(),
		icu_queue_pos: number.nullish(),
		icu_admin: bool.nullish(),
		icu_permission: text.nullish(),
		icu_effort_secs: z.array(number).nullish(),
		icu_coach: bool.nullish(),
		bio: text.nullish(),
		website: text.nullish(),
		icu_date_of_birth: text.nullish(),
		icu_type_settings: z.array(record).nullish(),
		icu_form_as_percent: bool.nullish(),
		icu_mmp_days: number.nullish(),
		icu_wellness_prompt: bool.nullish(),
		wellness_last_prompt_date: text.nullish(),
		icu_wellness_keys: z.array(text).nullish(),
		private_wellness_keys: z.array(text).nullish(),
		icu_track_menstrual_cycle: bool.nullish(),
		icu_menstrual_cycle_perm: text.nullish(),
		activity_rpe_prompt: bool.nullish(),
		coach_ticks: z.array(record).nullish(),
		icu_garmin_health: bool.nullish(),
		icu_garmin_training: bool.nullish(),
		icu_garmin_sync_activities: bool.nullish(),
		garmin_sync_activity_types: z.array(text).nullish(),
		garmin_sync_after: text.nullish(),
		icu_garmin_download_wellness: bool.nullish(),
		icu_garmin_upload_workouts: bool.nullish(),
		icu_garmin_outdoor_power_range: number.nullish(),
		icu_garmin_hr_range: number.nullish(),
		garmin_pace_range: number.nullish(),
		garmin_power_target: text.nullish(),
		icu_garmin_last_upload: text.nullish(),
		icu_garmin_upload_filters: z.array(record).nullish(),
		icu_garmin_wellness_keys: z.array(text).nullish(),
		open_step_duration: number.nullish(),
		polar_scope: text.nullish(),
		polar_sync_activities: bool.nullish(),
		polar_sync_activity_types: z.array(text).nullish(),
		polar_download_wellness: bool.nullish(),
		polar_wellness_keys: z.array(text).nullish(),
		suunto_scope: text.nullish(),
		suunto_user_id: identifier.nullish(),
		suunto_sync_activities: bool.nullish(),
		suunto_sync_activity_types: z.array(text).nullish(),
		suunto_upload_workouts: bool.nullish(),
		suunto_outdoor_power_range: number.nullish(),
		suunto_hr_range: number.nullish(),
		suunto_pace_range: number.nullish(),
		suunto_last_upload: text.nullish(),
		suunto_upload_filters: z.array(record).nullish(),
		suunto_download_wellness: bool.nullish(),
		coros_user_id: identifier.nullish(),
		coros_sync_activities: bool.nullish(),
		coros_upload_workouts: bool.nullish(),
		coros_download_wellness: bool.nullish(),
		coros_last_upload: text.nullish(),
		concept2_user_id: identifier.nullish(),
		concept2_sync_activities: bool.nullish(),
		hevy_user_id: identifier.nullish(),
		zepp_user_id: identifier.nullish(),
		zepp_sync_activities: bool.nullish(),
		zepp_upload_workouts: bool.nullish(),
		zepp_download_wellness: bool.nullish(),
		huawei_user_id: identifier.nullish(),
		huawei_sync_activities: bool.nullish(),
		huawei_upload_workouts: bool.nullish(),
		huawei_download_wellness: bool.nullish(),
		wahoo_user_id: identifier.nullish(),
		wahoo_sync_activities: bool.nullish(),
		wahoo_upload_workouts: bool.nullish(),
		zwift_user_id: identifier.nullish(),
		zwift_sync_activities: bool.nullish(),
		zwift_upload_workouts: bool.nullish(),
		dropbox_scope: text.nullish(),
		oura_scope: text.nullish(),
		oura_wellness_keys: z.array(text).nullish(),
		whoop_scope: text.nullish(),
		whoop_wellness_keys: z.array(text).nullish(),
		google_scope: text.nullish(),
		google_wellness_keys: z.array(text).nullish(),
		icu_email_verified: bool.nullish(),
		icu_email_disabled: text.nullish(),
		email_notifications: z.array(text).nullish(),
		push_notifications: z.array(text).nullish(),
		notification_athlete_tags_enabled: z.array(text).nullish(),
		follower_api_access: text.nullish(),
		has_push_subscriptions: bool.nullish(),
		include_descr_in_plan_for_week: bool.nullish(),
		icu_send_achievements: bool.nullish(),
		icu_send_newsletter: bool.nullish(),
		icu_send_private_chat: bool.nullish(),
		icu_send_private_msg: bool.nullish(),
		icu_send_follow_req: bool.nullish(),
		icu_send_group_chat: bool.nullish(),
		icu_send_group_msg: bool.nullish(),
		icu_send_activity_chat: bool.nullish(),
		icu_send_followed_activity_chat: bool.nullish(),
		icu_send_coached_activity_chat: bool.nullish(),
		icu_send_activity_msg: bool.nullish(),
		icu_send_coach_me_req: bool.nullish(),
		icu_send_gear_alerts: bool.nullish(),
		icu_send_plan_for_week: bool.nullish(),
		icu_send_followed_new_activity: bool.nullish(),
		icu_send_coached_new_activity: bool.nullish(),
		icu_send_coach_tick: bool.nullish(),
		strava_allowed: bool.nullish(),
		strava_id: numberValue.nullish(),
		scope: text.nullish(),
		strava_sync_activities: bool.nullish(),
		strava_sync_activity_types: z.array(text).nullish(),
		strava_sync_other_activities: bool.nullish(),
		ignore_strava_gear: bool.nullish(),
		update_strava_name: bool.nullish(),
		add_weather_to_strava_descr: bool.nullish(),
		height: number.nullish(),
		height_units: text.nullish(),
		plan: text.nullish(),
		plan_expires: text.nullish(),
		trial_end_date: text.nullish(),
		sponsored_by_chat_id: numberValue.nullish(),
		has_password: bool.nullish(),
		beta_user: bool.nullish(),
		currency: text.nullish(),
		training_plan_id: numberValue.nullish(),
		training_plan_start_date: text.nullish(),
		training_availability: z.array(record).nullish(),
		recalcHrZones: bool.nullish(),
		applyToAll: bool.nullish(),
		localDate: text.nullish(),
		icu_tags: z.array(text).nullish(),
		icu_notes: text.nullish(),
		strava_authorized: bool.nullish(),
	})
	.refine((a) => !Object.hasOwn(a, 'password'), { path: ['password'] })
	.refine((a) => !Object.hasOwn(a, 'icu_friend_invite_token'), {
		path: ['icu_friend_invite_token'],
	})
	.refine((a) => !Object.hasOwn(a, 'icu_api_key'), { path: ['icu_api_key'] });
const resultAthlete = z
	.looseObject({
		id: identifier.nullish(),
		name: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		profile_medium: text.nullish(),
		measurement_preference: text.nullish(),
		weight: numberValue.nullish(),
		status: text.nullish(),
	})
	.transform(({ icu_api_key, icu_friend_invite_token, ...rest }) => rest);
const resultSportSettings = z.looseObject({
	id: numberValue.nullish(),
	athlete_id: identifier.nullish(),
	types: z.array(text).nullish(),
	warmup_time: numberValue.nullish(),
	cooldown_time: numberValue.nullish(),
	ftp: numberValue.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
});
const inputSportSettings = z.looseObject({
	id: numberValue.nullish(),
	athlete_id: identifier.nullish(),
	types: z.array(text).nullish(),
	warmup_time: number.nullish(),
	cooldown_time: number.nullish(),
	ftp: number.nullish(),
	indoor_ftp: number.nullish(),
	w_prime: number.nullish(),
	p_max: number.nullish(),
	power_zones: z.array(number).nullish(),
	sweet_spot_min: number.nullish(),
	sweet_spot_max: number.nullish(),
	power_spike_threshold: number.nullish(),
	power_zone_names: z.array(text).nullish(),
	ftp_est_min_secs: number.nullish(),
	use_laps_for_power_intervals: bool.nullish(),
	keep_all_laps_for_power_intervals: bool.nullish(),
	power_intervals_start_locked: bool.nullish(),
	after_kj0: number.nullish(),
	after_kj1: number.nullish(),
	power_field: text.nullish(),
	p30s_exponent: number.nullish(),
	lthr: number.nullish(),
	max_hr: number.nullish(),
	hr_zones: z.array(number).nullish(),
	hr_zone_names: z.array(text).nullish(),
	hr_load_type: text.nullish(),
	hrrc_min_percent: number.nullish(),
	threshold_pace: number.nullish(),
	pace_units: text.nullish(),
	pace_zones: z.array(number).nullish(),
	pace_zone_names: z.array(text).nullish(),
	pace_load_type: text.nullish(),
	gap_model: text.nullish(),
	elevation_correction: text.nullish(),
	use_gap_zone_times: bool.nullish(),
	best_effort_distances: z.array(number).nullish(),
	pace_curve_start: number.nullish(),
	sft_type: text.nullish(),
	sft_duration: number.nullish(),
	sft_max_start_secs: number.nullish(),
	sft_threshold_pace: number.nullish(),
	sft_ftp: number.nullish(),
	sft_target_percent: number.nullish(),
	sft_tolerance_percent: number.nullish(),
	sft_max_cv_percent: number.nullish(),
	sft_prompt_tte: bool.nullish(),
	cho_used_calc: text.nullish(),
	load_order: text.nullish(),
	tiz_order: text.nullish(),
	workout_order: text.nullish(),
	interval_display: text.nullish(),
	default_gear_id: identifier.nullish(),
	default_indoor_gear_id: identifier.nullish(),
	extract_workouts: bool.nullish(),
	show_pauses: number.nullish(),
	ignore_velocity: bool.nullish(),
	default_workout_time: text.nullish(),
	update_activity_name_from_workout: bool.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	mmp_model: record.nullish(),
	display: record.nullish(),
	activity_field_ids: z.array(number).nullish(),
	activity_charts: record.nullish(),
	custom_field_ids: z.array(number).nullish(),
	custom_field_values: z.unknown().nullish(),
	custom_zones_ids: z.array(number).nullish(),
	calendar_tile_activity_panel_id: numberValue.nullish(),
	other: bool.nullish(),
	iseFTPSupported: bool.nullish(),
	use_distance_for_intervals: bool.nullish(),
});
const resultUpdateStreamsResult = z.looseObject({
	updated: z.array(text).nullish(),
	deleted: z.array(text).nullish(),
});
const inputActivityStream = z.looseObject({
	type: text.nullish(),
	name: text.nullish(),
	data: z.unknown().nullish(),
	data2: z.unknown().nullish(),
	valueTypeIsArray: bool.nullish(),
	anomalies: z.array(record).nullish(),
	custom: bool.nullish(),
	allNull: bool.nullish(),
});
const resultIntervalsDTO = z.looseObject({
	id: identifier.nullish(),
	analyzed: text.nullish(),
	icu_intervals: z.array(record).nullish(),
	icu_groups: z.array(record).nullish(),
});
const inputInterval = z.looseObject({
	start_index: number.nullish(),
	distance: number.nullish(),
	moving_time: number.nullish(),
	elapsed_time: number.nullish(),
	average_watts: number.nullish(),
	average_watts_alt: number.nullish(),
	average_watts_alt_acc: number.nullish(),
	min_watts: number.nullish(),
	max_watts: number.nullish(),
	average_watts_kg: number.nullish(),
	max_watts_kg: number.nullish(),
	intensity: number.nullish(),
	w5s_variability: number.nullish(),
	weighted_average_watts: number.nullish(),
	training_load: number.nullish(),
	joules: number.nullish(),
	joules_above_ftp: number.nullish(),
	decoupling: number.nullish(),
	avg_lr_balance: number.nullish(),
	average_dfa_a1: number.nullish(),
	average_epoc: number.nullish(),
	wbal_start: number.nullish(),
	wbal_end: number.nullish(),
	average_respiration: number.nullish(),
	average_tidal_volume: number.nullish(),
	average_tidal_volume_min: number.nullish(),
	zone: number.nullish(),
	zone_min_watts: number.nullish(),
	zone_max_watts: number.nullish(),
	average_speed: number.nullish(),
	min_speed: number.nullish(),
	max_speed: number.nullish(),
	gap: number.nullish(),
	average_heartrate: number.nullish(),
	min_heartrate: number.nullish(),
	max_heartrate: number.nullish(),
	average_cadence: number.nullish(),
	min_cadence: number.nullish(),
	max_cadence: number.nullish(),
	average_torque: number.nullish(),
	min_torque: number.nullish(),
	max_torque: number.nullish(),
	total_elevation_gain: number.nullish(),
	min_altitude: number.nullish(),
	max_altitude: number.nullish(),
	average_gradient: number.nullish(),
	average_smo2: number.nullish(),
	average_thb: number.nullish(),
	average_smo2_2: number.nullish(),
	average_thb_2: number.nullish(),
	average_lactate: number.nullish(),
	min_lactate: number.nullish(),
	max_lactate: number.nullish(),
	average_stance_time: number.nullish(),
	average_vertical_oscillation: number.nullish(),
	average_vertical_ratio: number.nullish(),
	average_step_length: number.nullish(),
	average_stance_time_percent: number.nullish(),
	average_stance_time_balance: number.nullish(),
	average_vertical_speed: number.nullish(),
	average_leg_spring_stiffness: number.nullish(),
	average_impact_loading_rate: number.nullish(),
	average_temp: number.nullish(),
	average_weather_temp: number.nullish(),
	average_feels_like: number.nullish(),
	average_wind_speed: number.nullish(),
	average_wind_gust: number.nullish(),
	prevailing_wind_deg: number.nullish(),
	average_yaw: number.nullish(),
	headwind_percent: number.nullish(),
	tailwind_percent: number.nullish(),
	strain_score: number.nullish(),
	ss_p_max: number.nullish(),
	ss_w_prime: number.nullish(),
	ss_cp: number.nullish(),
	id: numberValue.nullish(),
	type: text.nullish(),
	end_index: number.nullish(),
	group_id: identifier.nullish(),
	segment_effort_ids: z.array(number).nullish(),
	start_time: number.nullish(),
	end_time: number.nullish(),
	label: text.nullish(),
	average_stride: number.nullish(),
});
const resultActivity = z.looseObject({
	id: identifier.nullish(),
	start_date_local: text.nullish(),
	type: text.nullish(),
	icu_ignore_time: bool.nullish(),
	icu_pm_cp: numberValue.nullish(),
	icu_pm_w_prime: numberValue.nullish(),
	icu_training_load: numberValue.nullish(),
	paired_event_id: numberValue.nullish(),
	elapsed_time: numberValue.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	distance: numberValue.nullish(),
	moving_time: numberValue.nullish(),
	external_id: identifier.nullish(),
	created: text.nullish(),
});
const inputActivity = z.looseObject({
	id: identifier.nullish(),
	start_date_local: text.nullish(),
	type: text.nullish(),
	icu_ignore_time: bool.nullish(),
	icu_pm_cp: number.nullish(),
	icu_pm_w_prime: number.nullish(),
	icu_pm_p_max: number.nullish(),
	icu_pm_ftp: number.nullish(),
	icu_pm_ftp_secs: number.nullish(),
	icu_pm_ftp_watts: number.nullish(),
	icu_ignore_power: bool.nullish(),
	icu_rolling_cp: number.nullish(),
	icu_rolling_w_prime: number.nullish(),
	icu_rolling_p_max: number.nullish(),
	icu_rolling_ftp: number.nullish(),
	icu_rolling_ftp_delta: number.nullish(),
	icu_training_load: number.nullish(),
	icu_atl: number.nullish(),
	icu_ctl: number.nullish(),
	ss_p_max: number.nullish(),
	ss_w_prime: number.nullish(),
	ss_cp: number.nullish(),
	paired_event_id: numberValue.nullish(),
	icu_ftp: number.nullish(),
	icu_joules: number.nullish(),
	icu_recording_time: number.nullish(),
	elapsed_time: number.nullish(),
	icu_weighted_avg_watts: number.nullish(),
	carbs_used: number.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	start_date: text.nullish(),
	distance: number.nullish(),
	icu_distance: number.nullish(),
	moving_time: number.nullish(),
	coasting_time: number.nullish(),
	total_elevation_gain: number.nullish(),
	total_elevation_loss: number.nullish(),
	timezone: text.nullish(),
	trainer: bool.nullish(),
	sub_type: text.nullish(),
	commute: bool.nullish(),
	race: bool.nullish(),
	max_speed: number.nullish(),
	average_speed: number.nullish(),
	device_watts: bool.nullish(),
	has_heartrate: bool.nullish(),
	max_heartrate: number.nullish(),
	average_heartrate: number.nullish(),
	average_cadence: number.nullish(),
	calories: number.nullish(),
	average_temp: number.nullish(),
	min_temp: number.nullish(),
	max_temp: number.nullish(),
	avg_lr_balance: number.nullish(),
	average_stance_time: number.nullish(),
	average_vertical_oscillation: number.nullish(),
	average_vertical_ratio: number.nullish(),
	average_step_length: number.nullish(),
	average_stance_time_percent: number.nullish(),
	average_stance_time_balance: number.nullish(),
	average_vertical_speed: number.nullish(),
	average_leg_spring_stiffness: number.nullish(),
	average_impact_loading_rate: number.nullish(),
	gap: number.nullish(),
	gap_model: text.nullish(),
	use_elevation_correction: bool.nullish(),
	gear: record.nullish(),
	perceived_exertion: number.nullish(),
	device_name: text.nullish(),
	power_meter: text.nullish(),
	power_meter_serial: text.nullish(),
	power_meter_battery: text.nullish(),
	crank_length: number.nullish(),
	external_id: identifier.nullish(),
	file_sport_index: number.nullish(),
	file_type: text.nullish(),
	icu_athlete_id: identifier.nullish(),
	created: text.nullish(),
	icu_sync_date: text.nullish(),
	analyzed: text.nullish(),
	icu_w_prime: number.nullish(),
	p_max: number.nullish(),
	threshold_pace: number.nullish(),
	icu_hr_zones: z.array(number).nullish(),
	pace_zones: z.array(number).nullish(),
	lthr: number.nullish(),
	icu_resting_hr: number.nullish(),
	icu_weight: number.nullish(),
	icu_power_zones: z.array(number).nullish(),
	icu_sweet_spot_min: number.nullish(),
	icu_sweet_spot_max: number.nullish(),
	icu_power_spike_threshold: number.nullish(),
	trimp: number.nullish(),
	icu_warmup_time: number.nullish(),
	icu_cooldown_time: number.nullish(),
	icu_chat_id: numberValue.nullish(),
	icu_ignore_hr: bool.nullish(),
	ignore_velocity: bool.nullish(),
	ignore_pace: bool.nullish(),
	ignore_parts: z.array(record).nullish(),
	icu_training_load_data: number.nullish(),
	interval_summary: z.array(text).nullish(),
	skyline_chart_bytes: z.array(text).nullish(),
	stream_types: z.array(text).nullish(),
	has_weather: bool.nullish(),
	has_segments: bool.nullish(),
	power_field_names: z.array(text).nullish(),
	power_field: text.nullish(),
	icu_zone_times: z.array(record).nullish(),
	icu_hr_zone_times: z.array(number).nullish(),
	pace_zone_times: z.array(number).nullish(),
	gap_zone_times: z.array(number).nullish(),
	use_gap_zone_times: bool.nullish(),
	custom_zones: z.array(record).nullish(),
	strength: record.nullish(),
	tiz_order: text.nullish(),
	polarization_index: number.nullish(),
	icu_achievements: z.array(record).nullish(),
	icu_intervals_edited: bool.nullish(),
	lock_intervals: bool.nullish(),
	icu_lap_count: number.nullish(),
	icu_joules_above_ftp: number.nullish(),
	icu_max_wbal_depletion: number.nullish(),
	icu_hrr: record.nullish(),
	icu_sync_error: text.nullish(),
	icu_color: text.nullish(),
	icu_power_hr_z2: number.nullish(),
	icu_power_hr_z2_mins: number.nullish(),
	icu_cadence_z2: number.nullish(),
	icu_rpe: number.nullish(),
	feel: number.nullish(),
	kg_lifted: number.nullish(),
	decoupling: number.nullish(),
	icu_median_time_delta: number.nullish(),
	p30s_exponent: number.nullish(),
	workout_shift_secs: number.nullish(),
	strava_id: identifier.nullish(),
	lengths: number.nullish(),
	pool_length: number.nullish(),
	compliance: number.nullish(),
	coach_tick: number.nullish(),
	source: text.nullish(),
	oauth_client_id: numberValue.nullish(),
	oauth_client_name: text.nullish(),
	average_altitude: number.nullish(),
	min_altitude: number.nullish(),
	max_altitude: number.nullish(),
	power_load: number.nullish(),
	hr_load: number.nullish(),
	pace_load: number.nullish(),
	hr_load_type: text.nullish(),
	pace_load_type: text.nullish(),
	tags: z.array(text).nullish(),
	attachments: z.array(record).nullish(),
	recording_stops: z.array(number).nullish(),
	average_weather_temp: number.nullish(),
	min_weather_temp: number.nullish(),
	max_weather_temp: number.nullish(),
	average_feels_like: number.nullish(),
	min_feels_like: number.nullish(),
	max_feels_like: number.nullish(),
	average_wind_speed: number.nullish(),
	average_wind_gust: number.nullish(),
	prevailing_wind_deg: number.nullish(),
	headwind_percent: number.nullish(),
	tailwind_percent: number.nullish(),
	average_clouds: number.nullish(),
	max_rain: number.nullish(),
	max_snow: number.nullish(),
	carbs_ingested: number.nullish(),
	route_id: numberValue.nullish(),
	analysis_issues: z.array(record).nullish(),
	submax_fatigue_test: record.nullish(),
	icu_intensity: number.nullish(),
	pace: number.nullish(),
	icu_efficiency_factor: number.nullish(),
	athlete_max_hr: number.nullish(),
	strengthOnly: bool.nullish(),
	group: text.nullish(),
	icu_power_hr: number.nullish(),
	session_rpe: number.nullish(),
	average_stride: number.nullish(),
	icu_average_watts: number.nullish(),
	icu_variability_index: number.nullish(),
	strain_score: number.nullish(),
});
const resultActivityId = z.looseObject({
	icu_athlete_id: identifier.nullish(),
	id: identifier.nullish(),
});
const inputNewMessage = z.looseObject({
	id: numberValue.nullish(),
	athlete_id: identifier.nullish(),
	name: text.nullish(),
	created: text.nullish(),
	type: text.nullish(),
	content: text.nullish(),
	activity_id: identifier.nullish(),
	start_index: number.nullish(),
	end_index: number.nullish(),
	answer: text.nullish(),
	activity: record.nullish(),
	attachment_url: text.nullish(),
	attachment_mime_type: text.nullish(),
	deleted: text.nullish(),
	deleted_by_id: identifier.nullish(),
	join_group_id: numberValue.nullish(),
	accept_coaching_group_id: numberValue.nullish(),
	seen: bool.nullish(),
	chat_id: numberValue.nullish(),
	to_athlete_id: identifier.nullish(),
	to_activity_id: identifier.nullish(),
	askACoach: bool.nullish(),
	attachment_id: identifier.nullish(),
});
const resultSendResponse = z
	.looseObject({
		id: numberValue.nullish(),
		message: z.unknown().nullish(),
		new_chat: z.unknown().nullish(),
	})
	.extend({ new_chat: resultChat.nullish() });
const inputCreateFolderDTO = z
	.looseObject({
		athlete_id: identifier.nullish(),
		id: numberValue.nullish(),
		type: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		children: z.array(record).nullish(),
		visibility: text.nullish(),
		start_date_local: text.nullish(),
		rollout_weeks: number.nullish(),
		auto_rollout_day: number.nullish(),
		read_only_workouts: bool.nullish(),
		starting_ctl: number.nullish(),
		starting_atl: number.nullish(),
		activity_types: z.array(text).nullish(),
		num_workouts: number.nullish(),
		duration_weeks: number.nullish(),
		hours_per_week_min: number.nullish(),
		hours_per_week_max: number.nullish(),
		workout_targets: z.array(text).nullish(),
		blurb: text.nullish(),
		canEdit: bool.nullish(),
		sharedWithCount: number.nullish(),
		owner: record.nullish(),
		copy_folder_id: numberValue.nullish(),
	})
	.refine((a) => !Object.hasOwn(a, 'shareToken'), { path: ['shareToken'] });
const inputApplyPlanDTO = z.looseObject({
	start_date_local: text.nullish(),
	folder_id: numberValue.nullish(),
	extra_workouts: z.array(record).nullish(),
});
const inputDuplicateWorkoutsDTO = z.looseObject({
	numCopies: number.nullish(),
	weeksBetween: number.nullish(),
	workoutIds: z.array(number).nullish(),
});
const inputDuplicateEventsDTO = z.looseObject({
	numCopies: number.nullish(),
	weeksBetween: number.nullish(),
	eventIds: z.array(number).nullish(),
});
const resultNewCustomItem = z.looseObject({
	id: numberValue.nullish(),
	athlete_id: identifier.nullish(),
	type: text.nullish(),
	visibility: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	content: z.unknown().nullish(),
	index: numberValue.nullish(),
	updated: text.nullish(),
});
const resultUploadResponse = z.looseObject({
	icu_athlete_id: identifier.nullish(),
	id: identifier.nullish(),
	activities: z.array(record).nullish(),
});
const resultMessage = z.looseObject({
	id: numberValue.nullish(),
	athlete_id: identifier.nullish(),
	name: text.nullish(),
	created: text.nullish(),
	type: text.nullish(),
	content: text.nullish(),
	activity_id: identifier.nullish(),
	start_index: numberValue.nullish(),
	end_index: numberValue.nullish(),
});
const inputNewActivityMsg = z.looseObject({ content: text.nullish() });
const resultNewMsg = z
	.looseObject({ id: numberValue.nullish(), new_chat: z.unknown().nullish() })
	.extend({ new_chat: resultChat.nullish() });
const resultReplaceFileResponse = z.looseObject({
	activity: z.unknown().nullish(),
});
const resultWithCourses = z.looseObject({
	id: numberValue.nullish(),
	external_id: identifier.nullish(),
	slug: text.nullish(),
	athlete_id: identifier.nullish(),
	category: text.nullish(),
	types: z.array(text).nullish(),
	name: text.nullish(),
	start_date_local: text.nullish(),
	updated: text.nullish(),
	description: text.nullish(),
});
const resultPaceDistancesDTO = z.looseObject({
	distances: z.array(numberValue).nullish(),
	defaults: z.array(numberValue).nullish(),
});
const resultAthleteWithTags = z
	.looseObject({
		id: identifier.nullish(),
		name: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		profile_medium: text.nullish(),
		measurement_preference: text.nullish(),
		weight: numberValue.nullish(),
		status: text.nullish(),
	})
	.transform(({ icu_api_key, icu_friend_invite_token, ...rest }) => rest);
const resultWeatherDTO = z.looseObject({
	forecasts: z.array(record).nullish(),
});
const resultTotals = z.looseObject({
	unknownActivityFields: z.array(text).nullish(),
	unknownWellnessFields: z.array(text).nullish(),
	oldest: text.nullish(),
	newest: text.nullish(),
	groupBy: text.nullish(),
	rows: z.array(record).nullish(),
});
const resultRouteSimilarity = z.looseObject({
	route: z.unknown().nullish(),
	route_distance: numberValue.nullish(),
	route_activity_count: numberValue.nullish(),
	other: z.unknown().nullish(),
	other_distance: numberValue.nullish(),
	other_activity_count: numberValue.nullish(),
});
const resultWithCount = z.looseObject({
	athlete_id: identifier.nullish(),
	route_id: numberValue.nullish(),
	name: text.nullish(),
	rename_activities: bool.nullish(),
	commute: bool.nullish(),
	tags: z.array(text).nullish(),
	description: text.nullish(),
	distance: numberValue.nullish(),
});
const resultAthleteProfile = z
	.looseObject({
		athlete: z.unknown().nullish(),
		sharedFolders: z.array(record).nullish(),
		customItems: z.array(record).nullish(),
	})
	.extend({ sharedFolders: resultFolder.array().nullish() });
const resultPowerHRCurve = z.looseObject({
	athleteId: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	minWatts: numberValue.nullish(),
	maxWatts: numberValue.nullish(),
	bucketSize: numberValue.nullish(),
});
const resultDataCurveSetPowerCurve = z.looseObject({
	list: z.array(record).nullish(),
	activities: z.unknown().nullish(),
});
const resultDataCurveSetPaceCurve = z.looseObject({
	list: z.array(record).nullish(),
	activities: z.unknown().nullish(),
});
const resultPowerModel = z.looseObject({
	type: text.nullish(),
	criticalPower: numberValue.nullish(),
	wPrime: numberValue.nullish(),
	pMax: numberValue.nullish(),
	inputPointIndexes: z.array(numberValue).nullish(),
	ftp: numberValue.nullish(),
});
const resultDataCurveSetHRCurve = z.looseObject({
	list: z.array(record).nullish(),
	activities: z.unknown().nullish(),
});
const resultGearStats = z.looseObject({
	distance: numberValue.nullish(),
	elapsed_time: numberValue.nullish(),
	moving_time: numberValue.nullish(),
	activities: numberValue.nullish(),
});
const resultAthleteConnections = z.looseObject({
	id: identifier.nullish(),
	garmin_health_connected: bool.nullish(),
	garmin_training_connected: bool.nullish(),
	polar_connected: bool.nullish(),
	suunto_connected: bool.nullish(),
	coros_connected: bool.nullish(),
});
const resultSummaryWithCats = z.looseObject({
	count: numberValue.nullish(),
	time: numberValue.nullish(),
	moving_time: numberValue.nullish(),
	elapsed_time: numberValue.nullish(),
	calories: numberValue.nullish(),
	total_elevation_gain: numberValue.nullish(),
	distance: numberValue.nullish(),
	date: text.nullish(),
	athlete_id: identifier.nullish(),
	external_id: identifier.nullish(),
	weight: numberValue.nullish(),
});
const resultActivityPowerCurvePayload = z.looseObject({
	after_kj: numberValue.nullish(),
	secs: z.array(numberValue).nullish(),
	curves: z.array(record).nullish(),
});
const resultActivityHRCurvePayload = z.looseObject({
	secs: z.array(numberValue).nullish(),
	curves: z.array(record).nullish(),
});
const resultActivitySearchResult = z.looseObject({
	id: identifier.nullish(),
	name: text.nullish(),
	start_date_local: text.nullish(),
	type: text.nullish(),
	race: bool.nullish(),
	distance: numberValue.nullish(),
	moving_time: numberValue.nullish(),
	description: text.nullish(),
});
const resultActivityWeatherSummary = z.looseObject({
	start_index: numberValue.nullish(),
	end_index: numberValue.nullish(),
	start_secs: numberValue.nullish(),
	end_secs: numberValue.nullish(),
	moving_time: numberValue.nullish(),
	whole_activity: bool.nullish(),
	description: text.nullish(),
});
const resultPlot = z.looseObject({
	max_bpm: numberValue.nullish(),
	min_bpm: numberValue.nullish(),
	secs: z.array(numberValue).nullish(),
	cumulative_secs: z.array(numberValue).nullish(),
});
const resultActivityStream = z.looseObject({
	type: text.nullish(),
	name: text.nullish(),
	data: z.unknown().nullish(),
	data2: z.unknown().nullish(),
	valueTypeIsArray: bool.nullish(),
	anomalies: z.array(record).nullish(),
});
const resultSFTAnalysis = z.looseObject({
	status: text.nullish(),
	meaning: text.nullish(),
	action: text.nullish(),
	reasons: z.array(record).nullish(),
	flags: z.array(text).nullish(),
	baselineTests: numberValue.nullish(),
	restingHR: z.unknown().nullish(),
});
const resultIcuSegment = z.looseObject({
	id: numberValue.nullish(),
	start_index: numberValue.nullish(),
	end_index: numberValue.nullish(),
	name: text.nullish(),
	segment_id: numberValue.nullish(),
	starred: bool.nullish(),
});
const resultPowerVsHRPlot = z.looseObject({
	bucketSize: numberValue.nullish(),
	warmup: numberValue.nullish(),
	cooldown: numberValue.nullish(),
	elapsedTime: numberValue.nullish(),
	hrLag: numberValue.nullish(),
	powerHr: numberValue.nullish(),
});
const resultBucket = z.looseObject({
	start: numberValue.nullish(),
	secs: numberValue.nullish(),
	movingSecs: numberValue.nullish(),
	watts: numberValue.nullish(),
	hr: numberValue.nullish(),
	cadence: numberValue.nullish(),
});
const resultPowerCurve = z.looseObject({
	id: identifier.nullish(),
	after_kj: numberValue.nullish(),
	filters: z.array(record).nullish(),
	label: text.nullish(),
	filter_label: text.nullish(),
	percentile: numberValue.nullish(),
	start_date_local: text.nullish(),
	end_date_local: text.nullish(),
	moving_time: numberValue.nullish(),
	weight: numberValue.nullish(),
	values: z.array(numberValue).nullish(),
	start_index: z.array(numberValue).nullish(),
	end_index: z.array(numberValue).nullish(),
	activity_id: z.array(text).nullish(),
	watts: z.array(numberValue).nullish(),
});
const resultPaceCurve = z.looseObject({
	id: identifier.nullish(),
	filters: z.array(record).nullish(),
	label: text.nullish(),
	filter_label: text.nullish(),
	percentile: numberValue.nullish(),
	start_date_local: text.nullish(),
	end_date_local: text.nullish(),
	moving_time: numberValue.nullish(),
	weight: numberValue.nullish(),
	distance: z.array(numberValue).nullish(),
	values: z.array(numberValue).nullish(),
	start_index: z.array(numberValue).nullish(),
	end_index: z.array(numberValue).nullish(),
	activity_id: z.array(text).nullish(),
	type: text.nullish(),
});
const resultMapData = z.looseObject({
	bounds: z.array(z.array(numberValue)).nullish(),
	latlngs: z.array(z.array(numberValue)).nullish(),
	route: z.unknown().nullish(),
	weather: z.unknown().nullish(),
});
const resultInterval = z.looseObject({
	start_index: numberValue.nullish(),
	distance: numberValue.nullish(),
	moving_time: numberValue.nullish(),
	elapsed_time: numberValue.nullish(),
	average_watts: numberValue.nullish(),
	average_watts_alt: numberValue.nullish(),
	id: numberValue.nullish(),
	type: text.nullish(),
	end_index: numberValue.nullish(),
});
const resultHRLoadModel = z.looseObject({
	type: text.nullish(),
	icu_training_load: numberValue.nullish(),
	trainingDataCount: numberValue.nullish(),
});
const resultHRCurve = z.looseObject({
	id: identifier.nullish(),
	filters: z.array(record).nullish(),
	label: text.nullish(),
	filter_label: text.nullish(),
	percentile: numberValue.nullish(),
	start_date_local: text.nullish(),
	end_date_local: text.nullish(),
	moving_time: numberValue.nullish(),
	weight: numberValue.nullish(),
	values: z.array(numberValue).nullish(),
	start_index: z.array(numberValue).nullish(),
	end_index: z.array(numberValue).nullish(),
	activity_id: z.array(text).nullish(),
});
const resultBestEfforts = z.looseObject({ efforts: z.array(record).nullish() });
const operations = {
	'chats.markSeen': operation(
		z.strictObject({ id: segment, msgId: segment }),
		record,
		'Update last seen message for the chat.',
		(a) => ({
			path:
				'/api/v1/chats/' + part(a.id) + '/messages/' + part(a.msgId) + '/seen',
			method: 'PUT',
		}),
		'write',
	),
	'chats.updateMessage': operation(
		z.strictObject({ id: segment, msgId: segment, body: inputMessage }),
		record,
		'Update a message.',
		(a) => ({
			path: '/api/v1/chats/' + part(a.id) + '/messages/' + part(a.msgId),
			method: 'PUT',
			body: a.body,
		}),
		'destructive',
	),
	'chats.deleteMessage': operation(
		z.strictObject({ id: segment, msgId: segment }),
		record,
		'Delete a message.',
		(a) => ({
			path: '/api/v1/chats/' + part(a.id) + '/messages/' + part(a.msgId),
			method: 'DELETE',
		}),
		'destructive',
	),
	'chats.setBlocked': operation(
		z.strictObject({ id: segment, on: bool }),
		resultChat,
		'Block or unblock the other athlete in a private chat.',
		(a) => ({
			path: '/api/v1/chats/' + part(a.id) + '/block',
			method: 'PUT',
			query: { on: a.on },
		}),
		'destructive',
	),
	'library.getWorkout': operation(
		z.strictObject({ id: segment, workoutId: segment }),
		resultWorkout,
		'Get a workout.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/workouts/' + part(a.workoutId),
			method: 'GET',
		}),
		'read',
	),
	'library.updateWorkout': operation(
		z.strictObject({
			id: segment,
			workoutId: segment,
			body: inputWorkoutEx.refine(
				(v) =>
					(Array.isArray(v) ? v : [v]).every(
						(x) =>
							!Object.hasOwn(x, 'hide_from_athlete') &&
							!Object.hasOwn(x, 'plan_applied'),
					),
				{ path: ['hide_from_athlete'] },
			),
		}),
		resultWorkout,
		'Edit a workout without changing visibility or plan application.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/workouts/' + part(a.workoutId),
			method: 'PUT',
			body: a.body,
		}),
		'write',
	),
	'library.changeWorkoutVisibility': operation(
		z.strictObject({ id: segment, workoutId: segment, body: inputWorkoutEx }),
		resultWorkout,
		'Change a workout\u2019s visibility or plan application.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/workouts/' + part(a.workoutId),
			method: 'PUT',
			body: a.body,
		}),
		'destructive',
	),
	'library.deleteWorkout': operation(
		z.strictObject({
			id: segment,
			workoutId: segment,
			others: bool.optional(),
		}),
		z.array(numberValue),
		'Delete a workout (and optionally others added at the same time if the workout is on a plan).',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/workouts/' + part(a.workoutId),
			method: 'DELETE',
			query: { others: a.others },
		}),
		'destructive',
	),
	'wellness.get': operation(
		z.strictObject({ id: segment, date: date }),
		resultWellness,
		'Get wellness record for date (local ISO-8601 day).',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/wellness/' + part(a.date),
			method: 'GET',
		}),
		'read',
	),
	'wellness.update': operation(
		z.strictObject({ id: segment, date: date, body: inputWellness }),
		resultWellness,
		'Update the wellness record for the date (ISO-8601).',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/wellness/' + part(a.date),
			method: 'PUT',
			body: a.body,
		}),
		'write',
	),
	'wellness.updateBulk': operation(
		z.strictObject({ id: segment, body: z.array(inputWellness).min(1) }),
		z.null(),
		'Update an array of wellness records all for the same athlete.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/wellness-bulk',
			method: 'PUT',
			body: a.body,
			empty: true,
		}),
		'write',
	),
	'wellness.uploadCsv': operation(
		z.strictObject({
			id: segment,
			ignoreMissingFields: bool.optional(),
			file: FileInputSchema,
		}),
		record,
		'Import a wellness CSV file. Missing fields may clear existing data.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/wellness',
			method: 'POST',
			file: a.file,
			query: { ignoreMissingFields: a.ignoreMissingFields },
		}),
		'destructive',
	),
	'weather.getConfig': operation(
		z.strictObject({ id: segment }),
		resultWeatherConfig,
		"Get the athlete's weather forecast configuration.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/weather-config',
			method: 'GET',
		}),
		'read',
	),
	'weather.updateConfig': operation(
		z.strictObject({ id: segment, body: inputWeatherConfig }),
		resultWeatherConfig,
		"Update the athlete's weather forecast configuration.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/weather-config',
			method: 'PUT',
			body: a.body,
		}),
		'write',
	),
	'athletes.getTrainingPlan': operation(
		z.strictObject({ id: segment }),
		resultAthleteTrainingPlan,
		"Get the athlete's training plan.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/training-plan',
			method: 'GET',
		}),
		'read',
	),
	'athletes.updatePlan': operation(
		z.strictObject({ id: segment, body: inputAthleteTrainingPlanUpdate }),
		resultAthleteTrainingPlan,
		"Change the athlete's training plan.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/training-plan',
			method: 'PUT',
			body: a.body,
		}),
		'destructive',
	),
	'routes.get': operation(
		z.strictObject({
			id: segment,
			route_id: segment,
			includePath: bool.optional(),
		}),
		resultAthleteRoute,
		'Get a route for an athlete.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/routes/' + part(a.route_id),
			method: 'GET',
			query: { includePath: a.includePath },
		}),
		'read',
	),
	'routes.update': operation(
		z.strictObject({ id: segment, route_id: segment, body: inputAthleteRoute }),
		resultAthleteRoute,
		'Update a route for an athlete.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/routes/' + part(a.route_id),
			method: 'PUT',
			body: a.body,
		}),
		'write',
	),
	'gear.updateReminder': operation(
		z.strictObject({
			id: segment,
			gearId: segment,
			reminderId: segment,
			reset: bool,
			snoozeDays: number,
			body: inputGearReminder,
		}),
		resultGear,
		'Update a reminder, optionally resetting or snoozing its counters.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/gear/' +
				part(a.gearId) +
				'/reminder/' +
				part(a.reminderId),
			method: 'PUT',
			body: a.body,
			query: { reset: a.reset, snoozeDays: a.snoozeDays },
		}),
		'destructive',
	),
	'gear.deleteReminder': operation(
		z.strictObject({ id: segment, gearId: segment, reminderId: segment }),
		resultGear,
		'Delete a reminder.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/gear/' +
				part(a.gearId) +
				'/reminder/' +
				part(a.reminderId),
			method: 'DELETE',
		}),
		'destructive',
	),
	'gear.update': operation(
		z.strictObject({ id: segment, gearId: segment, body: inputGear }),
		resultGear,
		'Update a gear or component.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/gear/' + part(a.gearId),
			method: 'PUT',
			body: a.body,
		}),
		'write',
	),
	'gear.delete': operation(
		z.strictObject({ id: segment, gearId: segment }),
		z.null(),
		'Delete a gear or component.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/gear/' + part(a.gearId),
			method: 'DELETE',
			empty: true,
		}),
		'destructive',
	),
	'library.listFolderWorkouts': operation(
		z.strictObject({ id: segment, folderId: segment }),
		z.array(resultWorkout),
		'List workouts in a folder or training plan.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/folders/' +
				part(a.folderId) +
				'/workouts',
			method: 'GET',
		}),
		'read',
	),
	'library.updatePlanWorkouts': operation(
		z.strictObject({
			id: segment,
			folderId: segment,
			oldest: number,
			newest: number,
			body: inputWorkout,
		}),
		z.array(resultWorkout),
		'Change workout visibility for a range of numbered days on the plan.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/folders/' +
				part(a.folderId) +
				'/workouts',
			method: 'PUT',
			body: a.body,
			query: { oldest: a.oldest, newest: a.newest },
		}),
		'destructive',
	),
	'library.listFolderSharedWith': operation(
		z.strictObject({ id: segment, folderId: segment }),
		z.array(resultSharedWith),
		'List athletes that the folder or plan has been shared with.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/folders/' +
				part(a.folderId) +
				'/shared-with',
			method: 'GET',
		}),
		'read',
	),
	'library.updateFolderSharedWith': operation(
		z.strictObject({
			id: segment,
			folderId: segment,
			body: z.array(inputSharedWith).min(1),
		}),
		z.array(resultSharedWith),
		'Change who can access a workout folder.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/folders/' +
				part(a.folderId) +
				'/shared-with',
			method: 'PUT',
			body: a.body,
		}),
		'destructive',
	),
	'library.updateFolder': operation(
		z.strictObject({ id: segment, folderId: segment, body: inputFolder }),
		resultFolder,
		'Edit a folder or plan, including visibility and scheduled rollout.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/folders/' + part(a.folderId),
			method: 'PUT',
			body: a.body,
		}),
		'destructive',
	),
	'library.deleteFolder': operation(
		z.strictObject({ id: segment, folderId: segment }),
		record,
		'Delete a workout folder or plan including all workouts.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/folders/' + part(a.folderId),
			method: 'DELETE',
		}),
		'destructive',
	),
	'events.get': operation(
		z.strictObject({
			id: segment,
			eventId: segment,
			fields: identifier.array().optional(),
		}),
		resultEvent,
		'Get an event (planned workout, note etc.).',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/events/' + part(a.eventId),
			method: 'GET',
			query: { fields: csv(a.fields) },
		}),
		'read',
	),
	'events.update': operation(
		z.strictObject({
			id: segment,
			eventId: segment,
			body: inputEventEx.refine(
				(v) =>
					(Array.isArray(v) ? v : [v]).every(
						(x) =>
							!Object.hasOwn(x, 'hide_from_athlete') &&
							!Object.hasOwn(x, 'plan_applied'),
					),
				{ path: ['hide_from_athlete'] },
			),
		}),
		resultEvent,
		'Edit an event without changing visibility or applying a training plan.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/events/' + part(a.eventId),
			method: 'PUT',
			body: a.body,
		}),
		'write',
	),
	'events.changeEventVisibility': operation(
		z.strictObject({ id: segment, eventId: segment, body: inputEventEx }),
		resultEvent,
		'Change event visibility or plan linkage, potentially affecting other athletes.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/events/' + part(a.eventId),
			method: 'PUT',
			body: a.body,
		}),
		'destructive',
	),
	'events.delete': operation(
		z.strictObject({
			id: segment,
			eventId: segment,
			others: bool.optional(),
			notBefore: text.optional(),
		}),
		record,
		"Delete an event (planned workout, notes etc.) from an athlete's calendar.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/events/' + part(a.eventId),
			method: 'DELETE',
			query: { others: a.others, notBefore: a.notBefore },
		}),
		'destructive',
	),
	'events.deleteMany': operation(
		z.strictObject({ id: segment, body: z.array(inputDoomedEvent).min(1) }),
		resultDeleteEventsResponse,
		"Delete events from an athlete's calendar by id or external_id.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/events/bulk-delete',
			method: 'PUT',
			body: a.body,
		}),
		'destructive',
	),
	'events.updateRange': operation(
		z.strictObject({
			id: segment,
			oldest: text,
			newest: text,
			body: inputEvent,
		}),
		z.array(resultEvent),
		'Change visibility and other supported fields for a calendar date range.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/events',
			method: 'PUT',
			body: a.body,
			query: { oldest: a.oldest, newest: a.newest },
		}),
		'destructive',
	),
	'events.create': operation(
		z.strictObject({
			id: segment,
			body: inputEventEx.refine(
				(v) =>
					(Array.isArray(v) ? v : [v]).every(
						(x) =>
							!Object.hasOwn(x, 'hide_from_athlete') &&
							!Object.hasOwn(x, 'plan_applied'),
					),
				{ path: ['hide_from_athlete'] },
			),
		}),
		resultEvent,
		'Create a calendar event without upserting by UID.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/events',
			method: 'POST',
			body: a.body,
			query: { upsertOnUid: false },
		}),
		'write',
	),
	'events.upsertEvent': operation(
		z.strictObject({ id: segment, body: inputEventEx }),
		resultEvent,
		'Create or overwrite the event with a matching UID.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/events',
			method: 'POST',
			body: a.body,
			query: { upsertOnUid: true },
		}),
		'destructive',
	),
	'events.deleteRange': operation(
		z.strictObject({
			id: segment,
			oldest: text,
			newest: text.optional(),
			createdById: identifier.optional(),
			category: identifier.array(),
		}),
		z.null(),
		"Delete a range of events (planned workouts, notes etc.) from the athlete's calendar.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/events',
			method: 'DELETE',
			empty: true,
			query: {
				oldest: a.oldest,
				newest: a.newest,
				createdById: a.createdById,
				category: csv(a.category),
			},
		}),
		'destructive',
	),
	'customItems.get': operation(
		z.strictObject({ id: segment, itemId: segment }),
		resultCustomItem,
		'Get a custom item.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/custom-item/' + part(a.itemId),
			method: 'GET',
		}),
		'read',
	),
	'customItems.update': operation(
		z.strictObject({ id: segment, itemId: segment, body: inputCustomItem }),
		resultCustomItem,
		'Update a custom item, including visibility or executable chart settings.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/custom-item/' + part(a.itemId),
			method: 'PUT',
			body: a.body,
		}),
		'destructive',
	),
	'customItems.delete': operation(
		z.strictObject({ id: segment, itemId: segment }),
		z.null(),
		'Delete a custom item.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/custom-item/' + part(a.itemId),
			method: 'DELETE',
			empty: true,
		}),
		'destructive',
	),
	'customItems.reorder': operation(
		z.strictObject({ id: segment, body: z.array(inputCustomItem).min(1) }),
		z.null(),
		'Replace the ordering of custom items.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/custom-item-indexes',
			method: 'PUT',
			body: a.body,
			empty: true,
		}),
		'destructive',
	),
	'library.applyCurrentPlanChanges': operation(
		z.strictObject({ id: segment }),
		record,
		"Apply any changes from the athlete's current plan to the athlete's calendar.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/apply-plan-changes',
			method: 'PUT',
		}),
		'destructive',
	),
	'athletes.get': operation(
		z.strictObject({ id: segment }),
		resultWithSportSettings,
		'Get the athlete with sportSettings and custom_items.',
		(a) => ({ path: '/api/v1/athlete/' + part(a.id), method: 'GET' }),
		'read',
	),
	'athletes.update': operation(
		z.strictObject({ id: segment, body: inputAthleteUpdateDTO }),
		resultAthlete,
		'Update athlete settings. Changes may affect privacy, follower access and automatic uploads.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id),
			method: 'PUT',
			body: a.body,
		}),
		'destructive',
	),
	'sports.get': operation(
		z.strictObject({ athleteId: segment, id: segment }),
		resultSportSettings,
		'Get sport settings by id or activity type e.g. Run, Ride etc.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.athleteId) +
				'/sport-settings/' +
				part(a.id),
			method: 'GET',
		}),
		'read',
	),
	'sports.update': operation(
		z.strictObject({
			athleteId: segment,
			id: segment,
			recalcHrZones: bool,
			body: inputSportSettings,
		}),
		resultSportSettings,
		'Change sport settings, optionally recalculating heart rate zones.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.athleteId) +
				'/sport-settings/' +
				part(a.id),
			method: 'PUT',
			body: a.body,
			query: { recalcHrZones: a.recalcHrZones },
		}),
		'destructive',
	),
	'sports.delete': operation(
		z.strictObject({ athleteId: segment, id: segment }),
		record,
		'Delete sport settings.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.athleteId) +
				'/sport-settings/' +
				part(a.id),
			method: 'DELETE',
		}),
		'destructive',
	),
	'sports.list': operation(
		z.strictObject({ athleteId: segment }),
		z.array(resultSportSettings),
		'List sport settings for the athlete.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.athleteId) + '/sport-settings',
			method: 'GET',
		}),
		'read',
	),
	'sports.updateMany': operation(
		z.strictObject({
			athleteId: segment,
			recalcHrZones: bool,
			body: z.array(inputSportSettings).min(1),
		}),
		z.array(resultSportSettings),
		'Update sport settings in bulk, optionally recalculating heart rate zones.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.athleteId) + '/sport-settings',
			method: 'PUT',
			body: a.body,
			query: { recalcHrZones: a.recalcHrZones },
		}),
		'destructive',
	),
	'sports.create': operation(
		z.strictObject({ athleteId: segment, body: inputSportSettings }),
		resultSportSettings,
		'Create settings for a sport with default values.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.athleteId) + '/sport-settings',
			method: 'POST',
			body: a.body,
		}),
		'write',
	),
	'athletes.updatePlans': operation(
		z.strictObject({ body: z.array(inputAthleteTrainingPlanUpdate).min(1) }),
		record,
		'Change training plans for a list of athletes.',
		(a) => ({ path: '/api/v1/athlete-plans', method: 'PUT', body: a.body }),
		'destructive',
	),
	'activities.uploadStreamsCsv': operation(
		z.strictObject({ id: segment, file: FileInputSchema }),
		resultUpdateStreamsResult,
		'Upload a CSV file to overwrite matching activity streams.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/streams.csv',
			method: 'PUT',
			file: a.file,
		}),
		'destructive',
	),
	'activities.updateStreams': operation(
		z.strictObject({ id: segment, body: z.array(inputActivityStream).min(1) }),
		resultUpdateStreamsResult,
		'Update activity streams from JSON, overwriting the supplied streams.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/streams',
			method: 'PUT',
			body: a.body,
		}),
		'destructive',
	),
	'activities.splitInterval': operation(
		z.strictObject({ id: segment, splitAt: number }),
		resultIntervalsDTO,
		'Split an interval.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/split-interval',
			method: 'PUT',
			query: { splitAt: a.splitAt },
		}),
		'write',
	),
	'activities.updateInterval': operation(
		z.strictObject({ id: segment, intervalId: segment, body: inputInterval }),
		resultIntervalsDTO,
		'Update/create an interval.',
		(a) => ({
			path:
				'/api/v1/activity/' + part(a.id) + '/intervals/' + part(a.intervalId),
			method: 'PUT',
			body: a.body,
		}),
		'write',
	),
	'activities.getIntervals': operation(
		z.strictObject({ id: segment, fields: identifier.array().optional() }),
		resultIntervalsDTO,
		'Get activity intervals.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/intervals',
			method: 'GET',
			query: { fields: csv(a.fields) },
		}),
		'read',
	),
	'activities.updateIntervals': operation(
		z.strictObject({ id: segment, body: z.array(inputInterval).min(1) }),
		resultIntervalsDTO,
		'Update individual intervals. Use replaceIntervals to replace the whole set.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/intervals',
			method: 'PUT',
			body: a.body,
			query: { all: false },
		}),
		'write',
	),
	'activities.replaceIntervals': operation(
		z.strictObject({ id: segment, body: z.array(inputInterval) }),
		resultIntervalsDTO,
		'Replace all intervals for this activity. Omitted intervals disappear. An empty array clears every interval.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/intervals',
			method: 'PUT',
			body: a.body,
			query: { all: true },
		}),
		'destructive',
	),
	'activities.deleteIntervals': operation(
		z.strictObject({ id: segment, body: z.array(inputInterval).min(1) }),
		resultIntervalsDTO,
		'Delete intervals.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/delete-intervals',
			method: 'PUT',
			body: a.body,
		}),
		'destructive',
	),
	'activities.get': operation(
		z.strictObject({ id: segment, intervals: bool.optional() }),
		resultActivity,
		'Get an activity.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id),
			method: 'GET',
			query: { intervals: a.intervals },
		}),
		'read',
	),
	'activities.update': operation(
		z.strictObject({ id: segment, body: inputActivity }),
		resultActivity,
		'Update activity.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id),
			method: 'PUT',
			body: a.body,
		}),
		'write',
	),
	'activities.delete': operation(
		z.strictObject({ id: segment }),
		resultActivityId,
		'Delete an activity.',
		(a) => ({ path: '/api/v1/activity/' + part(a.id), method: 'DELETE' }),
		'destructive',
	),
	'library.downloadWorkout': operation(
		z.strictObject({ ext: workoutFormat, body: inputWorkout }),
		FileOutputSchema,
		'Convert a workout to .zwo (Zwift), .mrc, .erg or .fit.',
		(a) => ({
			path: '/api/v1/download-workout' + a.ext,
			method: 'POST',
			body: a.body,
			download: true,
		}),
		'read',
	),
	'chats.sendMessage': operation(
		z.strictObject({ body: inputNewMessage }),
		resultSendResponse,
		'Send a message.',
		(a) => ({
			path: '/api/v1/chats/send-message',
			method: 'POST',
			body: a.body,
		}),
		'destructive',
	),
	'library.createWorkouts': operation(
		z.strictObject({
			id: segment,
			body: z
				.array(inputWorkoutEx)
				.min(1)
				.refine(
					(v) =>
						(Array.isArray(v) ? v : [v]).every(
							(x) =>
								!Object.hasOwn(x, 'hide_from_athlete') &&
								!Object.hasOwn(x, 'plan_applied'),
						),
					{ path: ['hide_from_athlete'] },
				),
		}),
		z.array(resultWorkout),
		"Create multiple new workouts in a folder or plan in the athlete's workout library.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/workouts/bulk',
			method: 'POST',
			body: a.body,
		}),
		'write',
	),
	'library.listWorkouts': operation(
		z.strictObject({ id: segment }),
		z.array(resultWorkout),
		"List all the workouts in the athlete's library.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/workouts',
			method: 'GET',
		}),
		'read',
	),
	'library.createWorkout': operation(
		z.strictObject({
			id: segment,
			body: inputWorkoutEx.refine(
				(v) =>
					(Array.isArray(v) ? v : [v]).every(
						(x) =>
							!Object.hasOwn(x, 'hide_from_athlete') &&
							!Object.hasOwn(x, 'plan_applied'),
					),
				{ path: ['hide_from_athlete'] },
			),
		}),
		resultWorkout,
		"Create a new workout in a folder or plan in the athlete's workout library.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/workouts',
			method: 'POST',
			body: a.body,
		}),
		'write',
	),
	'gear.replace': operation(
		z.strictObject({ id: segment, gearId: segment, body: inputGear }),
		z.array(resultGear),
		'Retire a component and replace it with a copy with the same reminders etc.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/gear/' +
				part(a.gearId) +
				'/replace',
			method: 'POST',
			body: a.body,
		}),
		'destructive',
	),
	'gear.createReminder': operation(
		z.strictObject({ id: segment, gearId: segment, body: inputGearReminder }),
		resultGear,
		'Create a new reminder.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/gear/' +
				part(a.gearId) +
				'/reminder',
			method: 'POST',
			body: a.body,
		}),
		'write',
	),
	'gear.create': operation(
		z.strictObject({ id: segment, body: inputGear }),
		resultGear,
		'Create a new gear or component.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/gear',
			method: 'POST',
			body: a.body,
		}),
		'write',
	),
	'library.shareFolderWithMe': operation(
		z.strictObject({ id: segment, folderId: segment }),
		z.array(resultFolder),
		'Add a shared folder to the connected account. This changes access.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/folders/' +
				part(a.folderId) +
				'/share-with-me',
			method: 'POST',
		}),
		'destructive',
	),
	'library.importWorkoutFile': operation(
		z.strictObject({
			id: segment,
			folderId: segment,
			athleteId: identifier.optional(),
			type: text,
			file: FileInputSchema,
		}),
		resultWorkout,
		'Create new workout from .zwo, .mrc, .erg or .fit file in a folder.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/folders/' +
				part(a.folderId) +
				'/import-workout',
			method: 'POST',
			file: a.file,
			query: { athleteId: a.athleteId, type: a.type },
		}),
		'write',
	),
	'library.listFolders': operation(
		z.strictObject({ id: segment }),
		z.array(resultFolder),
		"List all the athlete's folders, plans and workouts.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/folders',
			method: 'GET',
		}),
		'read',
	),
	'library.createFolder': operation(
		z.strictObject({
			id: segment,
			body: inputCreateFolderDTO.refine(
				(v) =>
					!Object.hasOwn(v, 'visibility') &&
					!Object.hasOwn(v, 'auto_rollout_day') &&
					!Object.hasOwn(v, 'rollout_weeks'),
				{ path: ['visibility'] },
			),
		}),
		resultFolder,
		'Create a private folder or plan without automatic rollout.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/folders',
			method: 'POST',
			body: { ...a.body, visibility: 'PRIVATE' },
		}),
		'write',
	),
	'library.createSharedFolder': operation(
		z.strictObject({ id: segment, body: inputCreateFolderDTO }),
		resultFolder,
		'Create a folder or training plan with explicit sharing or automatic rollout settings.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/folders',
			method: 'POST',
			body: a.body,
		}),
		'destructive',
	),
	'events.markDone': operation(
		z.strictObject({ id: segment, eventId: segment }),
		resultActivity,
		'Create a manual activity to match a planned workout.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/events/' +
				part(a.eventId) +
				'/mark-done',
			method: 'POST',
		}),
		'write',
	),
	'events.createMany': operation(
		z.strictObject({
			id: segment,
			upsert: bool.optional(),
			upsertOnUid: bool,
			updatePlanApplied: bool,
			body: z.array(inputEventEx).min(1),
		}),
		z.array(resultEvent),
		'Create calendar events in bulk. Upsert flags can overwrite existing entries and update plan dates.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/events/bulk',
			method: 'POST',
			body: a.body,
			query: {
				upsert: a.upsert,
				upsertOnUid: a.upsertOnUid,
				updatePlanApplied: a.updatePlanApplied,
			},
		}),
		'destructive',
	),
	'events.applyPlan': operation(
		z.strictObject({ id: segment, body: inputApplyPlanDTO }),
		record,
		'Apply a plan to the calendar, replacing workouts as directed by the plan.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/events/apply-plan',
			method: 'POST',
			body: a.body,
		}),
		'destructive',
	),
	'library.duplicateWorkouts': operation(
		z.strictObject({ id: segment, body: inputDuplicateWorkoutsDTO }),
		z.array(resultWorkout),
		'Duplicate workouts on a plan.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/duplicate-workouts',
			method: 'POST',
			body: a.body,
		}),
		'write',
	),
	'events.duplicate': operation(
		z.strictObject({ id: segment, body: inputDuplicateEventsDTO }),
		z.array(resultEvent),
		"Duplicate one or more events (planned workouts, notes etc.) on the athlete's calendar.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/duplicate-events',
			method: 'POST',
			body: a.body,
		}),
		'write',
	),
	'library.downloadWorkoutForAthlete': operation(
		z.strictObject({ id: segment, ext: workoutFormat, body: inputWorkout }),
		FileOutputSchema,
		'Convert a workout to .zwo (Zwift), .mrc, .erg or .fit.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/download-workout' + a.ext,
			method: 'POST',
			body: a.body,
			download: true,
		}),
		'read',
	),
	'activities.downloadFitFiles': operation(
		z.strictObject({
			id: segment,
			power: bool.optional(),
			hr: bool.optional(),
			ids: identifier.array(),
		}),
		FileOutputSchema,
		'Download zip of Intervals.icu generated activity fit files.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/download-fit-files',
			method: 'POST',
			download: true,
			query: { power: a.power, hr: a.hr, ids: csv(a.ids) },
		}),
		'read',
	),
	'customItems.uploadImage': operation(
		z.strictObject({ id: segment, itemId: segment, file: FileInputSchema }),
		resultCustomItem,
		'Upload a new image for a custom item as multipart/form-data.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/custom-item/' +
				part(a.itemId) +
				'/image',
			method: 'POST',
			file: a.file,
		}),
		'write',
	),
	'customItems.list': operation(
		z.strictObject({ id: segment }),
		z.array(resultCustomItem),
		'List custom items (charts, custom fields etc.).',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/custom-item',
			method: 'GET',
		}),
		'read',
	),
	'customItems.create': operation(
		z.strictObject({
			id: segment,
			body: inputCustomItem.refine(
				(v) =>
					!Object.hasOwn(v, 'visibility') &&
					!Object.hasOwn(v, 'auto_rollout_day') &&
					!Object.hasOwn(v, 'rollout_weeks'),
				{ path: ['visibility'] },
			),
		}),
		resultNewCustomItem,
		'Create a private custom item.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/custom-item',
			method: 'POST',
			body: { ...a.body, visibility: 'PRIVATE' },
		}),
		'write',
	),
	'customItems.createSharedItem': operation(
		z.strictObject({ id: segment, body: inputCustomItem }),
		resultNewCustomItem,
		'Create a custom item with explicit visibility, potentially sharing it publicly.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/custom-item',
			method: 'POST',
			body: a.body,
		}),
		'destructive',
	),
	'activities.createManualBatch': operation(
		z.strictObject({ id: segment, body: z.array(inputActivity).min(1) }),
		z.array(resultActivity),
		'Create or overwrite activities by external ID.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/activities/manual/bulk',
			method: 'POST',
			body: a.body,
		}),
		'destructive',
	),
	'activities.createManual': operation(
		z.strictObject({ id: segment, body: inputActivity }),
		resultActivity,
		'Create a manual activity.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/activities/manual',
			method: 'POST',
			body: a.body,
		}),
		'write',
	),
	'activities.list': operation(
		z.strictObject({
			id: segment,
			oldest: text,
			newest: text.optional(),
			route_id: identifier.optional(),
			limit: number.optional(),
			fields: identifier.array().optional(),
		}),
		z.array(resultActivity),
		'List activities for a date range in desc date order.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/activities',
			method: 'GET',
			query: {
				oldest: a.oldest,
				newest: a.newest,
				route_id: a.route_id,
				limit: a.limit,
				fields: csv(a.fields),
			},
		}),
		'read',
	),
	'activities.upload': operation(
		z.strictObject({
			id: segment,
			name: text.optional(),
			description: text.optional(),
			device_name: text.optional(),
			external_id: identifier.optional(),
			paired_event_id: identifier.optional(),
			file: FileInputSchema,
		}),
		resultUploadResponse,
		'Create new activities from an uploaded file (fit, tcx, gpx or zip or gz of the same) as multipart/form-data.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/activities',
			method: 'POST',
			file: a.file,
			query: {
				name: a.name,
				description: a.description,
				device_name: a.device_name,
				external_id: a.external_id,
				paired_event_id: a.paired_event_id,
			},
		}),
		'write',
	),
	'chats.listActivityMessages': operation(
		z.strictObject({
			id: segment,
			sinceId: identifier.optional(),
			limit: number.optional(),
		}),
		z.array(resultMessage),
		'List all messages (comments) for the activity.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/messages',
			method: 'GET',
			query: { sinceId: a.sinceId, limit: a.limit },
		}),
		'read',
	),
	'chats.sendActivityMessage': operation(
		z.strictObject({ id: segment, body: inputNewActivityMsg }),
		resultNewMsg,
		'Add a message (comment) to an activity.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/messages',
			method: 'POST',
			body: a.body,
		}),
		'destructive',
	),
	'activities.downloadFile': operation(
		z.strictObject({ id: segment }),
		FileOutputSchema,
		'Download original activity file, Strava activities not supported.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/file',
			method: 'GET',
			download: true,
		}),
		'read',
	),
	'activities.replaceFile': operation(
		z.strictObject({
			id: segment,
			keep_intervals: bool.optional(),
			keep_custom_fields: bool.optional(),
			file: FileInputSchema,
		}),
		resultReplaceFileResponse,
		'Replace the original file and reprocess the activity. Intervals and custom fields may be discarded.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/file',
			method: 'POST',
			file: a.file,
			query: {
				keep_intervals: a.keep_intervals,
				keep_custom_fields: a.keep_custom_fields,
			},
		}),
		'destructive',
	),
	'sharedEvents.get': operation(
		z.strictObject({ id: segment, fullCourse: bool.optional() }),
		resultWithCourses,
		'Get a shared event (e.g. race).',
		(a) => ({
			path: '/api/v1/shared-event/' + part(a.id),
			method: 'GET',
			query: { fullCourse: a.fullCourse },
		}),
		'read',
	),
	'sports.listPaceDistances': operation(
		z.strictObject({}),
		resultPaceDistancesDTO,
		'List pace curve distances.',
		(a) => ({ path: '/api/v1/pace_distances', method: 'GET' }),
		'read',
	),
	'library.searchForFolders': operation(
		z.strictObject({
			q: text,
			type: text.optional(),
			activity_types: identifier.array().optional(),
			weeks_min: number,
			weeks_max: number,
			hours_per_week_min: number,
			hours_per_week_max: number,
			workout_targets: identifier.array().optional(),
			limit: number.optional(),
		}),
		z.array(resultFolder),
		'Search training plans and folders by text and training volume.',
		(a) => ({
			path: '/api/v1/folder-search',
			method: 'GET',
			query: {
				q: a.q,
				type: a.type,
				activity_types: csv(a.activity_types),
				weeks_min: a.weeks_min,
				weeks_max: a.weeks_max,
				hours_per_week_min: a.hours_per_week_min,
				hours_per_week_max: a.hours_per_week_max,
				workout_targets: csv(a.workout_targets),
				limit: a.limit,
			},
		}),
		'read',
	),
	'chats.listMessages': operation(
		z.strictObject({
			id: segment,
			beforeId: identifier.optional(),
			limit: number.optional(),
		}),
		z.array(resultMessage),
		'List messages for the chat, most recent first.',
		(a) => ({
			path: '/api/v1/chats/' + part(a.id) + '/messages',
			method: 'GET',
			query: { beforeId: a.beforeId, limit: a.limit },
		}),
		'read',
	),
	'chats.get': operation(
		z.strictObject({ id: segment }),
		resultChat,
		'Get a chat by id.',
		(a) => ({ path: '/api/v1/chats/' + part(a.id), method: 'GET' }),
		'read',
	),
	'athletes.list': operation(
		z.strictObject({ ext_id_prefix: text.optional() }),
		z.array(resultAthleteWithTags),
		'List athletes the caller is following or coaching, including the caller.',
		(a) => ({
			path: '/api/v1/athletes',
			method: 'GET',
			query: { ext_id_prefix: a.ext_id_prefix },
		}),
		'read',
	),
	'events.downloadWorkouts': operation(
		z.strictObject({
			id: segment,
			ext: text,
			oldest: text,
			newest: text,
			powerRange: number.optional(),
			hrRange: number.optional(),
			paceRange: number.optional(),
			locale: text.optional(),
		}),
		FileOutputSchema,
		"Download one or more workouts from the athlete's calendar in a zip file.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/workouts.zip',
			method: 'GET',
			download: true,
			query: {
				ext: a.ext,
				oldest: a.oldest,
				newest: a.newest,
				powerRange: a.powerRange,
				hrRange: a.hrRange,
				paceRange: a.paceRange,
				locale: a.locale,
			},
		}),
		'read',
	),
	'library.listWorkoutTags': operation(
		z.strictObject({ id: segment }),
		z.array(text),
		"List all tags that have been applied to workouts in the athlete's library.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/workout-tags',
			method: 'GET',
		}),
		'read',
	),
	'wellness.list': operation(
		z.strictObject({
			id: segment,
			ext: fileSuffix,
			oldest: text.optional(),
			newest: text.optional(),
			cols: identifier.array().optional(),
			fields: identifier.array().optional(),
		}),
		z.union([z.array(resultWellness), FileOutputSchema]),
		'List wellness records for date range (use .csv for CSV format).',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/wellness' + (a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
			query: {
				oldest: a.oldest,
				newest: a.newest,
				cols: csv(a.cols),
				fields: csv(a.fields),
			},
		}),
		'read',
	),
	'weather.getForecast': operation(
		z.strictObject({ id: segment }),
		resultWeatherDTO,
		'Get weather forecast information.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/weather-forecast',
			method: 'GET',
		}),
		'read',
	),
	'athletes.getTotals': operation(
		z.strictObject({
			id: segment,
			oldest: text,
			newest: text.optional(),
			activityFields: identifier.array().optional(),
			wellnessFields: identifier.array().optional(),
			groupBy: text.optional(),
			type: text.optional(),
			filters: filter.array().optional(),
		}),
		resultTotals,
		'Totals, averages and standard deviations for activity and wellness fields over a date range.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/totals',
			method: 'GET',
			query: {
				oldest: a.oldest,
				newest: a.newest,
				activityFields: csv(a.activityFields),
				wellnessFields: csv(a.wellnessFields),
				groupBy: a.groupBy,
				type: a.type,
				filters: asFilters(a.filters),
			},
		}),
		'read',
	),
	'athletes.getDeviceSettings': operation(
		z.strictObject({ id: segment, deviceClass: segment }),
		record,
		"Get the athlete's settings for phone, tablet or desktop.",
		(a) => ({
			path:
				'/api/v1/athlete/' + part(a.id) + '/settings/' + part(a.deviceClass),
			method: 'GET',
		}),
		'read',
	),
	'routes.checkMerge': operation(
		z.strictObject({ id: segment, route_id: segment, other_id: segment }),
		resultRouteSimilarity,
		'How similar is this route to another?.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/routes/' +
				part(a.route_id) +
				'/similarity/' +
				part(a.other_id),
			method: 'GET',
		}),
		'read',
	),
	'routes.list': operation(
		z.strictObject({ id: segment }),
		z.array(resultWithCount),
		'List routes for an athlete with activity counts.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/routes',
			method: 'GET',
		}),
		'read',
	),
	'athletes.getProfile': operation(
		z.strictObject({ id: segment }),
		resultAthleteProfile,
		'Get athlete profile info.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/profile',
			method: 'GET',
		}),
		'read',
	),
	'activities.getPowerHrCurve': operation(
		z.strictObject({
			id: segment,
			start: text,
			end: text,
			type: text.optional(),
			filters: filter.array().optional(),
		}),
		resultPowerHRCurve,
		"Get the athlete's power vs heart rate curve for a date range.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/power-hr-curve',
			method: 'GET',
			query: {
				start: a.start,
				end: a.end,
				type: a.type,
				filters: asFilters(a.filters),
			},
		}),
		'read',
	),
	'activities.listAthletePowerCurves': operation(
		z.strictObject({
			id: segment,
			ext: fileSuffix,
			newest: text.optional(),
			curves: identifier.array().optional(),
			type: text,
			includeRanks: bool.optional(),
			subMaxEfforts: number.optional(),
			now: text.optional(),
			pmType: text.optional(),
			filters: filter.array().optional(),
			f1: filter.array().optional(),
			f2: filter.array().optional(),
			f3: filter.array().optional(),
			fields: identifier.array().optional(),
		}),
		z.union([resultDataCurveSetPowerCurve, FileOutputSchema]),
		'List best power curves for the athlete.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/power-curves' + (a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
			query: {
				newest: a.newest,
				curves: csv(a.curves),
				type: a.type,
				includeRanks: a.includeRanks,
				subMaxEfforts: a.subMaxEfforts,
				now: a.now,
				pmType: a.pmType,
				filters: asFilters(a.filters),
				f1: asFilters(a.f1),
				f2: asFilters(a.f2),
				f3: asFilters(a.f3),
				fields: csv(a.fields),
			},
		}),
		'read',
	),
	'activities.listAthletePaceCurves': operation(
		z.strictObject({
			id: segment,
			ext: fileSuffix,
			newest: text.optional(),
			curves: identifier.array().optional(),
			type: text.optional(),
			includeRanks: bool.optional(),
			subMaxEfforts: number.optional(),
			now: text.optional(),
			gap: bool.optional(),
			pmType: text.optional(),
			filters: filter.array().optional(),
			f1: filter.array().optional(),
			f2: filter.array().optional(),
			f3: filter.array().optional(),
			fields: identifier.array().optional(),
		}),
		z.union([resultDataCurveSetPaceCurve, FileOutputSchema]),
		'List best pace curves for the athlete.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/pace-curves' + (a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
			query: {
				newest: a.newest,
				curves: csv(a.curves),
				type: a.type,
				includeRanks: a.includeRanks,
				subMaxEfforts: a.subMaxEfforts,
				now: a.now,
				gap: a.gap,
				pmType: a.pmType,
				filters: asFilters(a.filters),
				f1: asFilters(a.f1),
				f2: asFilters(a.f2),
				f3: asFilters(a.f3),
				fields: csv(a.fields),
			},
		}),
		'read',
	),
	'activities.getAthleteMmpModel': operation(
		z.strictObject({ id: segment, type: text }),
		resultPowerModel,
		'Get the power model used to resolve %MMP steps in workouts for the athlete.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/mmp-model',
			method: 'GET',
			query: { type: a.type },
		}),
		'read',
	),
	'activities.listAthleteHrCurves': operation(
		z.strictObject({
			id: segment,
			ext: fileSuffix,
			newest: text.optional(),
			curves: identifier.array().optional(),
			type: text.optional(),
			subMaxEfforts: number.optional(),
			now: text.optional(),
			filters: filter.array().optional(),
			f1: filter.array().optional(),
			f2: filter.array().optional(),
			f3: filter.array().optional(),
			fields: identifier.array().optional(),
		}),
		z.union([resultDataCurveSetHRCurve, FileOutputSchema]),
		'List best heart rate curves for the athlete.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/hr-curves' + (a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
			query: {
				newest: a.newest,
				curves: csv(a.curves),
				type: a.type,
				subMaxEfforts: a.subMaxEfforts,
				now: a.now,
				filters: asFilters(a.filters),
				f1: asFilters(a.f1),
				f2: asFilters(a.f2),
				f3: asFilters(a.f3),
				fields: csv(a.fields),
			},
		}),
		'read',
	),
	'chats.listGroups': operation(
		z.strictObject({ id: segment }),
		z.array(resultChat),
		'List groups for the athlete in name order.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/groups',
			method: 'GET',
		}),
		'read',
	),
	'gear.list': operation(
		z.strictObject({ id: segment, ext: fileSuffix }),
		z.union([z.array(resultGear), FileOutputSchema]),
		'List athlete gear (use .csv for CSV format).',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/gear' + (a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
		}),
		'read',
	),
	'gear.calculateUsage': operation(
		z.strictObject({ id: segment, gearId: segment }),
		resultGearStats,
		'Recalculate gear stats.',
		(a) => ({
			path:
				'/api/v1/athlete/' + part(a.id) + '/gear/' + part(a.gearId) + '/calc',
			method: 'GET',
		}),
		'read',
	),
	'events.listFitnessModelEvents': operation(
		z.strictObject({ id: segment }),
		z.array(resultEvent),
		"List events that influence the athlete's fitness calculation in ascending date order.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/fitness-model-events',
			method: 'GET',
		}),
		'read',
	),
	'events.downloadWorkout': operation(
		z.strictObject({ id: segment, eventId: segment, ext: workoutFormat }),
		FileOutputSchema,
		'Download a planned workout in zwo, mrc, erg or fit format.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/events/' +
				part(a.eventId) +
				'/download' +
				a.ext,
			method: 'GET',
			download: true,
		}),
		'read',
	),
	'events.listTags': operation(
		z.strictObject({ id: segment }),
		z.array(text),
		"List all tags that have been applied to events on the athlete's calendar.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/event-tags',
			method: 'GET',
		}),
		'read',
	),
	'athletes.getConnections': operation(
		z.strictObject({ id: segment }),
		resultAthleteConnections,
		'Get devices and platform apps the athlete has connected.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/connections',
			method: 'GET',
		}),
		'read',
	),
	'chats.list': operation(
		z.strictObject({ id: segment }),
		z.array(resultChat),
		'List chats (including groups) for the athlete, most recently active first.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/chats',
			method: 'GET',
		}),
		'read',
	),
	'athletes.getSummary': operation(
		z.strictObject({
			id: segment,
			ext: fileSuffix,
			start: text.optional(),
			end: text.optional(),
			tags: identifier.array().optional(),
		}),
		z.union([z.array(resultSummaryWithCats), FileOutputSchema]),
		'Summary information for followed athletes.',
		(a) => ({
			path:
				'/api/v1/athlete/' + part(a.id) + '/athlete-summary' + (a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
			query: { start: a.start, end: a.end, tags: csv(a.tags) },
		}),
		'read',
	),
	'activities.listTags': operation(
		z.strictObject({ id: segment }),
		z.array(text),
		"List all tags that have been applied to the athlete's activities.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/activity-tags',
			method: 'GET',
		}),
		'read',
	),
	'activities.listPowerCurves': operation(
		z.strictObject({
			id: segment,
			ext: fileSuffix,
			oldest: text,
			newest: text,
			filters: filter.array().optional(),
			secs: identifier.array().optional(),
			type: text.optional(),
			fatigue: text.optional(),
		}),
		z.union([resultActivityPowerCurvePayload, FileOutputSchema]),
		'Get best power for a range of durations for matching activities in the date range.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/activity-power-curves' +
				(a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
			query: {
				oldest: a.oldest,
				newest: a.newest,
				filters: asFilters(a.filters),
				secs: csv(a.secs),
				type: a.type,
				fatigue: a.fatigue,
			},
		}),
		'read',
	),
	'activities.listPaceCurves': operation(
		z.strictObject({
			id: segment,
			ext: fileSuffix,
			oldest: text,
			newest: text,
			type: text.optional(),
			filters: filter.array().optional(),
			distances: numberValue.array().optional(),
			gap: bool.optional(),
		}),
		z.union([z.union([record, record.array()]), FileOutputSchema]),
		'Get best pace for a range of distances for matching activities in the date range.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.id) +
				'/activity-pace-curves' +
				(a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
			query: {
				oldest: a.oldest,
				newest: a.newest,
				type: a.type,
				filters: asFilters(a.filters),
				distances: csv(a.distances),
				gap: a.gap,
			},
		}),
		'read',
	),
	'activities.listHrCurves': operation(
		z.strictObject({
			id: segment,
			ext: fileSuffix,
			oldest: text,
			newest: text,
			filters: filter.array().optional(),
			secs: identifier.array().optional(),
			type: text.optional(),
		}),
		z.union([resultActivityHRCurvePayload, FileOutputSchema]),
		'Get best HR for a range of durations for matching activities in the date range.',
		(a) => ({
			path:
				'/api/v1/athlete/' + part(a.id) + '/activity-hr-curves' + (a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
			query: {
				oldest: a.oldest,
				newest: a.newest,
				filters: asFilters(a.filters),
				secs: csv(a.secs),
				type: a.type,
			},
		}),
		'read',
	),
	'activities.searchFull': operation(
		z.strictObject({ id: segment, q: text, limit: number.optional() }),
		z.array(resultActivity),
		'Search for activities by name or tag, returns full activities.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/activities/search-full',
			method: 'GET',
			query: { q: a.q, limit: a.limit },
		}),
		'read',
	),
	'activities.search': operation(
		z.strictObject({ id: segment, q: text, limit: number.optional() }),
		z.array(resultActivitySearchResult),
		'Search for activities by name or tag, returns summary info.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/activities/search',
			method: 'GET',
			query: { q: a.q, limit: a.limit },
		}),
		'read',
	),
	'activities.searchForIntervals': operation(
		z.strictObject({
			id: segment,
			minSecs: number,
			maxSecs: number,
			minIntensity: number,
			maxIntensity: number,
			type: text.optional(),
			minReps: number.optional(),
			maxReps: number.optional(),
			limit: number.optional(),
		}),
		z.array(resultActivity),
		'Find activities with intervals matching duration and intensity.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/activities/interval-search',
			method: 'GET',
			query: {
				minSecs: a.minSecs,
				maxSecs: a.maxSecs,
				minIntensity: a.minIntensity,
				maxIntensity: a.maxIntensity,
				type: a.type,
				minReps: a.minReps,
				maxReps: a.maxReps,
				limit: a.limit,
			},
		}),
		'read',
	),
	'activities.downloadCsv': operation(
		z.strictObject({
			id: segment,
			oldest: text.optional(),
			newest: text.optional(),
		}),
		FileOutputSchema,
		'Download activities as CSV.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/activities.csv',
			method: 'GET',
			download: true,
			query: { oldest: a.oldest, newest: a.newest },
		}),
		'read',
	),
	'activities.listAround': operation(
		z.strictObject({
			id: segment,
			activity_id: identifier,
			route_id: identifier.optional(),
			limit: number.optional(),
		}),
		z.array(resultActivity),
		'List activities before and after another activity in closest first order.',
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/activities-around',
			method: 'GET',
			query: {
				activity_id: a.activity_id,
				route_id: a.route_id,
				limit: a.limit,
			},
		}),
		'read',
	),
	'sports.listPaceDistancesForSport': operation(
		z.strictObject({ athleteId: segment, id: segment }),
		resultPaceDistancesDTO,
		'List pace curve distances and best effort defaults for the sport.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.athleteId) +
				'/sport-settings/' +
				part(a.id) +
				'/pace_distances',
			method: 'GET',
		}),
		'read',
	),
	'sports.listMatchingActivities': operation(
		z.strictObject({
			athleteId: segment,
			id: segment,
			oldest: text.optional(),
			newest: text.optional(),
		}),
		z.array(resultActivitySearchResult),
		'List activities matching the settings.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.athleteId) +
				'/sport-settings/' +
				part(a.id) +
				'/matching-activities',
			method: 'GET',
			query: { oldest: a.oldest, newest: a.newest },
		}),
		'read',
	),
	'activities.getMany': operation(
		z.strictObject({
			athleteId: segment,
			ids: segment.array().min(1),
			intervals: bool.optional(),
		}),
		z.array(resultActivity),
		'Fetch multiple activities by id. Missing activities are ignored.',
		(a) => ({
			path:
				'/api/v1/athlete/' +
				part(a.athleteId) +
				'/activities/' +
				a.ids.map(part).join(','),
			method: 'GET',
			query: { intervals: a.intervals },
		}),
		'read',
	),
	'activities.getWeatherSummary': operation(
		z.strictObject({
			id: segment,
			start_index: number.optional(),
			end_index: number.optional(),
			descr_config: text.optional(),
		}),
		resultActivityWeatherSummary,
		'Get activity weather summary information.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/weather-summary',
			method: 'GET',
			query: {
				start_index: a.start_index,
				end_index: a.end_index,
				descr_config: a.descr_config,
			},
		}),
		'read',
	),
	'activities.getTimeAtHeartRate': operation(
		z.strictObject({ id: segment }),
		resultPlot,
		'Get activity time at heart rate data.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/time-at-hr',
			method: 'GET',
		}),
		'read',
	),
	'activities.getStreams': operation(
		z.strictObject({
			id: segment,
			ext: fileSuffix,
			types: identifier.array().optional(),
			includeDefaults: bool.optional(),
		}),
		z.union([z.array(resultActivityStream), FileOutputSchema]),
		'List streams for the activity.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/streams' + (a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
			query: { types: csv(a.types), includeDefaults: a.includeDefaults },
		}),
		'read',
	),
	'activities.getSftAnalysis': operation(
		z.strictObject({ id: segment }),
		resultSFTAnalysis,
		"Analyze the activity's sub-maximal fatigue test.",
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/sft-analysis',
			method: 'GET',
		}),
		'read',
	),
	'activities.getSegments': operation(
		z.strictObject({ id: segment }),
		z.array(resultIcuSegment),
		'Get activity segments.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/segments',
			method: 'GET',
		}),
		'read',
	),
	'activities.getPowerVsHr': operation(
		z.strictObject({ id: segment, ext: fileSuffix }),
		z.union([resultPowerVsHRPlot, FileOutputSchema]),
		'Get activity power vs heart rate data in JSON or CSV (use .csv ext) format.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/power-vs-hr' + (a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
		}),
		'read',
	),
	'activities.getPowerSpikeModel': operation(
		z.strictObject({ id: segment }),
		resultPowerModel,
		'Get activity power spike detection model.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/power-spike-model',
			method: 'GET',
		}),
		'read',
	),
	'activities.getPowerHistogram': operation(
		z.strictObject({ id: segment, bucketSize: number.optional() }),
		z.array(resultBucket),
		'Get activity power histogram.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/power-histogram',
			method: 'GET',
			query: { bucketSize: a.bucketSize },
		}),
		'read',
	),
	'activities.getPowerCurve': operation(
		z.strictObject({
			id: segment,
			ext: fileSuffix,
			fatigue: text.optional(),
			fields: identifier.array().optional(),
		}),
		z.union([resultPowerCurve, FileOutputSchema]),
		'Get activity power curve in JSON or CSV (use .csv ext) format.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/power-curve' + (a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
			query: { fatigue: a.fatigue, fields: csv(a.fields) },
		}),
		'read',
	),
	'activities.listSingleActivityPowerCurves': operation(
		z.strictObject({
			id: segment,
			ext: fileSuffix,
			types: identifier.array().optional(),
			fatigue: identifier.array().optional(),
		}),
		z.union([z.array(resultPowerCurve), FileOutputSchema]),
		'Get activity power curves for one or more streams in JSON or CSV (use .csv ext) format.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/power-curves' + (a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
			query: { types: csv(a.types), fatigue: csv(a.fatigue) },
		}),
		'read',
	),
	'activities.getPaceHistogram': operation(
		z.strictObject({ id: segment }),
		z.array(resultBucket),
		'Get activity pace histogram.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/pace-histogram',
			method: 'GET',
		}),
		'read',
	),
	'activities.getPaceCurve': operation(
		z.strictObject({
			id: segment,
			gap: bool.optional(),
			ext: fileSuffix,
			fields: identifier.array().optional(),
		}),
		z.union([resultPaceCurve, FileOutputSchema]),
		'Get activity pace curve in JSON or CSV (use .csv ext) format.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/pace-curve' + (a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
			query: { gap: a.gap, fields: csv(a.fields) },
		}),
		'read',
	),
	'activities.getMap': operation(
		z.strictObject({
			id: segment,
			bounds: numberValue.array().optional(),
			boundsOnly: bool.optional(),
			weather: bool.optional(),
		}),
		resultMapData,
		'Get activity map data.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/map',
			method: 'GET',
			query: {
				bounds: csv(a.bounds),
				boundsOnly: a.boundsOnly,
				weather: a.weather,
			},
		}),
		'read',
	),
	'activities.getIntervalStats': operation(
		z.strictObject({ id: segment, start_index: number, end_index: number }),
		resultInterval,
		'Return interval like stats for part of the activity.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/interval-stats',
			method: 'GET',
			query: { start_index: a.start_index, end_index: a.end_index },
		}),
		'read',
	),
	'activities.getHrTrainingLoadModel': operation(
		z.strictObject({ id: segment }),
		resultHRLoadModel,
		'Get activity heart rate training load model.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/hr-load-model',
			method: 'GET',
		}),
		'read',
	),
	'activities.getHrHistogram': operation(
		z.strictObject({ id: segment, bucketSize: number.optional() }),
		z.array(resultBucket),
		'Get activity heart rate histogram.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/hr-histogram',
			method: 'GET',
			query: { bucketSize: a.bucketSize },
		}),
		'read',
	),
	'activities.getHrCurve': operation(
		z.strictObject({
			id: segment,
			ext: fileSuffix,
			fields: identifier.array().optional(),
		}),
		z.union([resultHRCurve, FileOutputSchema]),
		'Get activity heart rate curve in JSON or CSV (use .csv ext) format.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/hr-curve' + (a.ext ?? ''),
			method: 'GET',
			download: a.ext === '.csv',
			query: { fields: csv(a.fields) },
		}),
		'read',
	),
	'activities.downloadGpxFile': operation(
		z.strictObject({
			id: segment,
			power: bool.optional(),
			hr: bool.optional(),
		}),
		FileOutputSchema,
		'Download Intervals.icu generated activity gpx file.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/gpx-file',
			method: 'GET',
			download: true,
			query: { power: a.power, hr: a.hr },
		}),
		'read',
	),
	'activities.getGapHistogram': operation(
		z.strictObject({ id: segment }),
		z.array(resultBucket),
		'Get activity gradient adjusted pace histogram.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/gap-histogram',
			method: 'GET',
		}),
		'read',
	),
	'activities.downloadFitFile': operation(
		z.strictObject({
			id: segment,
			power: bool.optional(),
			hr: bool.optional(),
		}),
		FileOutputSchema,
		'Download Intervals.icu generated activity fit file.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/fit-file',
			method: 'GET',
			download: true,
			query: { power: a.power, hr: a.hr },
		}),
		'read',
	),
	'activities.findBestEfforts': operation(
		z.strictObject({
			id: segment,
			stream: text,
			duration: number.optional(),
			distance: number.optional(),
			count: number.optional(),
			minValue: number.optional(),
			excludeIntervals: bool.optional(),
			startIndex: number.optional(),
			endIndex: number.optional(),
		}),
		resultBestEfforts,
		'Find best efforts in the activity.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/best-efforts',
			method: 'GET',
			query: {
				stream: a.stream,
				duration: a.duration,
				distance: a.distance,
				count: a.count,
				minValue: a.minValue,
				excludeIntervals: a.excludeIntervals,
				startIndex: a.startIndex,
				endIndex: a.endIndex,
			},
		}),
		'read',
	),
	'events.list': operation(
		z.strictObject({
			id: segment,
			format: fileSuffix,
			oldest: text.optional(),
			newest: text.optional(),
			category: identifier.array().optional(),
			limit: number.optional(),
			calendar_id: identifier.optional(),
			ext: text.optional(),
			powerRange: number.optional(),
			hrRange: number.optional(),
			paceRange: number.optional(),
			locale: text.optional(),
			resolve: bool.optional(),
			fields: identifier.array().optional(),
		}),
		z.union([z.array(resultEvent), FileOutputSchema]),
		"List events (planned workouts, notes etc.) on the athlete's calendar, add .csv for CSV output.",
		(a) => ({
			path: '/api/v1/athlete/' + part(a.id) + '/events' + (a.format ?? ''),
			method: 'GET',
			download: a.format === '.csv',
			query: {
				oldest: a.oldest,
				newest: a.newest,
				category: csv(a.category),
				limit: a.limit,
				calendar_id: a.calendar_id,
				ext: a.ext,
				powerRange: a.powerRange,
				hrRange: a.hrRange,
				paceRange: a.paceRange,
				locale: a.locale,
				resolve: a.resolve,
				fields: csv(a.fields),
			},
		}),
		'read',
	),
	'connection.disconnectApp': operation(
		z.strictObject({}),
		z.null(),
		'Disconnect the athlete from the app matching the bearer token.',
		(a) => ({ path: '/api/v1/disconnect-app', method: 'DELETE', empty: true }),
		'destructive',
	),
	'activities.deleteTombstone': operation(
		z.strictObject({ id: segment }),
		z.null(),
		'Delete an activity tombstone.',
		(a) => ({
			path: '/api/v1/activity/' + part(a.id) + '/tombstone',
			method: 'DELETE',
			empty: true,
		}),
		'destructive',
	),
};
export const intervalsicuEndpoints = {
	chats: {
		markSeen: operations['chats.markSeen'].endpoint,
		updateMessage: operations['chats.updateMessage'].endpoint,
		deleteMessage: operations['chats.deleteMessage'].endpoint,
		setBlocked: operations['chats.setBlocked'].endpoint,
		sendMessage: operations['chats.sendMessage'].endpoint,
		listActivityMessages: operations['chats.listActivityMessages'].endpoint,
		sendActivityMessage: operations['chats.sendActivityMessage'].endpoint,
		listMessages: operations['chats.listMessages'].endpoint,
		get: operations['chats.get'].endpoint,
		listGroups: operations['chats.listGroups'].endpoint,
		list: operations['chats.list'].endpoint,
	},
	library: {
		getWorkout: operations['library.getWorkout'].endpoint,
		updateWorkout: operations['library.updateWorkout'].endpoint,
		changeWorkoutVisibility:
			operations['library.changeWorkoutVisibility'].endpoint,
		deleteWorkout: operations['library.deleteWorkout'].endpoint,
		listFolderWorkouts: operations['library.listFolderWorkouts'].endpoint,
		updatePlanWorkouts: operations['library.updatePlanWorkouts'].endpoint,
		listFolderSharedWith: operations['library.listFolderSharedWith'].endpoint,
		updateFolderSharedWith:
			operations['library.updateFolderSharedWith'].endpoint,
		updateFolder: operations['library.updateFolder'].endpoint,
		deleteFolder: operations['library.deleteFolder'].endpoint,
		applyCurrentPlanChanges:
			operations['library.applyCurrentPlanChanges'].endpoint,
		downloadWorkout: operations['library.downloadWorkout'].endpoint,
		createWorkouts: operations['library.createWorkouts'].endpoint,
		listWorkouts: operations['library.listWorkouts'].endpoint,
		createWorkout: operations['library.createWorkout'].endpoint,
		shareFolderWithMe: operations['library.shareFolderWithMe'].endpoint,
		importWorkoutFile: operations['library.importWorkoutFile'].endpoint,
		listFolders: operations['library.listFolders'].endpoint,
		createFolder: operations['library.createFolder'].endpoint,
		createSharedFolder: operations['library.createSharedFolder'].endpoint,
		duplicateWorkouts: operations['library.duplicateWorkouts'].endpoint,
		downloadWorkoutForAthlete:
			operations['library.downloadWorkoutForAthlete'].endpoint,
		searchForFolders: operations['library.searchForFolders'].endpoint,
		listWorkoutTags: operations['library.listWorkoutTags'].endpoint,
	},
	wellness: {
		get: operations['wellness.get'].endpoint,
		update: operations['wellness.update'].endpoint,
		updateBulk: operations['wellness.updateBulk'].endpoint,
		uploadCsv: operations['wellness.uploadCsv'].endpoint,
		list: operations['wellness.list'].endpoint,
	},
	weather: {
		getConfig: operations['weather.getConfig'].endpoint,
		updateConfig: operations['weather.updateConfig'].endpoint,
		getForecast: operations['weather.getForecast'].endpoint,
	},
	athletes: {
		getTrainingPlan: operations['athletes.getTrainingPlan'].endpoint,
		updatePlan: operations['athletes.updatePlan'].endpoint,
		get: operations['athletes.get'].endpoint,
		update: operations['athletes.update'].endpoint,
		updatePlans: operations['athletes.updatePlans'].endpoint,
		list: operations['athletes.list'].endpoint,
		getTotals: operations['athletes.getTotals'].endpoint,
		getDeviceSettings: operations['athletes.getDeviceSettings'].endpoint,
		getProfile: operations['athletes.getProfile'].endpoint,
		getConnections: operations['athletes.getConnections'].endpoint,
		getSummary: operations['athletes.getSummary'].endpoint,
	},
	routes: {
		get: operations['routes.get'].endpoint,
		update: operations['routes.update'].endpoint,
		checkMerge: operations['routes.checkMerge'].endpoint,
		list: operations['routes.list'].endpoint,
	},
	gear: {
		updateReminder: operations['gear.updateReminder'].endpoint,
		deleteReminder: operations['gear.deleteReminder'].endpoint,
		update: operations['gear.update'].endpoint,
		delete: operations['gear.delete'].endpoint,
		replace: operations['gear.replace'].endpoint,
		createReminder: operations['gear.createReminder'].endpoint,
		create: operations['gear.create'].endpoint,
		list: operations['gear.list'].endpoint,
		calculateUsage: operations['gear.calculateUsage'].endpoint,
	},
	events: {
		get: operations['events.get'].endpoint,
		update: operations['events.update'].endpoint,
		changeEventVisibility: operations['events.changeEventVisibility'].endpoint,
		delete: operations['events.delete'].endpoint,
		deleteMany: operations['events.deleteMany'].endpoint,
		updateRange: operations['events.updateRange'].endpoint,
		create: operations['events.create'].endpoint,
		upsertEvent: operations['events.upsertEvent'].endpoint,
		deleteRange: operations['events.deleteRange'].endpoint,
		markDone: operations['events.markDone'].endpoint,
		createMany: operations['events.createMany'].endpoint,
		applyPlan: operations['events.applyPlan'].endpoint,
		duplicate: operations['events.duplicate'].endpoint,
		downloadWorkouts: operations['events.downloadWorkouts'].endpoint,
		listFitnessModelEvents:
			operations['events.listFitnessModelEvents'].endpoint,
		downloadWorkout: operations['events.downloadWorkout'].endpoint,
		listTags: operations['events.listTags'].endpoint,
		list: operations['events.list'].endpoint,
	},
	customItems: {
		get: operations['customItems.get'].endpoint,
		update: operations['customItems.update'].endpoint,
		delete: operations['customItems.delete'].endpoint,
		reorder: operations['customItems.reorder'].endpoint,
		uploadImage: operations['customItems.uploadImage'].endpoint,
		list: operations['customItems.list'].endpoint,
		create: operations['customItems.create'].endpoint,
		createSharedItem: operations['customItems.createSharedItem'].endpoint,
	},
	sports: {
		get: operations['sports.get'].endpoint,
		update: operations['sports.update'].endpoint,
		delete: operations['sports.delete'].endpoint,
		list: operations['sports.list'].endpoint,
		updateMany: operations['sports.updateMany'].endpoint,
		create: operations['sports.create'].endpoint,
		listPaceDistances: operations['sports.listPaceDistances'].endpoint,
		listPaceDistancesForSport:
			operations['sports.listPaceDistancesForSport'].endpoint,
		listMatchingActivities:
			operations['sports.listMatchingActivities'].endpoint,
	},
	activities: {
		uploadStreamsCsv: operations['activities.uploadStreamsCsv'].endpoint,
		updateStreams: operations['activities.updateStreams'].endpoint,
		splitInterval: operations['activities.splitInterval'].endpoint,
		updateInterval: operations['activities.updateInterval'].endpoint,
		getIntervals: operations['activities.getIntervals'].endpoint,
		updateIntervals: operations['activities.updateIntervals'].endpoint,
		replaceIntervals: operations['activities.replaceIntervals'].endpoint,
		deleteIntervals: operations['activities.deleteIntervals'].endpoint,
		get: operations['activities.get'].endpoint,
		update: operations['activities.update'].endpoint,
		delete: operations['activities.delete'].endpoint,
		downloadFitFiles: operations['activities.downloadFitFiles'].endpoint,
		createManualBatch: operations['activities.createManualBatch'].endpoint,
		createManual: operations['activities.createManual'].endpoint,
		list: operations['activities.list'].endpoint,
		upload: operations['activities.upload'].endpoint,
		downloadFile: operations['activities.downloadFile'].endpoint,
		replaceFile: operations['activities.replaceFile'].endpoint,
		getPowerHrCurve: operations['activities.getPowerHrCurve'].endpoint,
		listAthletePowerCurves:
			operations['activities.listAthletePowerCurves'].endpoint,
		listAthletePaceCurves:
			operations['activities.listAthletePaceCurves'].endpoint,
		getAthleteMmpModel: operations['activities.getAthleteMmpModel'].endpoint,
		listAthleteHrCurves: operations['activities.listAthleteHrCurves'].endpoint,
		listTags: operations['activities.listTags'].endpoint,
		listPowerCurves: operations['activities.listPowerCurves'].endpoint,
		listPaceCurves: operations['activities.listPaceCurves'].endpoint,
		listHrCurves: operations['activities.listHrCurves'].endpoint,
		searchFull: operations['activities.searchFull'].endpoint,
		search: operations['activities.search'].endpoint,
		searchForIntervals: operations['activities.searchForIntervals'].endpoint,
		downloadCsv: operations['activities.downloadCsv'].endpoint,
		listAround: operations['activities.listAround'].endpoint,
		getMany: operations['activities.getMany'].endpoint,
		getWeatherSummary: operations['activities.getWeatherSummary'].endpoint,
		getTimeAtHeartRate: operations['activities.getTimeAtHeartRate'].endpoint,
		getStreams: operations['activities.getStreams'].endpoint,
		getSftAnalysis: operations['activities.getSftAnalysis'].endpoint,
		getSegments: operations['activities.getSegments'].endpoint,
		getPowerVsHr: operations['activities.getPowerVsHr'].endpoint,
		getPowerSpikeModel: operations['activities.getPowerSpikeModel'].endpoint,
		getPowerHistogram: operations['activities.getPowerHistogram'].endpoint,
		getPowerCurve: operations['activities.getPowerCurve'].endpoint,
		listSingleActivityPowerCurves:
			operations['activities.listSingleActivityPowerCurves'].endpoint,
		getPaceHistogram: operations['activities.getPaceHistogram'].endpoint,
		getPaceCurve: operations['activities.getPaceCurve'].endpoint,
		getMap: operations['activities.getMap'].endpoint,
		getIntervalStats: operations['activities.getIntervalStats'].endpoint,
		getHrTrainingLoadModel:
			operations['activities.getHrTrainingLoadModel'].endpoint,
		getHrHistogram: operations['activities.getHrHistogram'].endpoint,
		getHrCurve: operations['activities.getHrCurve'].endpoint,
		downloadGpxFile: operations['activities.downloadGpxFile'].endpoint,
		getGapHistogram: operations['activities.getGapHistogram'].endpoint,
		downloadFitFile: operations['activities.downloadFitFile'].endpoint,
		findBestEfforts: operations['activities.findBestEfforts'].endpoint,
		deleteTombstone: operations['activities.deleteTombstone'].endpoint,
	},
	sharedEvents: { get: operations['sharedEvents.get'].endpoint },
	connection: {
		disconnectApp: operations['connection.disconnectApp'].endpoint,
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
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const intervalsicuEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const intervalsicuEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const intervalsicuEndpointInputSchemas = project('input');
export const intervalsicuEndpointOutputSchemas = project('output');
