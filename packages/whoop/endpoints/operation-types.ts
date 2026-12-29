// Generated from WHOOP's OpenAPI spec (https://api.prod.whoop.com/developer/doc/openapi.json, version v2 (spec info has no version; fetched 2026-12-10),
// fetched 2026-12-10); whoop-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request body fields in one object. Outputs
// make every declared field optional and nullable; zod keeps fields the spec does not
// list. Regenerate rather than edit.

export type WhoopJsonValue =
	| null
	| boolean
	| number
	| string
	| WhoopJsonValue[]
	| { [key: string]: WhoopJsonValue | undefined };

export const WHOOP_OPERATION_IDS = [
	'activityIds.getV2',
	'cycles.get',
	'cycles.list',
	'cycles.getSleep',
	'recoveries.list',
	'recoveries.getForCycle',
	'sleeps.get',
	'sleeps.list',
	'bodyMeasurements.get',
	'profile.get',
	'access.revoke',
	'workouts.get',
	'workouts.list',
] as const;

/**
 * An empty 2xx answer (Y105: a day with no data), or the documented 204 with its reason.
 */
export type WhoopNoData = { noData: true; status?: number; reason?: string };

/** A documented answer, or no data; the answer's fields read as undefined on the no-data side. */
export type WhoopOrNoData<T> = T extends readonly unknown[]
	? T | WhoopNoData
	:
			| T
			| (WhoopNoData & {
					[K in Exclude<keyof T, keyof WhoopNoData>]?: undefined;
			  });

/**
 * A write WHOOP accepted (2xx) whose answer isn't the documented shape: no
 * body, a body on a route documented without one, or a body the output schema
 * refused (`schemaMismatch` says how). The write still happened (Y90).
 */
export type WhoopLandedWrite =
	| { success: true; status: number; body?: WhoopJsonValue }
	| { status: number; body: WhoopJsonValue; schemaMismatch: string };

export type WhoopOperationId = (typeof WHOOP_OPERATION_IDS)[number];

export type WhoopActivityIdMappingResponse = {
	/** V2 Unique identifier for the activity */
	v2_activity_id?: string | null;
};

/** The collection of records in this page. */
export type WhoopCycle = {
	/** Unique identifier for the physiological cycle */
	id?: number | null;
	/** The WHOOP User for the physiological cycle */
	user_id?: number | null;
	/** The time the cycle was recorded in WHOOP */
	created_at?: string | null;
	/** The time the cycle was last updated in WHOOP */
	updated_at?: string | null;
	/** Start time bound of the cycle */
	start?: string | null;
	/** End time bound of the cycle. If not present, the user is currently in this cycle */
	end?: string | null;
	/** The user's timezone offset at the time the cycle was recorded. Follows format for Time Zone Designator (TZD) - '+hh:mm', '-hh:mm', or 'Z'. */
	timezone_offset?: string | null;
	/** `SCORED` means the cycle was scored and the measurement values will be present. `PENDING_SCORE` means WHOOP is currently evaluating the cycle. `UNSCORABLE` means this activity could not be scored for some reason - commonly because there is not enough user metric data for the time range. */
	score_state?: string | null;
	score?: WhoopCycleScore | null;
	/** Total number of steps taken during the cycle. Null when no step data exists for the cycle (e.g. the device was not worn for the full cycle). */
	step_count?: number | null;
};

/** WHOOP's measurements and evaluation of the cycle. Only present if the score state is `SCORED` */
export type WhoopCycleScore = {
	/** WHOOP metric of the cardiovascular load - the level of strain on the user's cardiovascular system based on the user's heart rate during the cycle. Strain is scored on a scale from 0 to 21. */
	strain?: number | null;
	/** Kilojoules the user expended during the cycle. */
	kilojoule?: number | null;
	/** The user's average heart rate during the cycle. */
	average_heart_rate?: number | null;
	/** The user's max heart rate during the cycle. */
	max_heart_rate?: number | null;
};

export type WhoopPaginatedCycleResponse = {
	/** The collection of records in this page. */
	records?: Array<WhoopCycle> | null;
	/** A token that can be used on the next request to access the next page of records. If the token is not present, there are no more records in the collection. */
	next_token?: string | null;
};

export type WhoopPaginatedSleepResponse = {
	/** The collection of records in this page. */
	records?: Array<WhoopSleep> | null;
	/** A token that can be used on the next request to access the next page of records. If the token is not present, there are no more records in the collection. */
	next_token?: string | null;
};

