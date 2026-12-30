// Derived from https://cloud.ouraring.com/v2/static/json/openapi-1.44.json
import { z } from 'zod';

export const PublicActivityContributors = z.looseObject({
	meet_daily_targets: z.number().nullable().optional(),
	move_every_hour: z.number().nullable().optional(),
	recovery_time: z.number().nullable().optional(),
	stay_active: z.number().nullable().optional(),
	training_frequency: z.number().nullable().optional(),
	training_volume: z.number().nullable().optional(),
});

export const ISODate = z.string();

export const SampleValues = z.array(z.number().nullable());

export const LocalizedDateTime = z.string();

export const PublicSample = z.looseObject({
	interval: z.number(),
	items: SampleValues,
	timestamp: LocalizedDateTime,
});

export const PublicDailyActivity = z.looseObject({
	id: z.string(),
	active_calories: z.number(),
	average_met_minutes: z.number(),
	class_5_min: z.string().nullable().optional(),
	contributors: PublicActivityContributors,
	day: ISODate,
	equivalent_walking_distance: z.number(),
	high_activity_met_minutes: z.number(),
	high_activity_time: z.number(),
	inactivity_alerts: z.number(),
	low_activity_met_minutes: z.number(),
	low_activity_time: z.number(),
	medium_activity_met_minutes: z.number(),
	medium_activity_time: z.number(),
	met: PublicSample,
	meters_to_target: z.number(),
	non_wear_time: z.number(),
	resting_time: z.number(),
	score: z.number().nullable().optional(),
	sedentary_met_minutes: z.number(),
	sedentary_time: z.number(),
	steps: z.number(),
	target_calories: z.number(),
	target_meters: z.number(),
	timestamp: LocalizedDateTime,
	total_calories: z.number(),
});

export const PublicCardiovascularAgeVersion = z.enum(['v1', 'v2']);

export const PublicDailyCardiovascularAge = z.looseObject({
	id: z.string(),
	day: ISODate,
	pulse_wave_velocity: z.number().nullable().optional(),
	vascular_age: z.number().nullable().optional(),
	version: PublicCardiovascularAgeVersion.nullable().optional(),
});

export const PublicReadinessContributors = z.looseObject({
	activity_balance: z.number().nullable().optional(),
	body_temperature: z.number().nullable().optional(),
	hrv_balance: z.number().nullable().optional(),
	previous_day_activity: z.number().nullable().optional(),
	previous_night: z.number().nullable().optional(),
	recovery_index: z.number().nullable().optional(),
	resting_heart_rate: z.number().nullable().optional(),
	sleep_balance: z.number().nullable().optional(),
	sleep_regularity: z.number().nullable().optional(),
});

export const PublicDailyReadiness = z.looseObject({
	id: z.string(),
	contributors: PublicReadinessContributors,
	day: ISODate,
	score: z.number().nullable().optional(),
	temperature_deviation: z.number().nullable().optional(),
	temperature_trend_deviation: z.number().nullable().optional(),
	timestamp: LocalizedDateTime,
});

export const ResilienceContributors = z.looseObject({
	sleep_recovery: z.number(),
	daytime_recovery: z.number(),
	stress: z.number(),
});

export const LongTermResilienceLevel = z.enum([
	'limited',
	'adequate',
	'solid',
	'strong',
	'exceptional',
]);

export const DailyResilienceModel = z.looseObject({
	id: z.string(),
	day: z.string(),
	contributors: ResilienceContributors,
	level: LongTermResilienceLevel,
});

export const PublicSleepContributors = z.looseObject({
	deep_sleep: z.number().nullable().optional(),
	efficiency: z.number().nullable().optional(),
	latency: z.number().nullable().optional(),
	rem_sleep: z.number().nullable().optional(),
	restfulness: z.number().nullable().optional(),
	timing: z.number().nullable().optional(),
	total_sleep: z.number().nullable().optional(),
});

export const PublicDailySleep = z.looseObject({
	id: z.string(),
	contributors: PublicSleepContributors,
	day: ISODate,
	score: z.number().nullable().optional(),
	timestamp: LocalizedDateTime,
});

export const PublicSpo2AggregatedValues = z.looseObject({
	average: z.number(),
});

export const PublicDailySpO2 = z.looseObject({
	id: z.string(),
	breathing_disturbance_index: z.number().nullable().optional(),
	day: ISODate,
	spo2_percentage: PublicSpo2AggregatedValues.nullable().optional(),
});

export const PublicDailyStressSummary = z.enum([
	'restored',
	'normal',
	'stressful',
]);