export type WhoopRecovery = {
	/** The Recovery represents how recovered the user is for this physiological cycle */
	cycle_id?: number | null;
	/** ID of the Sleep associated with the Recovery */
	sleep_id?: string | null;
	/** The WHOOP User for the recovery */
	user_id?: number | null;
	/** The time the recovery was recorded in WHOOP */
	created_at?: string | null;
	/** The time the recovery was last updated in WHOOP */
	updated_at?: string | null;
	/** `SCORED` means the recovery was scored and the measurement values will be present. `PENDING_SCORE` means WHOOP is currently evaluating the cycle. `UNSCORABLE` means this activity could not be scored for some reason - commonly because there is not enough user metric data for the time range. */
	score_state?: string | null;
	score?: WhoopRecoveryScore | null;
};

/** Paginated collection of recovery activities with next token for pagination */
export type WhoopRecoveryCollection = {
	/** The collection of records in this page. */
	records?: Array<WhoopRecovery> | null;
	/** A token that can be used on the next request to access the next page of records. If the token is not present, there are no more records in the collection. */
	next_token?: string | null;
};

/** WHOOP's measurements and evaluation of the recovery. Only present if the Recovery State is `SCORED` */
export type WhoopRecoveryScore = {
	/** True if the user is still calibrating and not enough data is available in WHOOP to provide an accurate recovery. */
	user_calibrating?: boolean | null;
	/** Percentage (0-100%) that reflects how well prepared the user's body is to take on Strain. The Recovery score is a measure of the user body's "return to baseline" after a stressor. */
	recovery_score?: number | null;
	/** The user's resting heart rate. */
	resting_heart_rate?: number | null;
	/** The user's Heart Rate Variability measured using Root Mean Square of Successive Differences (RMSSD), in milliseconds. */
	hrv_rmssd_milli?: number | null;
	/** The percentage of oxygen in the user's blood. Only present if the user is on 4.0 or greater. */
	spo2_percentage?: number | null;
	/** The user's skin temperature, in Celsius. Only present if the user is on 4.0 or greater. */
	skin_temp_celsius?: number | null;
};

/** The collection of records in this page. */
export type WhoopSleep = {
	/** Unique identifier for the sleep activity */
	id?: string | null;
	/** Unique identifier for the cycle this sleep belongs to */
	cycle_id?: number | null;
	/** Previous generation identifier for the activity. Will not exist past 09/01/2025 */
	v1_id?: number | null;
	/** The WHOOP User who performed the sleep activity */
	user_id?: number | null;
	/** The time the sleep activity was recorded in WHOOP */
	created_at?: string | null;
	/** The time the sleep activity was last updated in WHOOP */
	updated_at?: string | null;
	/** Start time bound of the sleep */
	start?: string | null;
	/** End time bound of the sleep */
	end?: string | null;
	/** The user's timezone offset at the time the sleep was recorded. Follows format for Time Zone Designator (TZD) - '+hh:mm', '-hh:mm', or 'Z'. */
	timezone_offset?: string | null;
	/** If true, this sleep activity was a nap for the user */
	nap?: boolean | null;
	/** `SCORED` means the sleep activity was scored and the measurement values will be present. `PENDING_SCORE` means WHOOP is currently evaluating the sleep activity. `UNSCORABLE` means this activity could not be scored for some reason - commonly because there is not enough user metric data for the… */
	score_state?: string | null;
	score?: WhoopSleepScore | null;
};

/** Breakdown of the amount of sleep a user needed before the sleep activity. Summing all individual components results in the amount of sleep the user needed prior to this sleep activity */
export type WhoopSleepNeeded = {
	/** The amount of sleep a user needed based on historical trends */
	baseline_milli?: number | null;
	/** The difference between the amount of sleep the user's body required and the amount the user actually got */
	need_from_sleep_debt_milli?: number | null;
	/** Additional sleep need accrued based on the user's strain */
	need_from_recent_strain_milli?: number | null;
	/** Reduction in sleep need accrued based on the user's recent nap activity (negative value or zero) */
	need_from_recent_nap_milli?: number | null;
};

/** WHOOP's measurements and evaluation of the sleep activity. Only present if the Sleep State is `SCORED` */
export type WhoopSleepScore = {
	stage_summary?: WhoopSleepStageSummary | null;
	sleep_needed?: WhoopSleepNeeded | null;
	/** The user's respiratory rate during the sleep. */
	respiratory_rate?: number | null;
	/** A percentage (0-100%) of the time a user is asleep over the amount of sleep the user needed. May not be reported if WHOOP does not have enough data about a user yet to calculate Sleep Need. */
	sleep_performance_percentage?: number | null;
	/** Percentage (0-100%) of how similar this sleep and wake times compared to the previous day. May not be reported if WHOOP does not have enough sleep data about a user yet to understand consistency. */
	sleep_consistency_percentage?: number | null;
	/** A percentage (0-100%) of the time you spend in bed that you are actually asleep. */
	sleep_efficiency_percentage?: number | null;
};

/** Summary of the sleep stages */
export type WhoopSleepStageSummary = {
	/** Total time the user spent in bed, in milliseconds */
	total_in_bed_time_milli?: number | null;
	/** Total time the user spent awake, in milliseconds */
	total_awake_time_milli?: number | null;
	/** Total time WHOOP did not receive data from the user during the sleep, in milliseconds */
	total_no_data_time_milli?: number | null;
	/** Total time the user spent in light sleep, in milliseconds */
	total_light_sleep_time_milli?: number | null;
	/** Total time the user spent in Slow Wave Sleep (SWS), in milliseconds */
	total_slow_wave_sleep_time_milli?: number | null;
	/** Total time the user spent in Rapid Eye Movement (REM) sleep, in milliseconds */
	total_rem_sleep_time_milli?: number | null;
	/** Number of sleep cycles during the user's sleep */
	sleep_cycle_count?: number | null;
	/** Number of times the user was disturbed during sleep */
	disturbance_count?: number | null;
};

export type WhoopUserBasicProfile = {
	/** The WHOOP User */
	user_id?: number | null;
	/** User's Email */
	email?: string | null;
	/** User's First Name */
	first_name?: string | null;
	/** User's Last Name */
	last_name?: string | null;
};

export type WhoopUserBodyMeasurement = {
	/** User's height in meters */
	height_meter?: number | null;
	/** User's weight in kilograms */
	weight_kilogram?: number | null;
	/** The max heart rate WHOOP calculated for the user */
	max_heart_rate?: number | null;
};

/** Paginated collection of workout activities with next token for pagination */
export type WhoopWorkoutCollection = {
	/** The collection of records in this page. */
	records?: Array<WhoopWorkoutV2> | null;
	/** A token that can be used on the next request to access the next page of records. If the token is not present, there are no more records in the collection. */
	next_token?: string | null;
};

/** WHOOP's measurements and evaluation of the workout activity. Only present if the Workout State is `SCORED` */
export type WhoopWorkoutScore = {
	/** WHOOP metric of the cardiovascular load - the level of strain the workout had on the user's cardiovascular system based on the user's heart rate. Strain is scored on a scale from 0 to 21. */
	strain?: number | null;
	/** The user's average heart rate (beats per minute) during the workout. */
	average_heart_rate?: number | null;
	/** The user's max heart rate (beats per minute) during the workout. */
	max_heart_rate?: number | null;
	/** Kilojoules the user expended during the workout. */
	kilojoule?: number | null;
	/** Percentage (0-100%) of heart rate data WHOOP received during the workout. */
	percent_recorded?: number | null;
	/** The distance the user travelled during the workout. Only present if distance data sent to WHOOP */
	distance_meter?: number | null;
	/** The altitude gained during the workout. This measurement does not account for downward travel - it is strictly a measure of altitude climbed. If a member climbed up and down a 1,000 meter mountain, ending at the same altitude, this measurement would be 1,000 meters. Only present if altitude data… */
	altitude_gain_meter?: number | null;
	/** The altitude difference between the start and end points of the workout. If a member climbed up and down a mountain, ending at the same altitude, this measurement would be 0. Only present if altitude data is included as part of the workout */
	altitude_change_meter?: number | null;
	zone_durations?: WhoopZoneDurations | null;
};

/** A WHOOP workout activity with full details and scoring information */
export type WhoopWorkoutV2 = {
	/** Unique identifier for the workout activity */
	id?: string | null;
	/** Previous generation identifier for the activity. Will not exist past 09/01/2025 */
	v1_id?: number | null;
	/** The WHOOP User who performed the workout */
	user_id?: number | null;
	/** The time the workout activity was recorded in WHOOP */
	created_at?: string | null;
	/** The time the workout activity was last updated in WHOOP */
	updated_at?: string | null;
	/** Start time bound of the workout */
	start?: string | null;
	/** End time bound of the workout */
	end?: string | null;
	/** The user's timezone offset at the time the workout was recorded. Follows format for Time Zone Designator (TZD) - '+hh:mm', '-hh:mm', or 'Z'. */
	timezone_offset?: string | null;
	/** Name of the WHOOP Sport performed during the workout */
	sport_name?: string | null;
	/** `SCORED` means the workout activity was scored and the measurement values will be present. `PENDING_SCORE` means WHOOP is currently evaluating the workout activity. `UNSCORABLE` means this activity could not be scored for some reason - commonly because there is not enough user metric data for… */
	score_state?: string | null;
	score?: WhoopWorkoutScore | null;
	/** ID of the WHOOP Sport performed during the workout. Will not exist past 09/01/2025 */
	sport_id?: number | null;
};