export const PublicDailyStress = z.looseObject({
	id: z.string(),
	day: ISODate,
	day_summary: PublicDailyStressSummary.nullable().optional(),
	recovery_high: z.number().nullable().optional(),
	stress_high: z.number().nullable().optional(),
});

export const LocalDateTime = z.string();

export const EnhancedTagModel = z.looseObject({
	id: z.string(),
	tag_type_code: z.string().nullable().optional(),
	start_time: LocalDateTime,
	end_time: LocalDateTime.nullable().optional(),
	start_day: z.string(),
	end_day: z.string().nullable().optional(),
	comment: z.string().nullable().optional(),
	custom_name: z.string().nullable().optional(),
});

export const UtcDateTime = z.string();

export const PublicHeartRateSource = z.enum([
	'awake',
	'workout',
	'rest',
	'sleep',
	'live',
	'session',
]);

export const PublicHeartRateRow = z.looseObject({
	timestamp: UtcDateTime,
	timestamp_unix: z.number(),
	bpm: z.number(),
	source: PublicHeartRateSource,
});

export const PublicRestModeEpisode = z.looseObject({
	tags: z.array(z.string()),
	timestamp: LocalizedDateTime,
});

export const PublicRestModePeriod = z.looseObject({
	id: z.string(),
	end_day: ISODate.nullable().optional(),
	end_time: LocalizedDateTime.nullable().optional(),
	episodes: z.array(PublicRestModeEpisode),
	start_day: ISODate,
	start_time: LocalizedDateTime.nullable().optional(),
});

export const PublicRingBatteryLevelRow = z.looseObject({
	timestamp: UtcDateTime,
	timestamp_unix: z.number(),
	charging: z.boolean().nullable().optional(),
	in_charger: z.boolean().nullable().optional(),
	level: z.number(),
});

export const PublicRingColor = z.enum([
	'brushed_silver',
	'glossy_black',
	'glossy_gold',
	'glossy_white',
	'gucci',
	'matt_gold',
	'rose',
	'silver',
	'stealth_black',
	'titanium',
	'titanium_and_gold',
	'cloud',
	'petal',
	'midnight',
	'tide',
	'deep_rose',
]);

export const PublicRingDesign = z.enum([
	'heritage',
	'balance',
	'balance_diamond',
	'horizon',
	'ceramic',
]);

export const PublicRingHardwareType = z.enum([
	'gen1',
	'gen2',
	'gen2m',
	'gen3',
	'gen4',
	'or5',
]);

export const PublicRingConfiguration = z.looseObject({
	id: z.string(),
	color: PublicRingColor.nullable().optional(),
	design: PublicRingDesign.nullable().optional(),
	firmware_version: z.string().nullable().optional(),
	hardware_type: PublicRingHardwareType.nullable().optional(),
	set_up_at: UtcDateTime.nullable().optional(),
	size: z.number().nullable().optional(),
});

export const PublicMomentMood = z.enum([
	'bad',
	'worse',
	'same',
	'good',
	'great',
]);

export const PublicMomentType = z.enum([
	'breathing',
	'meditation',
	'nap',
	'relaxation',
	'rest',
	'body_status',
]);

export const PublicSession = z.looseObject({
	id: z.string(),
	day: ISODate,
	end_datetime: LocalizedDateTime,
	heart_rate: PublicSample.nullable().optional(),
	heart_rate_variability: PublicSample.nullable().optional(),
	mood: PublicMomentMood.nullable().optional(),
	motion_count: PublicSample.nullable().optional(),
	start_datetime: LocalizedDateTime,
	type: PublicMomentType,
});

export const PublicReadiness = z.looseObject({
	contributors: PublicReadinessContributors,
	score: z.number().nullable().optional(),
	temperature_deviation: z.number().nullable().optional(),
	temperature_trend_deviation: z.number().nullable().optional(),
});

export const PublicSleepAlgorithmVersion = z.enum(['v1', 'v2']);

export const PublicSleepAnalysisReason = z.enum([
	'foreground_sleep_analysis',
	'bedtime_edit',
	'background_sleep_analysis',
	'background_created_foreground_updated',
]);

export const PublicSleepType = z.enum([
	'deleted',
	'sleep',
	'long_sleep',
	'late_nap',
	'rest',
]);