/** Breakdown of time spent in each heart rate zone during the workout. */
export type WhoopZoneDurations = {
	/** Duration in milliseconds spent in Zone 0 (very light activity) */
	zone_zero_milli?: number | null;
	/** Duration in milliseconds spent in Zone 1 (light activity) */
	zone_one_milli?: number | null;
	/** Duration in milliseconds spent in Zone 2 (moderate activity) */
	zone_two_milli?: number | null;
	/** Duration in milliseconds spent in Zone 3 (hard activity) */
	zone_three_milli?: number | null;
	/** Duration in milliseconds spent in Zone 4 (very hard activity) */
	zone_four_milli?: number | null;
	/** Duration in milliseconds spent in Zone 5 (maximum effort) */
	zone_five_milli?: number | null;
};

export type WhoopOperationInputs = {
	'activityIds.getV2': {
		/** V1 Activity ID */
		activityV1Id: number;
	};
	'cycles.get': {
		/** ID of the cycle to retrieve */
		cycleId: number;
	};
	'cycles.list': {
		/** Limit on the number of cycles returned */
		limit?: number;
		/** Return cycles that occurred after or during (inclusive) this time. If not specified, the response will not filter cycles by a minimum time. */
		start?: string;
		/** Return cycles that intersect this time or ended before (exclusive) this time. If not specified, `end` will be set to `now`. */
		end?: string;
		/** Optional next token from the previous response to get the next page. If not provided, the first page in the collection is returned */
		nextToken?: string;
	};
	'cycles.getSleep': {
		/** ID of the cycle to retrieve sleep for */
		cycleId: number;
	};
	'recoveries.list': {
		/** Limit on the number of recoveries returned */
		limit?: number;
		/** Return recoveries that occurred after or during (inclusive) this time. If not specified, the response will not filter recoveries by a minimum time. */
		start?: string;
		/** Return recoveries that intersect this time or ended before (exclusive) this time. If not specified, `end` will be set to `now`. */
		end?: string;
		/** Optional next token from the previous response to get the next page. If not provided, the first page in the collection is returned */
		nextToken?: string;
	};
	'recoveries.getForCycle': {
		/** ID of the cycle to retrieve */
		cycleId: number;
	};
	'sleeps.get': {
		/** ID of the sleep to retrieve */
		sleepId: string;
	};
	'sleeps.list': {
		/** Limit on the number of sleeps returned */
		limit?: number;
		/** Return sleeps that occurred after or during (inclusive) this time. If not specified, the response will not filter sleeps by a minimum time. */
		start?: string;
		/** Return sleeps that intersect this time or ended before (exclusive) this time. If not specified, `end` will be set to `now`. */
		end?: string;
		/** Optional next token from the previous response to get the next page. If not provided, the first page in the collection is returned */
		nextToken?: string;
	};
	'bodyMeasurements.get': Record<string, never>;
	'profile.get': Record<string, never>;
	'access.revoke': Record<string, never>;
	'workouts.get': {
		/** ID of the workout to retrieve */
		workoutId: string;
	};
	'workouts.list': {
		/** Limit on the number of workouts returned */
		limit?: number;
		/** Return workouts that occurred after or during (inclusive) this time. If not specified, the response will not filter workouts by a minimum time. */
		start?: string;
		/** Return workouts that intersect this time or ended before (exclusive) this time. If not specified, `end` will be set to `now`. */
		end?: string;
		/** Optional next token from the previous response to get the next page. If not provided, the first page in the collection is returned */
		nextToken?: string;
	};
};

export type WhoopOperationOutputs = {
	'activityIds.getV2': WhoopOrNoData<WhoopActivityIdMappingResponse>;
	'cycles.get': WhoopOrNoData<WhoopCycle>;
	'cycles.list': WhoopOrNoData<WhoopPaginatedCycleResponse>;
	'cycles.getSleep': WhoopOrNoData<WhoopSleep>;
	'recoveries.list': WhoopOrNoData<WhoopRecoveryCollection>;
	'recoveries.getForCycle': WhoopOrNoData<WhoopRecovery>;
	'sleeps.get': WhoopOrNoData<WhoopSleep>;
	'sleeps.list': WhoopOrNoData<WhoopPaginatedSleepResponse>;
	'bodyMeasurements.get': WhoopOrNoData<WhoopUserBodyMeasurement>;
	'profile.get': WhoopOrNoData<WhoopUserBasicProfile>;
	'access.revoke':
		| {
				/** WHOOP accepted the call; it answered with no body. */
				success: true;
		  }
		| WhoopLandedWrite;
	'workouts.get': WhoopOrNoData<WhoopWorkoutV2>;
	'workouts.list': WhoopOrNoData<WhoopWorkoutCollection>;
};