export const PublicModifiedSleepModel = z.looseObject({
	id: z.string(),
	average_breath: z.number().nullable().optional(),
	average_heart_rate: z.number().nullable().optional(),
	average_hrv: z.number().nullable().optional(),
	awake_time: z.number().nullable().optional(),
	bedtime_end: LocalizedDateTime,
	bedtime_start: LocalizedDateTime,
	day: ISODate,
	deep_sleep_duration: z.number().nullable().optional(),
	efficiency: z.number().nullable().optional(),
	heart_rate: PublicSample.nullable().optional(),
	hrv: PublicSample.nullable().optional(),
	latency: z.number().nullable().optional(),
	light_sleep_duration: z.number().nullable().optional(),
	low_battery_alert: z.boolean(),
	lowest_heart_rate: z.number().nullable().optional(),
	movement_30_sec: z.string().nullable().optional(),
	period: z.number(),
	readiness: PublicReadiness.nullable().optional(),
	readiness_score_delta: z.number().nullable().optional(),
	rem_sleep_duration: z.number().nullable().optional(),
	restless_periods: z.number().nullable().optional(),
	sleep_algorithm_version: PublicSleepAlgorithmVersion.nullable().optional(),
	sleep_analysis_reason: PublicSleepAnalysisReason.nullable().optional(),
	sleep_phase_30_sec: z.string().nullable().optional(),
	sleep_phase_5_min: z.string().nullable().optional(),
	sleep_score_delta: z.number().nullable().optional(),
	time_in_bed: z.number(),
	total_sleep_duration: z.number().nullable().optional(),
	type: PublicSleepType.nullable().optional(),
	ring_id: z.string().nullable().optional(),
	app_sleep_phase_5_min: z.string().nullable().optional(),
});

export const PublicSleepTimeWindow = z.looseObject({
	day_tz: z.number(),
	end_offset: z.number(),
	start_offset: z.number(),
});

export const PublicSleepTimeRecommendation = z.enum([
	'improve_efficiency',
	'earlier_bedtime',
	'later_bedtime',
	'earlier_wake_up_time',
	'later_wake_up_time',
	'follow_optimal_bedtime',
]);

export const PublicSleepTimeStatus = z.enum([
	'not_enough_nights',
	'not_enough_recent_nights',
	'bad_sleep_quality',
	'only_recommended_found',
	'optimal_found',
]);

export const PublicSleepTime = z.looseObject({
	id: z.string(),
	day: ISODate,
	optimal_bedtime: PublicSleepTimeWindow.nullable().optional(),
	recommendation: PublicSleepTimeRecommendation.nullable().optional(),
	status: PublicSleepTimeStatus.nullable().optional(),
});

export const TagModel = z.looseObject({
	id: z.string(),
	day: z.string(),
	text: z.string().nullable(),
	timestamp: LocalDateTime,
	tags: z.array(z.string()),
});

export const PublicVO2Max = z.looseObject({
	id: z.string(),
	day: ISODate,
	timestamp: LocalizedDateTime,
	vo2_max: z.number(),
});

export const PublicWorkoutIntensity = z.enum(['easy', 'moderate', 'hard']);

export const PublicWorkoutSource = z.enum([
	'manual',
	'autodetected',
	'confirmed',
	'workout_heart_rate',
	'live_third_party_heart_rate',
	'live_oura_heart_rate',
]);

export const PublicWorkout = z.looseObject({
	id: z.string(),
	activity: z.string(),
	calories: z.number().nullable().optional(),
	day: ISODate,
	distance: z.number().nullable().optional(),
	end_datetime: LocalizedDateTime,
	intensity: PublicWorkoutIntensity,
	label: z.string().nullable().optional(),
	source: PublicWorkoutSource,
	start_datetime: LocalizedDateTime,
});

export const PersonalInfoResponse = z.looseObject({
	id: z.string(),
	age: z.number().nullable().optional(),
	weight: z.number().nullable().optional(),
	height: z.number().nullable().optional(),
	biological_sex: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
});

export const WebhookOperation = z.enum(['create', 'update', 'delete']);

export const ExtApiV2DataType = z.enum([
	'tag',
	'enhanced_tag',
	'workout',
	'session',
	'sleep',
	'daily_sleep',
	'daily_readiness',
	'daily_activity',
	'daily_spo2',
	'sleep_time',
	'rest_mode_period',
	'ring_configuration',
	'daily_stress',
	'daily_cardiovascular_age',
	'daily_resilience',
	'vo2_max',
]);

export const WebhookSubscriptionModel = z.looseObject({
	id: z.string(),
	callback_url: z.string(),
	event_type: WebhookOperation,
	data_type: ExtApiV2DataType,
	expiration_time: z.string(),
});
