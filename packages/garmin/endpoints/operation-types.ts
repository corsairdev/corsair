// Generated from Garmin's OpenAPI spec (https://developer.garmin.com/gc-developer-program/personal/swagger-docs/, version 1.0.0,
// fetched 2026-12-10); garmin-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request body fields in one object. Outputs
// make every declared field optional and nullable; zod keeps fields the spec does not
// list. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type GarminJsonValue =
	| null
	| boolean
	| number
	| string
	| GarminJsonValue[]
	| { [key: string]: GarminJsonValue | undefined };

export const GARMIN_OPERATION_IDS = [
	'activityTypes.list',
	'activities.get',
	'activities.listWorkouts',
	'activities.search',
	'heartRateZones.get',
	'activities.download',
	'fitnessAge.get',
	'weightGoals.list',
	'hrv.get',
	'hrv.listDaily',
	'vo2Max.listDaily',
	'nutrition.getDailyLog',
	'menstrualCycle.getSummary',
	'menstrualCycle.getDay',
	'sleep.getDaily',
	'sleep.listDailySummaries',
	'userSettings.get',
	'hydration.listDaily',
	'steps.listDaily',
	'stress.listDaily',
	'dailySummaries.get',
	'dailySummaries.list',
	'weight.listEntries',
	'weight.listSummaries',
	'bodyBattery.listDaily',
	'spo2.getDaily',
	'heartRate.getDaily',
	'wellnessActivities.list',
] as const;

/**
 * An empty 2xx answer (Y105: a day with no data), or the documented 204 with its reason.
 */
export type GarminNoData = { noData: true; status?: number; reason?: string };

/** A documented answer, or no data; the answer's fields read as undefined on the no-data side. */
export type GarminOrNoData<T> = T extends readonly unknown[]
	? T | GarminNoData
	:
			| T
			| (GarminNoData & {
					[K in Exclude<keyof T, keyof GarminNoData>]?: undefined;
			  });

export type GarminOperationId = (typeof GARMIN_OPERATION_IDS)[number];

/** Privacy settings controlling who can access the activity */
export type GarminAccessControlRuleDTO = {
	/** Identifier of the activity's privacy setting */
	typeId?: number | null;
	/** Key identifying the activity's privacy setting, such as public, private, subscribers, or groups */
	typeKey?: string | null;
};

/** Comment associated with an activity, including its text, author details, creation and update timestamps, likes, and the requesting user's edit and delete permissions */
export type GarminActivityCommentDTO = {
	conversationCommentUuid?: string | null;
	conversationCommentPk?: number | null;
	conversationUuid?: string | null;
	activityCommentPk?: number | null;
	authorSocProfilePk?: number | null;
	authorDisplayName?: string | null;
	authorFullName?: string | null;
	authorUserProfilePk?: number | null;
	authorImageUrl?: string | null;
	body?: string | null;
	activityId?: number | null;
	activityCommentLikeCount?: number | null;
	requestorCanEdit?: boolean | null;
	requestorCanDelete?: boolean | null;
	authorPro?: boolean | null;
	/** Comment creation date and time, in RFC 3339 date-time format */
	createDate?: string | null;
	/** Comment last update date and time, in RFC 3339 date-time format */
	lastUpdatedDate?: string | null;
	activityCommentLikedByUser?: boolean | null;
	activityCommentLikeDisplayNames?: Array<string> | null;
	activityCommentLikeFullNames?: Array<string> | null;
	groupPk?: number | null;
	activityCommentLikeAuthors?: Array<GarminUserInfoDto> | null;
};

export type GarminActivityImageDTO = {
	url?: string | null;
	smallUrl?: string | null;
	mediumUrl?: string | null;
	/** Image url will not be accessible after the expiration time. Null if image url will not expire */
	expirationTimestamp?: number | null;
};

export type GarminActivitySummaryDTO = {
	/** Unique identifier of the activity */
	activityId?: number | null;
	/** UUID of the activity */
	activityUUID?: GarminUUID | null;
	/** Name of the activity */
	activityName?: string | null;
	/** User provided description of the activity */
	description?: string | null;
	/** Identifier of the user who owns the activity */
	userProfileId?: number | null;
	/** Identifier of the parent activity */
	parentId?: number | null;
	/** The parent name associated with the activity */
	parentName?: string | null;
	/** Indicates whether this activity is the parent of a multisport activity. */
	isMultiSportParent?: boolean | null;
	/** Activity type for the activity, such as running, cycling, or swimming */
	activityTypeDTO?: GarminActivityTypeDTO | null;
	/** Event classification associated with the activity */
	eventTypeDTO?: GarminEventTypeDTO | null;
	/** Privacy settings for the activity */
	accessControlRuleDTO?: GarminAccessControlRuleDTO | null;
	/** Time zone information used for the activity */
	timeZoneUnitDTO?: GarminTimeZoneUnitDTO | null;
	/** Activity metadata, including availability flags and related identifiers */
	metadataDTO?: GarminMetadataDTO | null;
	/** Summary measurements and statistics for the activity */
	summaryDTO?: GarminSummaryDTO | null;
	/** Location name associated with the activity */
	locationName?: string | null;
	/** Dive-specific details recorded for the activity */
	diveInfo?: GarminDiveInfoDTO | null;
	/** Summary measurements for the activity splits */
	splitSummaries?: Array<GarminSplitSummaryDTO> | null;
	/** Video game information associated with the activity */
	videoGameInfo?: GarminVideoGameInfoDTO | null;
	/** Display unit preferences reported by the device */
	deviceDisplayUnitsDTO?: GarminDeviceDisplayUnitsDTO | null;
};

/** Activity type identifier, key, and reference to its parent activity type */
export type GarminActivityTypeDTO = {
	/** Identifier of the activity type */
	typeId?: number | null;
	/** Key identifying the activity type */
	typeKey?: string | null;
	/** Reference to the typeId of the parent activity type. A value of 17 means the current activity type is a parent activity type. */
	parentTypeId?: number | null;
};

export type GarminActivityWorkoutDTO = {
	index?: number | null;
	/** Name of the workout performed during the activity. */
	workoutName?: string | null;
	/** ISO 8601 timestamp in UTC, represented without a GMT offset or trailing 'Z' */
	timeCreated?: string | null;
	/** Sport the workout is intended for, such as RUNNING, CYCLING, or SWIMMING. */
	sport?: string | null;
	/** Manufacturer associated with the workout, such as GARMIN. */
	manufacturer?: string | null;
	/** If the value is in the closed range 0-99, then a multisport transition reset should be performed in between the legs (record a multisport activity). If the value is in the closed range 100-254, then the legs (sessions) should be performed as separate workouts (2 separate activities but still… */
	multisportSet?: number | null;
	steps?: Array<GarminWorkoutStepDTO> | null;
	/** Identifier for the adaptive coaching message associated with the workout, describing its training focus or recommendation context. */
	workoutPhrase?: string | null;
};

export type GarminApiDocumentListUserDailySummaryV2DTO = {
	data?: Array<GarminUserDailySummaryV2DTO> | null;
};

/** Source file format associated with the activity. */
export type GarminApplicationFormatDTO = {
	/** Stored file-format identifier: 1 for tcx, 2 for gpx, 3 for deviceXml, 4 for hst, 5 for axm, 6 for kml, or 7 for fit */
	formatId?: number | null;
	/** Name corresponding to formatId, such as tcx, gpx, deviceXml, hst, axm, kml, or fit */
	formatKey?: string | null;
};

export type GarminBabyMovementDTO = {
	/** The number of movements counted during this entry. */
	count?: number | null;
	/** The duration, in seconds, over which the movements were counted. */
	duration?: number | null;
	/** The type of movement logged (e.g. kicks, general, hiccups). */
	movementType?: string | null;
	startTimestamp?: GarminConnectTimestamp | null;
};

/** HRV baseline information */
export type GarminBaselineScoreDTO = {
	/** Upper bound of the 'LOW' HRV range */
	lowUpper?: number | null;
	/** Lower bound of the 'BALANCED' HRV range */
	balancedLow?: number | null;
	/** Upper bound of the 'BALANCED' HRV range */
	balancedUpper?: number | null;
	/** Marker value used to mark where the current HRV weekly average falls within the applicable status range */
	markerValue?: number | null;
};

export type GarminBodyBatteryActivityEventDTO = {
	/** The type of Body Battery event - 'ACTIVITY', 'SLEEP', 'STRESS', 'RECOVERY', or 'NAP'. */
	eventType?: string | null;
	/** Start time of the event, in UTC. */
	eventStartTimeGmt?: string | null;
	/** Timezone offset from UTC, in ms. */
	timezoneOffset?: number | null;
	durationInMilliseconds?: number | null;
	bodyBatteryImpact?: number | null;
	/** Type of feedback/insight associated with this event. */
	feedbackType?: string | null;
	shortFeedback?: string | null;
};

export type GarminBodyBatteryActivityEventV2DTO = {
	eventType?: string | null;
	eventStartTimeGmt?: string | null;
	eventStartTimeLocal?: string | null;
	bodyBatteryImpact?: number | null;
	feedbackType?: string | null;
	shortFeedback?: string | null;
	deviceId?: number | null;
	activityName?: string | null;
	activityType?: string | null;
	activityId?: number | null;
	durationInMillis?: number | null;
};

export type GarminBodyBatteryDailyReportDTO = {
	/** Calendar date this Body Battery report is for. */
	date?: string | null;
	/** Amount of Body Battery charged during the day, on the 0-100 Body Battery scale. */
	charged?: number | null;
	/** Amount of Body Battery drained during the day, on the 0-100 Body Battery scale. */
	drained?: number | null;
	/** Start of the reporting window, in UTC */
	startTimestampGMT?: string | number | null;
	/** End of the reporting window, in UTC. */
	endTimestampGMT?: string | number | null;
	/** Start of the reporting window, in the user's local timezone. */
	startTimestampLocal?: string | number | null;
	/** End of the reporting window, in the user's local timezone. */
	endTimestampLocal?: string | number | null;
	/** Raw Body Battery readings for the day. */
	bodyBatteryValuesArray?: Array<
		Array<number | string | boolean | null>
	> | null;
	/** Column descriptors (index + key) describing the layout of each row in bodyBatteryValuesArray. */
	bodyBatteryValueDescriptorDTOList?: Array<GarminBodyBatteryValueDescriptorDTO> | null;
	bodyBatteryDynamicFeedbackEvent?: GarminBodyBatteryDynamicFeedbackEventDTO | null;
	/** List of factors that had an impact on Body Battery during the day. */
	bodyBatteryActivityEvent?: Array<GarminBodyBatteryActivityEventDTO> | null;
	endOfDayBodyBatteryDynamicFeedbackEvent?: GarminBodyBatteryDynamicFeedbackEventDTO | null;
};

export type GarminBodyBatteryDynamicFeedbackEventDTO = {
	eventTimestampGmt?: string | number | null;
	/** Body Battery level (0-100). */
	bodyBatteryLevel?: string | null;
	feedbackShortType?: string | null;
	feedbackLongType?: string | null;
};

/** Contains information about body battery. All values are given on a scale 5 to 100. The term "endOfDay" in this object refers to the last value before the user's sleep period; in other words, the value at the end of their "waking day", not the "calendar day". */
export type GarminBodyBatteryV2DTO = {
	/** Minimum Body Battery value for the day. */
	minValue?: number | null;
	/** Maximum Body Battery value for the day. */
	maxValue?: number | null;
	/** Increase in Body Battery over the day. */
	chargedValue?: number | null;
	/** Decrease in Body Battery over the day. */
	drainedValue?: number | null;
	/** Latest Body Battery value. */
	latestValue?: number | null;
	/** Latest Body Battery value prior to sleep. */
	endOfDayValue?: number | null;
	/** The Body Battery feature version for the user's device. */
	featureVersion?: string | null;
	dynamicFeedbackEvent?: GarminBodyBatteryDynamicFeedbackEventDTO | null;
	endOfDayDynamicFeedbackEvent?: GarminBodyBatteryDynamicFeedbackEventDTO | null;
	activityEvents?: Array<GarminBodyBatteryActivityEventV2DTO> | null;
};

export type GarminBodyBatteryValueDescriptorDTO = {
	/** Column index into each row of bodyBatteryValuesArray that this descriptor describes. */
	bodyBatteryValueDescriptorIndex?: number | null;
	/** Name of the column described by this descriptor: timestamp, bodyBatteryLevel, bodyBatteryStatus, or bodyBatteryVersion. */
	bodyBatteryValueDescriptorKey?: string | null;
};

/** Completion target and personalized goal associated with the activity's linked calendar event. Each value is paired with a unit type indicating distance or time. For multisport events, these values may describe an individual leg or transition. */
export type GarminCalendarEventInfoDTO = {
	/** Completion target for the linked calendar event, in meters when completionTargetUnitType is distance or seconds when it is time. */
	completionTargetValue?: number | null;
	/** Type of completion target: distance indicates completionTargetValue is in meters; time indicates it is in seconds. */
	completionTargetUnitType?: string | null;
	/** User entered goal for the linked calendar event, in meters when customGoalUnitType is distance or seconds when it is time. */
	customGoalValue?: number | null;
	/** Type of user entered goal: distance indicates customGoalValue is in meters; time indicates it is in seconds. */
	customGoalUnitType?: string | null;
};

/** Contains information about calories burned and consumed. */
export type GarminCaloriesV2DTO = {
	/** Basal metabolic rate (BMR) calories burned for the day. */
	burnedResting?: number | null;
	/** Active calories burned for the day. */
	burnedActive?: number | null;
	/** Total calories burned for the day. */
	burnedTotal?: number | null;
	/** User goal for daily consumed calories (this can change day-to-day). */
	consumedGoal?: number | null;
	/** Calories consumed for the day. */
	consumedValue?: number | null;
	/** Remaining calories the user should consume to reach their goal for the day, adjusted upwards for any burned active calories (e.g.: `consumedGoal` - `consumedValue` + `burnedActive`). If negative, the user has already exceeded their goal. */
	consumedRemaining?: number | null;
};

/** Garmin documents an object; the API sends a date string or an epoch-millisecond number. */
export type GarminConnectDate =
	| string
	| number
	| {
			/** UTC date-time representation. */
			date?: string | null;
			/** User-local calendar date. */
			localDate?: string | null;
	  };

/** Garmin documents an object; the API sends a date string or an epoch-millisecond number. */
export type GarminConnectTimestamp =
	| string
	| number
	| {
			/** UTC timestamp. */
			date?: string | null;
			/** User-local calendar date corresponding to the timestamp. */
			localDate?: string | null;
	  };

/** Analysis of the user's menstrual cycle type */
export type GarminCycleTypeAnalysisDTO = {
	/** Number of days the cycle length deviates from the user's median cycle length. */
	cycleLengthDeviationDays?: number | null;
	cycleStartDate?: GarminConnectDate | null;
	/** The classified type of the cycle. */
	cycleType?: string | null;
	/** A measure of how much the user's cycle lengths vary across recent cycles. */
	cycleVariability?: number | null;
	/** A classifier label describing the level of cycle variability. */
	cycleVariabilityClassifier?: string | null;
	/** Number of days the follicular phase length deviates from the user's typical length. */
	follicularLengthDeviationDays?: number | null;
	/** Indicates whether amenorrhea (absence of menstruation) was detected. */
	hasAmenorrhea?: boolean | null;
	/** Indicates whether this cycle was classified as atypical compared to the user's history. */
	isAtypical?: boolean | null;
	/** Number of days the luteal phase length deviates from the user's typical length. */
	lutealLengthDeviationDays?: number | null;
	/** The user's median cycle length, in days, calculated from recent cycle history. */
	medianCycleLength?: number | null;
	/** A classifier label describing the median cycle length. */
	medianCycleLengthClassifier?: string | null;
	/** Number of days the period length deviates from the user's typical period length. */
	periodLengthDeviationDays?: number | null;
	/** Number of recent periods classified as prolonged. */
	prolongedPeriods?: number | null;
	/** A classifier label describing whether the user tends to have prolonged periods. */
	prolongedPeriodsClassifier?: string | null;
};

export type GarminDailyHeartRateDTO = {
	userProfilePK?: number | null;
	calendarDate?: GarminConnectDate | null;
	startTimestampGMT?: GarminConnectTimestamp | null;
	endTimestampGMT?: GarminConnectTimestamp | null;
	startTimestampLocal?: GarminConnectTimestamp | null;
	endTimestampLocal?: GarminConnectTimestamp | null;
	maxHeartRate?: number | null;
	minHeartRate?: number | null;
	restingHeartRate?: number | null;
	lastSevenDaysAvgRestingHeartRate?: number | null;
	/** High heart rate threshold, above which readings are flagged as abnormal. */
	abnormalHrThresholdValue?: number | null;
	/** Low heart rate threshold, below which readings are flagged as abnormal. */
	lowAbnormalHrThresholdValue?: number | null;
	/** Raw heart rate readings flagged as abnormal (above/below the configured thresholds). */
	abnormalHRValuesArray?: Array<Array<number | string | boolean | null>> | null;
	heartRateValueDescriptors?: Array<GarminHeartRateValueDescriptorDTO> | null;
	heartRateValues?: Array<Array<number | string | boolean | null>> | null;
};

/** The user's self-reported menstrual cycle log data for a single calendar day. */
export type GarminDailyMenstrualCycleLogDTO = {
	/** List of baby movement (kick count) entries logged for this day, if tracking pregnancy. */
	babyMovements?: Array<GarminBabyMovementDTO> | null;
	calendarDate?: GarminConnectDate | null;
	/** List of discharge types logged for this day. */
	discharge?: Array<string> | null;
	/** The menstrual flow level logged for this day. */
	flow?: string | null;
	/** Indicates whether any baby movement was logged for this day. */
	hasBabyMovement?: boolean | null;
	/** Indicates whether a glucose reading was logged for this day. */
	hasGlucoseLog?: boolean | null;
	/** List of mood types logged for this day. */
	moods?: Array<string> | null;
	/** Free-text notes entered by the user for this day. */
	notes?: string | null;
	/** Indicates whether this day was marked/predicted as the ovulation day. */
	ovulationDay?: boolean | null;
	reportTimestamp?: GarminConnectTimestamp | null;
	/** The sex drive level logged for this day. */
	sexDrive?: string | null;
	/** The sexual activity type logged for this day. */
	sexualActivity?: string | null;
	/** List of symptoms logged for this day. */
	symptoms?: Array<string> | null;
	userProfilePk?: number | null;
};

export type GarminDailyNapDTO = {
	userProfilePK?: number | null;
	deviceId?: number | null;
	calendarDate?: string | null;
	napTimeSec?: number | null;
	/** Start of the nap, in UTC. */
	napStartTimestampGMT?: string | number | null;
	/** End of the nap, in UTC. */
	napEndTimestampGMT?: string | number | null;
	napFeedback?: string | null;
	/** Numeric code identifying how the nap was recorded: 0=AUTOMATIC (auto-detected by the device), 1=MANUAL_DEVICE (confirmed manually on the device), 2 = MANUAL_GC. */
	napSource?: number | null;
	/** Timezone offset from UTC in minutes. */
	napStartTimeOffset?: number | null;
	/** Timezone offset from UTC in minutes. */
	napEndTimeOffset?: number | null;
	createTimestampGMT?: string | number | null;
	updateTimestampGMT?: string | number | null;
};

/** Summary of goals, nutrients consumed, and discrete events by a user on a given day. */
export type GarminDailyNutritionSummaryDTO = {
	dailyNutritionContent?: GarminThinNutritionContentDTO | null;
	dailyNutritionGoals?: GarminNutritionGoalsDTO | null;
	dayEndTime?: (GarminLocalTime | string) | null;
	dayStartTime?: (GarminLocalTime | string) | null;
	/** Unique logged foods details with all available serving sizes. Favorite flag won't be correctly populated in this context. */
	loggedFoodsWithServingSizes?: Array<GarminFoodDTO> | null;
	/** simple date in the YYYY-MM-DD format */
	mealDate?: string | null;
	/** Meal-by-meal breakdown of calories and other nutrients consumed by the user on the given date. This list contains only enabled meals on the given date. */
	mealDetails?: Array<GarminMealDetailsDTO> | null;
};

export type GarminDailySleepDTO = {
	id?: number | null;
	userProfilePK?: number | null;
	/** Calendar date the sleep is associated with, in yyyy-MM-dd format. */
	calendarDate?: string | null;
	/** Total measured sleep time in seconds, excluding naps. */
	sleepTimeSeconds?: number | null;
	/** Sum, in seconds, of all naps recorded for this calendar date. */
	napTimeSeconds?: number | null;
	/** Whether the sleep window has been confirmed. */
	sleepWindowConfirmed?: boolean | null;
	/** Type of the sleep window was confirmed. One of: unconfirmed, device_confirmed, manually_confirmed, auto_confirmed, auto_confirmed_final, off_wrist, enhanced_confirmed, enhanced_confirmed_final. */
	sleepWindowConfirmationType?: string | null;
	/** Start of the confirmed/final sleep window, in UTC, in ms. */
	sleepStartTimestampGMT?: string | number | null;
	/** End of the confirmed/final sleep window, in UTC, in ms. */
	sleepEndTimestampGMT?: string | number | null;
	/** Start of the confirmed/final sleep window, in user's local timezone offset, in ms. */
	sleepStartTimestampLocal?: string | number | null;
	/** End of the confirmed/final sleep window, in user's local timezone offset, in ms. */
	sleepEndTimestampLocal?: string | number | null;
	/** Start of the auto-detected sleep window. */
	autoSleepStartTimestampGMT?: string | number | null;
	/** End of the auto-detected sleep window. */
	autoSleepEndTimestampGMT?: string | number | null;
	/** Sleep quality classification key (poor, average, good, excellent). */
	sleepQualityTypePK?: string | null;
	/** Sleep result classification key: 'bad', 'ok', or 'great'. */
	sleepResultTypePK?: string | null;
	/** Duration in seconds of sleep that could not be classified into deep, light, REM, or awake levels. */
	unmeasurableSleepSeconds?: number | null;
	/** Duration in seconds spent in deep sleep. */
	deepSleepSeconds?: number | null;
	/** Duration in seconds spent in light sleep. */
	lightSleepSeconds?: number | null;
	/** Duration in seconds spent in REM sleep. */
	remSleepSeconds?: number | null;
	/** Duration in seconds spent awake during the sleep window. */
	awakeSleepSeconds?: number | null;
	/** Whether the device used to capture this sleep is capable of detecting REM sleep. */
	deviceRemCapable?: boolean | null;
	/** Whether the sleep window/levels were computed by the device's sleep algorithm. */
	sleepFromDevice?: boolean | null;
	averageSpO2Value?: number | null;
	lowestSpO2Value?: number | null;
	highestSpO2Value?: number | null;
	/** Number of SpO2 readings that fell below the configured alert threshold (spo2Threshold) during sleep. */
	numberOfEventsBelowThreshold?: number | null;
	averageSpO2HRSleep?: number | null;
	/** SpO2 percentage alert threshold configured on the device. */
	spo2Threshold?: number | null;
	averageRespirationValue?: number | null;
	lowestRespirationValue?: number | null;
	highestRespirationValue?: number | null;
	/** Number of times the user woke up during the sleep window. */
	awakeCount?: number | null;
	avgSleepStress?: number | null;
	/** Age group of the user. */
	ageGroup?: string | null;
	avgHeartRate?: number | null;
	/** Feedback categorization of the sleep score. */
	sleepScoreFeedback?: string | null;
	/** Insight categorization associated with the sleep score. */
	sleepScoreInsight?: string | null;
	/** Personalized insight associated with the sleep score. */
	sleepScorePersonalizedInsight?: string | null;
	sleepScores?: Record<string, GarminSleepScoreItem> | null;
	/** Free-form note entered by the user for this sleep. */
	userNote?: string | null;
	/** Free-form note entered by a parent/guardian for a child's sleep. */
	kidSleepNote?: string | null;
	sleepVersion?: number | null;
	/** Sleep need information for the current night. */
	sleepNeed?: GarminSleepNeedDTO | null;
	/** Sleep need information for the upcoming night. */
	nextSleepNeed?: GarminSleepNeedDTO | null;
	/** List of naps recorded on this calendar date. */
	dailyNapDTOS?: Array<GarminDailyNapDTO> | null;
	/** Severity of breathing disruptions detected during sleep: NONE, LOW, MEDIUM, HIGH, or UNMEASURABLE. */
	breathingDisruptionSeverity?: string | null;
	/** Sleep alignment (optimal sleep window) information for this sleep. */
	sleepAlignment?: GarminSleepAlignmentDto | null;
};

export type GarminDailySpO2AndAcclimationDTO = {
	userProfilePK?: number | null;
	calendarDate?: string | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	startTimestampGMT?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	endTimestampGMT?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	startTimestampLocal?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	endTimestampLocal?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	sleepStartTimestampGMT?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	sleepEndTimestampGMT?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	sleepStartTimestampLocal?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	sleepEndTimestampLocal?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	tomorrowSleepStartTimestampGMT?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	tomorrowSleepEndTimestampGMT?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	tomorrowSleepStartTimestampLocal?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	tomorrowSleepEndTimestampLocal?: string | number | null;
	/** Average blood oxygen saturation (SpO2) percentage measured during the reporting window. */
	averageSpO2?: number | null;
	/** Lowest blood oxygen saturation (SpO2) percentage measured during the reporting window. */
	lowestSpO2?: number | null;
	/** Average SpO2 percentage over the trailing 7 days, used as a baseline for acclimation comparison. */
	lastSevenDaysAvgSpO2?: number | null;
	/** Most recent SpO2 reading percentage. */
	latestSpO2?: number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! Timestamp, in UTC, of the most recent SpO2 reading. */
	latestSpO2TimestampGMT?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! Timestamp, in the user's local timezone, of the most recent SpO2 reading. */
	latestSpO2TimestampLocal?: string | number | null;
	avgSleepSpO2?: number | null;
	avgTomorrowSleepSpO2?: number | null;
	spO2SingleValuesDescriptorList?: Array<GarminSPO2ValueDescriptorDTO> | null;
	/** Raw individual SpO2 readings for the day; each inner array is a row described by spO2SingleValuesDescriptorList. */
	spO2SingleValues?: Array<Array<number | string | boolean | null>> | null;
	/** Column descriptors (index + key) describing the layout of each row in spO2HourlyAverages (timestamp, spo2Level, monitoringEnvironmentLevel). */
	spO2HourlyAveragesDescriptorList?: Array<GarminSPO2AcclimationValueDescriptorDTO> | null;
	/** Hourly-averaged SpO2 acclimation readings; each inner array is a row described by spO2HourlyAveragesDescriptorList. */
	spO2HourlyAverages?: Array<Array<number | string | boolean | null>> | null;
	/** Column descriptors (index + key) describing the layout of each row in monitoringEnvironmentValues (timestamp, monitoringEnvironmentLevel). */
	monitoringEnvironmentValuesDescriptorList?: Array<GarminMonitoringEnvironmentValueDescriptorDTO> | null;
	/** Raw monitoring-environment level readings; each inner array is a row described by monitoringEnvironmentValuesDescriptorList. */
	monitoringEnvironmentValues?: Array<
		Array<number | string | boolean | null>
	> | null;
};

/** Represents a summary of weight measurements for a specific date. */
export type GarminDailyWeightSummary = {
	/** Calendar date represented by this summary. Date YYYY-MM-DD format */
	summaryDate?: string | null;
	/** Number of weight entries recorded for this date. */
	numOfWeightEntries?: number | null;
	/** Minimum weight recorded for this date. */
	minWeight?: number | null;
	/** Maximum weight recorded for this date. */
	maxWeight?: number | null;
	/** Latest weight measurement recorded for this date. */
	latestWeight?: GarminDateWeightDTO | null;
	/** All weight measurements recorded for this date. */
	allWeightMetrics?: Array<GarminDateWeightDTO> | null;
};

/** Represents a user's weight and body composition measurements for a date. */
export type GarminDateWeightDTO = {
	/** User's local date associated with the weight measurement. Format: epoch milliseconds */
	date?: number | null;
	/** User's Local Calendar date associated with the weight measurement. DateFormat: yyyy-MM-dd */
	calendarDate?: string | null;
	/** Weight measurement in kilograms. */
	weight?: number | null;
	/** Body mass index measurement. */
	bmi?: number | null;
	/** Body fat measurement. */
	bodyFat?: number | null;
	/** Body water measurement. */
	bodyWater?: number | null;
	/** Bone mass measurement. */
	boneMass?: number | null;
	/** Muscle mass measurement. */
	muscleMass?: number | null;
	/** Physique rating. */
	physiqueRating?: number | null;
	/** Visceral fat measurement. */
	visceralFat?: number | null;
	/** Metabolic age measurement. */
	metabolicAge?: number | null;
	/** GMT timestamp of the weight measurement. DateFormat: epoch milliseconds */
	timestampGMT?: number | null;
	/** Difference from the previous weight measurement. */
	weightDelta?: number | null;
};

export type GarminDayOfWeekDTO = {
	dayId?: number | null;
	/** The name of the day of the week. */
	dayName?: string | null;
	sortOrder?: number | null;
	/** Indicates whether the day is the first day of the week. */
	isPossibleFirstDay?: boolean | null;
};

/** Combined view of a single day's menstrual cycle log, overall cycle summary, and pregnancy weight goals. */
export type GarminDetailedMenstrualCycleDayDTO = {
	/** The user's logged data for this specific day. */
	dayLog?: GarminDailyMenstrualCycleLogDTO | null;
	/** The menstrual cycle summary covering this day. */
	daySummary?: GarminMenstrualCycleSummaryDTO | null;
	/** The recommended weight goal range for the current pregnancy week, if applicable. */
	weightGoals?: GarminWeightGoalRangeDTO | null;
};

/** The device display units. Currently only populated on Fly activities */
export type GarminDeviceDisplayUnitsDTO = {
	/** Distance display measure from the device */
	distanceDisplayMeasure?: string | null;
	/** Elevation display measure from the device */
	elevationDisplayMeasure?: string | null;
	/** Speed display measure from the device */
	speedDisplayMeasure?: string | null;
	/** Vertical speed display measure from the device */
	verticalSpeedDisplayMeasure?: string | null;
};

/** Metadata about a device, including the device ID, type ID, version ID, version string, and name. */
export type GarminDeviceMetaDataDTO = {
	deviceId?: number | null;
	/** Identifier of the device type/model. */
	deviceTypeId?: number | null;
	/** Identifier of the specific device firmware/version record. */
	deviceVersionId?: number | null;
	/** Human-readable version string of the device firmware. */
	deviceVersion?: string | null;
	/** Display name of the device. */
	deviceName?: string | null;
};

/** Gas mixture and associated tank information for a dive. Includes gas composition and configuration recorded by the dive computer, plus manually entered volume, tank, pressure, and consumption details when available. */
export type GarminDiveGasDTO = {
	/** Helium content of the gas mixture, expressed as a percentage. */
	heliumContent?: number | null;
	/** Oxygen content of the gas mixture, expressed as a percentage. */
	oxygenContent?: number | null;
	/** Dive gas status code: 0 for disabled, 1 for enabled or 2 for backup only. */
	status?: number | null;
	/** Zero-based index identifying the gas in the dive gas list. Index 0 represents the bottom gas. */
	gasIndex?: number | null;
	/** Manually entered gas volume, expressed in the unit identified by volumeUnit.unitKey. This field is not supplied by the device's dive gas message. */
	volume?: number | null;
	/** Unit for volume, such as liter or cubicfoot. */
	volumeUnit?: GarminUnitDTO | null;
	/** User-entered tank material or type, such as steel, aluminum, or other. */
	tankType?: string | null;
	/** Tank pressure at the start of the dive, expressed in the unit identified by tankStartingPressureUnit. */
	tankStartingPressure?: number | null;
	/** Unit for tankStartingPressure, such as bar or psi. */
	tankStartingPressureUnit?: GarminUnitDTO | null;
	/** Tank pressure at the end of the dive, expressed in the unit identified by tankEndingPressureUnit.unitKey. */
	tankEndingPressure?: number | null;
	/** Unit for tankEndingPressure, such as bar or psi. */
	tankEndingPressureUnit?: GarminUnitDTO | null;
	/** Tank size, expressed in the unit identified by tankSizeUnit.unitKey. */
	tankSize?: number | null;
	/** Unit for tankSize, such as liter or cubicfoot. */
	tankSizeUnit?: GarminUnitDTO | null;
	/** Surface air consumption (SAC) rate associated with the gas. */
	sacRate?: number | null;
	/** Dive gas mode code: 0 for open circuit or 1 for closed-circuit diluent. */
	gasMode?: number | null;
};

/** Dive-specific information combining data recorded by the dive computer with user-entered details about equipment, conditions, and dive buddies. */
export type GarminDiveInfoDTO = {
	/** Weight used for the dive, expressed in the unit identified by weightUnit.unitKey. */
	weight?: number | null;
	/** Unit for weight, such as kilogram or pound. */
	weightUnit?: GarminUnitDTO | null;
	/** User-entered type or description of the exposure suit worn during the dive. */
	exposureSuit?: string | null;
	/** Exposure suit thickness, in millimeters. */
	suitThickness?: number | null;
	/** Underwater visibility distance, expressed in the unit identified by visibilityUnit.unitKey. */
	visibility?: number | null;
	/** Unit for visibility, such as meter or foot. */
	visibilityUnit?: GarminUnitDTO | null;
	/** User-entered description of water conditions at the surface. */
	surfaceCondition?: string | null;
	/** User-entered description of the water current during the dive. */
	current?: string | null;
	/** User-entered method or location of entry into the water. */
	entryType?: string | null;
	/** User-entered equipment details for the dive, returned as a single string rather than an array. */
	equipments?: string | null;
	/** User-entered name or description of the dive buddy or buddies. */
	buddy?: string | null;
	/** Dive computer settings associated with the activity, including decompression model, water properties, and closed-circuit rebreather setpoints when available. */
	diveSettings?: GarminDiveSettingsDTO | null;
	/** Gas mixture and tank information associated with the dive. */
	diveGases?: Array<GarminDiveGasDTO> | null;
	/** Total surface interval time, in seconds, accumulated from the dive summaries associated with the activity. */
	totalSurfaceTime?: number | null;
};

/** Dive computer settings associated with the activity. Model, water type, and setpoint switch modes use numeric codes. Closed-circuit rebreather (CCR) fields describe oxygen partial pressure (PO2) setpoints and their switching behavior. */
export type GarminDiveSettingsDTO = {
	/** Name of the dive settings profile. */
	name?: string | null;
	/** Tissue model code used for decompression calculations; 0 identifies ZHL_16C. */
	model?: number | null;
	/** Low gradient factor used to control decompression conservatism, expressed as a percentage. */
	gfLow?: number | null;
	/** High gradient factor used to control decompression conservatism, expressed as a percentage. */
	gfHigh?: number | null;
	/** Water type code: 0 for fresh water, 1 for salt water, 2 for the EN13319 reference or 3 for custom density */
	waterType?: number | null;
	/** Water density, in kilograms per cubic meter (kg/m^3). Typical values are 1000 for fresh water and 1025 for salt water; a custom water type permits a custom density. */
	waterDensity?: number | null;
	/** Switching mode for the CCR low oxygen partial pressure setpoint: 0 for manual or 1 for automatic. */
	ccrLowSetpointSwitchMode?: number | null;
	/** Target oxygen partial pressure (PO2) for the CCR low setpoint, as recorded by the dive computer. */
	ccrLowSetpoint?: number | null;
	/** Depth, in meters, at which the dive computer switches to the CCR low setpoint when automatic switching is enabled. */
	ccrLowSetpointDepth?: number | null;
	/** Switching mode for the CCR high oxygen partial pressure setpoint: 0 for manual or 1 for automatic */
	ccrHighSetpointSwitchMode?: number | null;
	/** Target oxygen partial pressure (PO2) for the CCR high setpoint, as recorded by the dive computer. */
	ccrHighSetpoint?: number | null;
	/** Depth, in meters, at which the dive computer switches to the CCR high setpoint when automatic switching is enabled. */
	ccrHighSetpointDepth?: number | null;
};

/** Maps an e-bike assist mode identifier to its name, as reported in an assist mode information message recorded during the activity. */
export type GarminEBikeAssistModeInfoDTO = {
	/** Numeric e-bike assist mode identifier. Use ebikeAssistModeName for the corresponding name. */
	ebikeAssistMode?: number | null;
	/** E-bike assist mode name corresponding to ebikeAssistMode. Illustrative names include Eco, Tour, Sport, and Turbo; actual names depend on the e-bike and are not a fixed set. */
	ebikeAssistModeName?: string | null;
};

export type GarminEventTypeDTO = {
	/** Identifier of the event classification associated with the activity */
	typeId?: number | null;
	/** Key identifying the event classification associated with the activity, such as race, training, recreation, fitness, specialEvent, or uncategorized */
	typeKey?: string | null;
};

export type GarminFitnessAgeComponent = {
	/** The current value of the component. */
	value?: number | null;
	/** The target value of the component that would result in the best possible Fitness Age. */
	targetValue?: number | null;
	/** The difference between the current value and the target value. */
	improvementValue?: number | null;
	/** Potential Fitness Age if the user were to achieve the target value for this component. */
	potentialAge?: number | null;
	/** The relative priority of this component. */
	priority?: number | null;
	/** Whether the data in this component is considered stale. Stale data means it has not been updated recently and may not reflect the user's current state. */
	stale?: boolean | null;
	/** List of stale data inputs. */
	staleInputs?: Array<string> | null;
	/** Last date when the component was measured. */
	lastMeasurementDate?: string | null;
	/** Number of weeks of Intensity Minutes data that was used to calculate Vigorous Days or Vigorous Weeks component. */
	numOfWeeksForIm?: number | null;
};

export type GarminFitnessAgeDTO = {
	/** The user's actual age. */
	chronologicalAge?: number | null;
	/** The user's calculated Fitness Age. */
	fitnessAge?: number | null;
	/** The achievable Fitness Age for the user. */
	achievableFitnessAge?: number | null;
	/** Previous Fitness Age for the user. */
	previousFitnessAge?: number | null;
	/** Details on the components that contributed to the user's Fitness Age. Components include Vigorous Days, Vigorous Minutes, Resting Heart Rate, BMI/Body Fat Percentage. */
	components?: Record<string, GarminFitnessAgeComponent> | null;
	/** The timestamp when the Fitness Age information was last updated. */
	lastUpdated?: string | null;
	/** If there is no Fitness Age available, the reason why it is missing will be provided. */
	invalidReason?: string | null;
};

/** A serving of food as defined by a nutrition partner/user-created food(custom food). */
export type GarminFoodDTO = {
	/** Partner-provided food images in various sizes. */
	foodImages?: Array<GarminFoodImageDTO> | null;
	foodMetaData?: GarminFoodMetadataDTO | null;
	/** Indicates if the food is marked as favorite by the user. */
	isFavorite?: boolean | null;
	/** Nutrition content (calories, carbs, fats, proteins, etc.) for this food. */
	nutritionContents?: Array<GarminNutritionContentDTO> | null;
};

/** Represents an image of a food item in a specific size. */
export type GarminFoodImageDTO = {
	/** Type of the image (e.g., 0 for default) */
	imageType?: string | null;
	/** URL of the food image */
	imageUrl?: string | null;
};

/** Metadata for food items. */
export type GarminFoodMetadataDTO = {
	/** Brand name for this food. */
	brandName?: string | null;
	/** The custom food type identifier. FOOD or RECIPE */
	customFoodType?: string | null;
	/** Unique identifier for this food as defined by the system. */
	foodId?: string | null;
	/** URL to get image of the food from the client. */
	foodImageUrl?: string | null;
	/** Nutrition content (calories, carbs, fats, proteins, etc.) for this food for various serving size. */
	foodName?: string | null;
	/** Type of the food Generic or Brand. Only populated for food from FatSecret data source. */
	foodType?: string | null;
	/** Image UUID for the food. */
	imageUuid?: string | null;
	/** Language Code for this food. */
	languageCode?: string | null;
	/** Region Code for this food. */
	regionCode?: string | null;
	/** Source for this food. */
	source?: string | null;
};

export type GarminGarminUUID = {
	leastSignificantBits?: number | null;
	mostSignificantBits?: number | null;
	baseUUID?: string | null;
};

export type GarminGradeValueDTO = {
	/** Key identifying the climbing grade within the specified scale. For example, _5_1 represents grade 5.1 on the YDS scale. */
	valueKey?: string | null;
	scale?: string | null;
};

/** Contains information about heart rate. Values are given in beats-per-minute (BPM). */
export type GarminHeartRateV2DTO = {
	/** Minimum 2-minute average heart rate for the day, or the absolute minimum if no 2-minute average is available. */
	minValue?: number | null;
	/** Maximum 2-minute average heart rate for the day, or the absolute maximum if no 2-minute average is available. */
	maxValue?: number | null;
	/** Resting heart rate for the day, or the absolute minimum if no resting value is available. */
	restingValue?: number | null;
	/** Number of abnormal heart rate alerts for the day. */
	alertCount?: number | null;
};

export type GarminHeartRateValueDescriptorDTO = {
	index?: number | null;
	/** Name of the column described: timestamp or heartrate. */
	key?: string | null;
};

/** Heart rate zone configuration for a sport. */
export type GarminHeartRateZonesDTO = {
	/** Training method used to calculate the heart rate zones. */
	trainingMethod?: string | null;
	/** Resting heart rate used to calculate the zones. */
	restingHeartRateUsed?: number | null;
	/** Lactate threshold heart rate used to calculate the zones. */
	lactateThresholdHeartRateUsed?: number | null;
	/** Lower boundary of heart rate zone 1. */
	zone1Floor?: number | null;
	/** Lower boundary of heart rate zone 2. */
	zone2Floor?: number | null;
	/** Lower boundary of heart rate zone 3. */
	zone3Floor?: number | null;
	/** Lower boundary of heart rate zone 4. */
	zone4Floor?: number | null;
	/** Lower boundary of heart rate zone 5. */
	zone5Floor?: number | null;
	/** Maximum heart rate used to calculate the zones. */
	maxHeartRateUsed?: number | null;
	/** Indicates whether the resting heart rate is automatically updated. */
	restingHrAutoUpdateUsed?: boolean | null;
	/** Sport for which the heart rate zones are configured. */
	sport?: string | null;
};

export type GarminHrvChartDTO = {
	userProfilePk?: number | null;
	hrvSummary?: GarminHrvSummaryDTO | null;
	/** The list of individual HRV readings */
	hrvReadings?: Array<GarminHrvReadingDTO> | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	startTimestampGMT?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	endTimestampGMT?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	startTimestampLocal?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	endTimestampLocal?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	sleepStartTimestampGMT?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	sleepEndTimestampGMT?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	sleepStartTimestampLocal?: string | number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	sleepEndTimestampLocal?: string | number | null;
};

export type GarminHrvDailySummaryDTO = {
	hrvSummaries?: Array<GarminHrvSummaryDTO> | null;
	userProfilePk?: number | null;
};

export type GarminHrvReadingDTO = {
	hrvValue?: number | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	readingTimeGMT?: string | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	readingTimeLocal?: string | null;
};

/** Overnight HRV summary data */
export type GarminHrvSummaryDTO = {
	/** simple date in the YYYY-MM-DD format */
	calendarDate?: string | null;
	/** average HRV value for the last 7 days */
	weeklyAvg?: number | null;
	/** average overnight HRV value */
	lastNightAvg?: number | null;
	/** highest overnight average HRV value over a 5-minute period */
	lastNight5MinHigh?: number | null;
	baseline?: GarminBaselineScoreDTO | null;
	/** HRV status */
	status?: string | null;
	feedbackPhrase?: string | null;
	/** iso 8601 timestamp without GMT offset or 'Z' indicator! */
	createTimeStamp?: string | null;
};

export type GarminHydrationContainer = {
	name?: string | null;
	volume?: number | null;
	unit?: string | null;
};

/** Contains information about hydration. All values are given in milliliters (ml). */
export type GarminHydrationV2DTO = {
	/** User's daily hydration goal (this can change day-to-day). */
	goalInMl?: number | null;
	/** User's daily hydration goal (this can change day-to-day). Due to unique client requirements for converting and displaying hydration goals and values, this value is NOT rounded. */
	goalInFractionalMl?: number | null;
	/** Actual water consumed for the day. Due to unique client requirements for converting and displaying hydration goals and values, this value is NOT rounded. */
	consumedInFractionalMl?: number | null;
};

/** Contains information about intensity minutes. */
export type GarminIntensityMinutesV2DTO = {
	/** User's weekly intensity minutes goal. */
	goal?: number | null;
	/** Moderate intensity minutes for the day. */
	moderate?: number | null;
	/** Vigorous intensity minutes for the day. */
	vigorous?: number | null;
};

export type GarminJetLagV2DTO = {
	/** Name of the trip associated with jet lag, if applicable. */
	tripName?: string | null;
};

/** The ending time of the period this meal occupies every day. Some meals might not have set time periods, so this value may be null. If set, the value must be in 24h format and should only include hours and minutes and have no date component. If any time unit smaller than minutes is included, it… */
export type GarminLocalTime = {
	hour?: number | null;
	minute?: number | null;
	nano?: number | null;
	second?: number | null;
} | null;

/** Logged food details. */
export type GarminLoggedFoodDTO = {
	/** Custom Meal Id associated (if any) with the food. */
	customMealId?: number | null;
	/** Partner-provided food images in various sizes. */
	foodImages?: Array<GarminFoodImageDTO> | null;
	foodInactive?: boolean | null;
	foodMetaData?: GarminFoodMetadataDTO | null;
	/** Unique identifier for the custom meal item */
	id?: string | null;
	/** Whether the food is favorited by the user. */
	isFavorite?: boolean | null;
	/** Category of the log event, representing the type of food log action. Possible values: REGULAR_LOG, QUICK_ADD, IMAGE_RECOGNITION, BARCODE etc. */
	logCategory?: string | null;
	/** Unique identifier (UUID) for the food log this event belongs to. */
	logId?: string | null;
	/** Source for this food event. */
	logSource?: string | null;
	/** Timestamp for the initiation/firing of this event; always given as an ISO-8601 timestamp and in the UTC timezone. This timestamp does not need to match the mealDate for this event, as users can update food logs for past and future dates. */
	logTimestamp?: string | number | null;
	/** Time (with date and timezone offset) user picked when user logged the food. */
	mealDateTimeWithOffset?: string | null;
	/** ID of the meal for which this food was logged. */
	mealId?: number | null;
	/** Time (just to the hour as of now) user picked when user logged the food. */
	mealTime?: string | null;
	nutritionContent?: GarminNutritionContentDTO | null;
	/** The number of servings being added/removed. This is NOT the serving size; the given food in each event represents a single serving, regardless of how that serving is defined/measured for that specific food. This field is simply a multiplier to the nutrition content of that serving. */
	servingQty?: number | null;
	/** Type of consumable. FOOD or RECIPE */
	type?: string | null;
};

export type GarminMaxMetDTO = {
	generic?: GarminVO2MaxDTO | null;
	cycling?: GarminVO2MaxDTO | null;
	rowing?: GarminVO2MaxDTO | null;
};

/** Defines a meal (e.g.: breakfast, lunch, dinner, etc.). */
export type GarminMealDTO = {
	/** This is the default name for each meal. Some meals might have their name changed, this allows you to get it's original name.This will ONLY be populated for the GET meals/{date}, PUT meals/{date}, GET meals/range, and GET metadata endpoint */
	defaultMealName?: string | null;
	/** Used to define sort ordering for meal lists; lower numbers will appear earlier, with ties being resolved by sorting alphabetically using the mealName. Meals with no sortIndex will be shown last. */
	displayOrder?: number | null;
	endTime?: (GarminLocalTime | string) | null;
	goals?: GarminNutritionGoalsDTO | null;
	/** Meal ID representing unique Id. */
	mealId?: number | null;
	/** The index of this meal within the complete list of meals belonging to the current user. The index should remain the same over the lifespan of the meal, and this value should be unique across meals belonging to one user. For default meals, this value will be 1 for BREAKFAST, 2 for LUNCH, 3 for… */
	mealIndex?: number | null;
	/** Human-readable name for this meal. */
	mealName?: string | null;
	startTime?: (GarminLocalTime | string) | null;
	/** A flag that indicates whether the meal name has been translated. */
	translated?: boolean | null;
} | null;

/** Summary of nutrients consumed by a user during a given meal on some date. */
export type GarminMealDetailsDTO = {
	/** Foods for this meal time have been logged */
	loggedFoods?: Array<GarminLoggedFoodDTO> | null;
	meal?: GarminMealDTO | null;
	mealNutritionContent?: GarminThinNutritionContentDTO | null;
	mealNutritionGoals?: GarminNutritionGoalsDTO | null;
};

export type GarminMenstrualCycleAnalysisDTO = {
	/** Analysis of the user's cycle type provided by firstbeat algorithm. */
	cycleTypeAnalysis?: GarminCycleTypeAnalysisDTO | null;
	/** Indicates whether perimenopause was detected for the user */
	perimenopauseDetected?: boolean | null;
};

/** Summary of a user's menstrual cycle information. */
export type GarminMenstrualCycleSummaryDTO = {
	/** Menstrual cycle analysis data. */
	analysis?: GarminMenstrualCycleAnalysisDTO | null;
	/** Identifier of the current cycle phase (e.g. menstrual, follicular, ovulation, luteal). */
	currentPhase?: number | null;
	/** The type of cycle recorded. */
	cycleType?: string | null;
	/** The day number within the current cycle. */
	dayInCycle?: number | null;
	/** Number of days remaining until the cycle transitions to its next phase. */
	daysUntilNextPhase?: number | null;
	/** The actual or recorded delivery date, if this cycle corresponds to a pregnancy. */
	deliveryDate?: GarminConnectDate | null;
	/** The estimated due date for pregnancy, if this cycle corresponds to a pregnancy. */
	dueDate?: GarminConnectDate | null;
	/** Modulus value used to select which rotating educational content to display to the user. */
	educationContentMod?: number | null;
	/** The date the cycle ended. */
	endDate?: GarminConnectDate | null;
	feedbackPhrase?: string | null;
	fertileWindowStart?: number | null;
	/** Indicates whether skin temperature data influenced the menstrual cycle tracking (MCT) calculations. */
	isSkinTempMct?: boolean | null;
	/** The total length, in days, of the current cycle phase. */
	lengthOfCurrentPhase?: number | null;
	/** The total length, in days, of the fertile window. */
	lengthOfFertileWindow?: number | null;
	/** The day in the cycle on which the luteal phase begins. */
	lutealPhaseStart?: number | null;
	/** The current week number of pregnancy. */
	numberOfWeek?: number | null;
	/** List of cycles that overlap with this one. */
	overlapCycleList?: Array<GarminOverlapCycle> | null;
	periodLength?: number | null;
	/** Indicates whether this cycle is a predicted cycle rather than a logged one. */
	predictedCycle?: boolean | null;
	/** The predicted total length, in days, of this cycle. */
	predictedCycleLength?: number | null;
	/** The predicted date of ovulation for this cycle. */
	predictedOvulationDate?: GarminConnectDate | null;
	/** Indicates whether this cycle represents a pregnancy rather than a regular menstrual cycle. */
	pregnancyCycle?: boolean | null;
	startDate?: GarminConnectDate | null;
};

export type GarminMetadataDTO = {
	/** Indicates whether the activity's recorded data has not been edited since it was uploaded. False when activity data has been modified, such as by trimming or manually adjusting recorded data. */
	isOriginal?: boolean | null;
	fileFormat?: GarminApplicationFormatDTO | null;
	/** ISO 8601 timestamp in UTC, represented without a GMT offset or trailing 'Z' */
	lastUpdateDate?: string | null;
	/** ISO 8601 timestamp in UTC, represented without a GMT offset or trailing 'Z' */
	uploadedDate?: string | null;
	/** URL of a video uploaded by the user and associated with the activity. Null when no video is associated with the activity. */
	videoUrl?: string | null;
	userInfoDto?: GarminUserInfoDto | null;
	/** Activity identifiers of a multisport activity's child activities, ordered by when each child activity occurred */
	childIds?: Array<number> | null;
	/** Activity types of a multisport activity's child activities, ordered by when each child activity occurred */
	childActivityTypes?: Array<string> | null;
	/** Includes all sensors and accessories associated with activity. */
	sensors?: Array<GarminSensorInfoDTO> | null;
	/** All images uploaded by the user for this activity */
	activityImages?: Array<GarminActivityImageDTO> | null;
	/** Manufacturer that produced the uploaded activity file */
	manufacturer?: string | null;
	/** Total number of laps in the activity, or total number of dives for some apnea dive activities */
	lapCount?: number | null;
	/** Highest e-bike assist mode observed during the activity */
	eBikeMaxAssistModes?: number | null;
	/** Total e-bike battery usage for the entire activity, in percentage points */
	eBikeBatteryUsage?: number | null;
	/** E-bike battery level at the end of the activity, as a percentage */
	eBikeBatteryRemaining?: number | null;
	/** E-bike assist mode identifiers and names recorded during the activity. Entries without an identifier or with a blank name are excluded. */
	eBikeAssistModeInfoDTOList?: Array<GarminEBikeAssistModeInfoDTO> | null;
	/** Indicates whether wind data was used to determine running power for the activity; null when wind is not enabled for running power on the device. */
	hasRunPowerWindData?: boolean | null;
	calendarEventInfo?: GarminCalendarEventInfoDTO | null;
	/** Indicates whether the activity was performed in wheelchair mode or includes a wheelchair exercise workout. */
	isWheelchair?: boolean | null;
	/** Specialized category identifiers for the activity's associated workout. Multiple categories may be returned. */
	specializedWorkoutCategories?: Array<string> | null;
	/** Indicates whether the activity is part of an Epic. */
	hasMultiDayActivities?: boolean | null;
	/** Indicates whether the activity is a personal record. */
	personalRecord?: boolean | null;
	/** Indicates whether the activity's coordinates use the GCJ-02 coordinate system, commonly used for mapping in China. */
	gcj02?: boolean | null;
	/** Indicates whether the user enabled wind data for running power calculations in the device's training settings. */
	runPowerWindDataEnabled?: boolean | null;
	/** Indicates whether the activity has been trimmed to remove part of the original recording. */
	trimmed?: boolean | null;
	/** Indicates whether the activity is identified as manually entered rather than recorded by a device. */
	manualActivity?: boolean | null;
	/** Indicates whether corrected elevation data is used for the activity. Set during upload according to device capabilities and the upload's correction setting; users can also toggle it later. */
	elevationCorrected?: boolean | null;
	/** True when calories were calculated because no calorie measurement was available; the estimate uses activity type, user weight, duration, and distance when available. */
	autoCalcCalories?: boolean | null;
	/** Indicates whether the user marked their activity as a favorite. */
	favorite?: boolean | null;
};

export type GarminMinimalSplitSummaryDTO = {
	/** Number of splits represented by this summary */
	noOfSplits?: number | null;
	/** Maximum grade value and its grading scale for the split */
	maxGradeValue?: GarminGradeValueDTO | null;
	/** The total ascent for the split, in meters */
	totalAscent?: number | null;
	/** The duration for the split, in seconds */
	duration?: number | null;
	/** Identifies the activity feature represented by the split's data, such as an interval, climb, or dive. */
	splitType?: string | null;
	/** Number of climbing routes completed in the split */
	numClimbSends?: number | null;
	/** The maximum elevation gain for the split, in meters */
	maxElevationGain?: number | null;
	/** The average elevation gain for the split, in meters */
	averageElevationGain?: number | null;
	/** The maximum distance for the split, in meters */
	maxDistance?: number | null;
	/** Same as maxDistance, but without precision loss, in meters */
	maxDistanceWithPrecision?: number | null;
	/** The distance for the split, in meters */
	distance?: number | null;
	/** The average speed for the split, in meters per second */
	averageSpeed?: number | null;
	/** The maximum speed for the split, in meters per second */
	maxSpeed?: number | null;
	/** Activity mode associated with the split */
	mode?: string | null;
	/** Number of falls recorded in the split */
	numFalls?: number | null;
	/** The average stress across all active rounds */
	avgStress?: number | null;
	/** The average stress for winning rounds only */
	avgStressWin?: number | null;
	/** The average stress for losing rounds only */
	avgStressLoss?: number | null;
	/** The average stress for draw rounds only */
	avgStressDraw?: number | null;
	/** The number of games won */
	gamesWon?: number | null;
	/** The number of games not won */
	gamesNotWon?: number | null;
	/** The average games won */
	gamesAverageWon?: number | null;
	/** The elevation loss for the split, in meters */
	elevationLoss?: number | null;
	/** The maximum pack weight for the split, in grams */
	maxPackWeight?: number | null;
	/** The average pack weight for the split, in grams */
	avgPackWeight?: number | null;
	/** The maximum duration for the split, in seconds */
	maxDuration?: number | null;
	/** Average reaction time for the split, in seconds */
	avgReactionTime?: number | null;
	/** Minimum reaction time for the split, in seconds */
	minReactionTime?: number | null;
	/** Average distance required to reach maximum speed in the split, in meters */
	avgDistanceToMaxSpeed?: number | null;
	/** Average step frequency during the split, in steps per minute */
	avgStepFrequency?: number | null;
	/** Maximum step frequency value for the split */
	maxStepFrequency?: number | null;
	/** Average step length for the split, in meters */
	avgStepLength?: number | null;
	/** The vertical ratio for the split */
	verticalRatio?: number | null;
	/** The vertical oscillation for the split, in centimeters */
	verticalOscillation?: number | null;
	/** The average ground contact balance left for the split */
	avgGroundContactBalanceLeft?: number | null;
	/** The average ground contact time for the split, in milliseconds */
	avgGroundContactTime?: number | null;
	/** Average stance-time percentage for the split */
	avgStanceTimePercent?: number | null;
};

export type GarminMonitoringEnvironmentValueDescriptorDTO = {
	monEnvValueDescIndex?: number | null;
	/** Name of the column described: timestamp or monitoringEnvironmentLevel. */
	monEnvValueDescKey?: string | null;
};

/** Contains information about movement (i.e.: steps, wheelchair pushes, and floors ascended/descended). Fractional `value`s for floors ascended/descended are resolved by flooring to the nearest lower integer. */
export type GarminMovementV2DTO = {
	steps?: GarminMovementValueV2DTO | null;
	pushes?: GarminMovementValueV2DTO | null;
	floorsAscended?: GarminMovementValueV2DTO | null;
	floorsDescended?: GarminMovementValueV2DTO | null;
};

/** Contains information about movement (e.g.: steps, wheelchair pushes, floors ascended/descended). */
export type GarminMovementValueV2DTO = {
	/** User's daily goal for this type of movement. */
	goal?: number | null;
	/** Actual value for this type of movement for the day. */
	value?: number | null;
	/** The distance traveled for the day as part of this type of movement. Given in meters. */
	distanceInMeters?: number | null;
};

export type GarminMultiValueWellnessChartItemDTO = {
	calendarDate?: string | null;
	/** A map of stress metric names (overallStressLevel, highStressDuration, mediumStressDuration, lowStressDuration, and restStressDuration) to their corresponding values. Durations are provided in seconds. */
	values?: Record<string, number> | null;
};

/** Wrapper containing all nutrition contents tracked by a particular food, meal, or date. */
export type GarminNutritionContentDTO = {
	/** Total added sugars; given in grams (g). */
	addedSugars?: number | null;
	/** Calcium; given in milligrams (mg). */
	calcium?: number | null;
	/** Calories/energy; given in kilocalories (kilocalorie/kcal; i.e.: 4.184 kJ per kcal). */
	calories?: number | null;
	/** Total carbohydrates; given in grams (g). */
	carbs?: number | null;
	/** Cholesterol; given in milligrams (mg). */
	cholesterol?: number | null;
	/** Total fat; given in grams (g). */
	fat?: number | null;
	/** Dietary fiber; given in grams (g). */
	fiber?: number | null;
	/** Iron; given in milligrams (mg). */
	iron?: number | null;
	/** Monounsaturated fat; given in grams (g). */
	monounsaturatedFat?: number | null;
	/** Total units. */
	numberOfUnits?: number | null;
	/** Polyunsaturated fat; given in grams (g). */
	polyunsaturatedFat?: number | null;
	/** Potassium; given in milligrams (mg). */
	potassium?: number | null;
	/** Protein; given in grams (g). */
	protein?: number | null;
	/** Saturated fat; given in grams (g). */
	saturatedFat?: number | null;
	/** Serving ID representing unique serving for a food.There can be multiple servings for same food. */
	servingId?: string | null;
	/** Serving unit of the food. */
	servingUnit?: string | null;
	/** Sodium; given in milligrams (mg). */
	sodium?: number | null;
	/** Total sugars; given in grams (g). */
	sugar?: number | null;
	/** Trans fat; given in grams (g). */
	transFat?: number | null;
	/** Indicates if the unit has a serving size defined. */
	unitHasServing?: boolean | null;
	/** Vitamin A; given in micrograms (mcg). */
	vitaminA?: number | null;
	/** Vitamin C; given in milligrams (mg). */
	vitaminC?: number | null;
	/** Vitamin D; given in micrograms (mcg). */
	vitaminD?: number | null;
};

/** The portion of the daily nutrition goals that have been allocated. */
export type GarminNutritionGoalsDTO = {
	/** Adjusted Daily goal for consumed calories/energy, this includes active calories; given in kilogram calories (kilocalorie/kcal; i.e.: 4.184 kJ per kcal). */
	adjustedCalories?: number | null;
	/** Adjusted Daily goal for consumed carbohydrates, this includes additional carbs added to the base carbs goal, proportional to the additional active calories that were added to adjustedCalories; given in grams (g). */
	adjustedCarbs?: number | null;
	/** Adjusted Daily goal for consumed fat, this includes additional fat added to the base fat goal, proportional to the additional active calories that were added to adjustedCalories; given in grams (g). */
	adjustedFat?: number | null;
	/** Adjusted Daily goal for consumed protein, this includes additional protein added to the base protein goal, proportional to the additional active calories that were added to adjustedCalories; given in grams (g). */
	adjustedProtein?: number | null;
	/** Daily goal for consumed calories/energy; given in kilogram calories (kilocalorie/kcal; i.e.: 4.184 kJ per kcal). */
	calories?: number | null;
	/** Daily goal for consumed carbohydrates; given in grams (g). */
	carbs?: number | null;
	/** Daily goal for consumed fat; given in grams (g). */
	fat?: number | null;
	/** Daily goal for consumed protein; given in grams (g). */
	protein?: number | null;
};

/** Represents a cycle that overlaps with another tracked cycle. */
export type GarminOverlapCycle = {
	/** The length of the menstrual period for this overlapping cycle. */
	periodLength?: number | null;
	startDate?: GarminConnectDate | null;
};

/** Contains information about pulse oximetry. All values are given as percentages 0 to 100. */
export type GarminPulseOxV2DTO = {
	/** Average pulse ox value for the day. */
	avgValue?: number | null;
	/** Minimum pulse ox value for the day. */
	minValue?: number | null;
	/** Latest pulse ox value for the day. */
	latestValue?: number | null;
	/** UTC/GMT timestamp of the latest reading. */
	latestTimestampGmt?: string | number | null;
	/** User's local timestamp of the latest reading. */
	latestTimestampLocal?: string | number | null;
	/** Average monitoring environment altitude for the day. Given as meters above mean sea level. */
	avgAltitudeInMeters?: number | null;
};

/** Contains information about respiration. All values are given in breaths-per-minute. */
export type GarminRespirationV2DTO = {
	/** Average respiration rate for the day. */
	avgValue?: number | null;
	/** Maximum respiration rate for the day. */
	maxValue?: number | null;
	/** Minimum respiration rate for the day. */
	minValue?: number | null;
	/** Latest respiration rate for the day. */
	latestValue?: number | null;
	/** UTC/GMT timestamp of the latest reading (no local equivalent is available). */
	latestTimestampGmt?: string | number | null;
	/** Respiration algorithm used. */
	algorithmVersion?: number | null;
};

export type GarminSPO2AcclimationValueDescriptorDTO = {
	spo2ValueDescIndex?: number | null;
	/** Name of the column described: timestamp, spo2Level, or monitoringEnvironmentLevel. */
	spo2ValueDescKey?: string | null;
};

export type GarminSPO2ValueDescriptorDTO = {
	spo2ValueDescriptorIndex?: number | null;
	spo2ValueDescriptorKey?: string | null;
};

/** Information about a sensor or accessory associated with the activity ignoring built-in sensors and the device that recorded the activity. */
export type GarminSensorInfoDTO = {
	/** Sensor or accessory manufacturer */
	manufacturer?: string | null;
	/** Serial number identifying the sensor or accessory. */
	serialNumber?: number | null;
	/** Product SKU or part number for the accessory, when available, such as a Garmin part number or a Tacx product code. */
	sku?: string | null;
	/** Numeric product identifier from the device information. */
	fitProductNumber?: number | null;
	/** Communication source, such as ANT, ANTPLUS or BLUETOOTH_LOW_ENERGY */
	sourceType?: string | null;
	/** ANT+ device type name, such as HEART_RATE or BIKE_POWER. Applicable to sensors whose sourceType is ANTPLUS. */
	antplusDeviceType?: string | null;
	/** Built-in device type name, such as WHR for a wrist heart rate sensor. Applicable when sourceType is LOCAL */
	localDeviceType?: string | null;
	/** Location of the sensor on the user's body, expressed as a body location name, when known. */
	bodyLocation?: string | null;
	/** Version of the sensor's internal software, when known. */
	softwareVersion?: number | null;
	/** Qualitative battery condition, such as GOOD, OK, or LOW. Distinct from the numeric batteryLevel percentage. */
	batteryStatus?: string | null;
	/** Bluetooth Low Energy device type name, such as HEART_RATE or BIKE_TRAINER. Applicable to sensors whose sourceType is BLUETOOTH_LOW_ENERGY. */
	bleDeviceType?: string | null;
	/** Name of the sensor or accessory product, when available. */
	productName?: string | null;
	/** Remaining sensor battery charge as a percentage, when available. */
	batteryLevel?: number | null;
};

export type GarminSimpleActivityTypeDTO = {
	/** String identifier for the activity type */
	key?: string | null;
	/** Activity type key for the activity type's parent activity type, if any. Parent activity types will have a null parent. */
	parent?: string | null;
};

/** DTO for Sleep Alignment. Also known as the Optimal Sleep Window. */
export type GarminSleepAlignmentDto = {
	userId?: number | null;
	calendarDate?: string | null;
	deviceId?: number | null;
	/** Whether the device used is the user's primary wearable. */
	isPreferredActivityTracker?: boolean | null;
	/** Duration in minutes of the rhythm sleep window. */
	sleepNeedBaselineMins?: number | null;
	/** Start of the optimal sleep window, specified as signed minutes since midnight */
	optimalSleepWindowStartMins?: number | null;
	/** End of the optimal sleep window, specified as signed minutes since midnight */
	optimalSleepWindowEndMins?: number | null;
	/** Status Sleep Alignment feedback. */
	status?: string | null;
	/** Midpoint of the optimal sleep window, specified as signed minutes since midnight. */
	optimalSleepWindowMidpointMins?: number | null;
	/** Midpoint of the last sleep window, specified as signed minutes since midnight. */
	lastSleepMidpointMins?: number | null;
};

/** Sleep need information. */
export type GarminSleepNeedDTO = {
	userProfilePk?: number | null;
	calendarDate?: string | null;
	deviceId?: number | null;
	timestampGmt?: string | number | null;
	/** Baseline sleep need. */
	baseline?: number | null;
	/** Actual/recommended sleep need. */
	actual?: number | null;
	feedback?: string | null;
	/** Numeric code describing feedback relating recent training load to the sleep need. */
	trainingFeedback?: string | null;
	/** Numeric code describing the adjustment applied to the baseline sleep need based on recent sleep history. */
	sleepHistoryAdjustment?: string | null;
	/** Numeric code describing the adjustment applied to the baseline sleep need based on HRV status. */
	hrvAdjustment?: string | null;
	/** Numeric code describing the adjustment applied to the baseline sleep need based on naps taken. */
	napAdjustment?: string | null;
	/** Whether this sleep need value has already been displayed to the user for the day. */
	displayedForTheDay?: boolean | null;
	/** Start of the recommended bedtime range, in minutes since midnight */
	recommendedBedtimeStartMins?: number | null;
	/** End of the recommended bedtime range, in minutes since midnight */
	recommendedBedtimeEndMins?: number | null;
	/** Whether the device used is the user's preferred activity tracker. */
	preferredActivityTracker?: boolean | null;
};

export type GarminSleepScoreItem = {
	/** Numeric value, 0-100, of this sleep score component. */
	value?: number | null;
	/** Qualitative label for the score (EXCELLENT, GOOD, FAIR, POOR, or INVALID). */
	qualifierKey?: string | null;
	/** Lower bound of the optimal range for this score component. */
	optimalStart?: number | null;
	/** Upper bound of the optimal range for this score component. */
	optimalEnd?: number | null;
	/** Lower bound of the optimal range for this score component, in seconds. Only applicable for the light, deep, and REM components. */
	idealStartInSeconds?: number | null;
	/** Upper bound of the optimal range for this score component, in seconds. Only applicable for the light, deep, and REM components. */
	idealEndInSeconds?: number | null;
};

export type GarminSplitSummaryDTO = {
	/** ISO 8601 timestamp in the local time of the activity's time zone, represented without a GMT offset or trailing 'Z' */
	startTimeLocal?: string | null;
	/** ISO 8601 timestamp in UTC, represented without a GMT offset or trailing 'Z' */
	startTimeGMT?: string | null;
	/** The start latitude for the split, in decimal degrees */
	startLatitude?: number | null;
	/** The start longitude for the split, in decimal degrees */
	startLongitude?: number | null;
	/** The distance for the split, in meters */
	distance?: number | null;
	/** The duration for the split, in seconds */
	duration?: number | null;
	/** The moving duration for the split, in seconds */
	movingDuration?: number | null;
	/** The elapsed duration for the split, in seconds */
	elapsedDuration?: number | null;
	/** The elevation gain for the split, in meters */
	elevationGain?: number | null;
	/** The elevation loss for the split, in meters */
	elevationLoss?: number | null;
	/** The maximum elevation for the split, in meters */
	maxElevation?: number | null;
	/** The minimum elevation for the split, in meters */
	minElevation?: number | null;
	/** Average elevation of the activity in meters */
	avgElevation?: number | null;
	/** The average speed for the split, in meters per second */
	averageSpeed?: number | null;
	/** The average moving speed for the split, in meters per second */
	averageMovingSpeed?: number | null;
	/** The maximum speed for the split, in meters per second */
	maxSpeed?: number | null;
	/** The calories for the split, in kilocalories */
	calories?: number | null;
	/** The BMR calories for the split, in kilocalories */
	bmrCalories?: number | null;
	/** The average heart rate for the split, in beats per minute */
	averageHR?: number | null;
	/** The maximum heart rate for the split, in beats per minute */
	maxHR?: number | null;
	/** The minimum heart rate for the split, in beats per minute */
	minHR?: number | null;
	/** The average run cadence for the split, in steps per minute */
	averageRunCadence?: number | null;
	/** The maximum run cadence for the split, in steps per minute */
	maxRunCadence?: number | null;
	/** The maximum lap average run cadence for the split, in steps per minute */
	maxLapAvgRunCadence?: number | null;
	/** The average bike cadence for the split, in revolutions per minute */
	averageBikeCadence?: number | null;
	/** The maximum bike cadence for the split, in revolutions per minute */
	maxBikeCadence?: number | null;
	/** The average swim cadence for the split, in strokes per minute */
	averageSwimCadence?: number | null;
	/** The maximum swim cadence for the split, in strokes per minute */
	maxSwimCadence?: number | null;
	/** The average temperature for the split, in degrees Celsius */
	averageTemperature?: number | null;
	/** The maximum temperature for the split, in degrees Celsius */
	maxTemperature?: number | null;
	/** The minimum temperature for the split, in degrees Celsius */
	minTemperature?: number | null;
	/** The average power for the split, in watts */
	averagePower?: number | null;
	/** The maximum power for the split, in watts */
	maxPower?: number | null;
	/** The maximum power twenty minutes for the split, in watts */
	maxPowerTwentyMinutes?: number | null;
	/** The minimum power for the split, in watts */
	minPower?: number | null;
	/** The normalized power for the split, in watts */
	normalizedPower?: number | null;
	/** The functional threshold power for the split, in watts */
	functionalThresholdPower?: number | null;
	/** The total work for the split, in kilocalories */
	totalWork?: number | null;
	/** The left balance for the split */
	leftBalance?: number | null;
	/** The right balance for the split */
	rightBalance?: number | null;
	/** The left torque effectiveness for the split */
	leftTorqueEffectiveness?: number | null;
	/** The right torque effectiveness for the split */
	rightTorqueEffectiveness?: number | null;
	/** The left pedal smoothness for the split */
	leftPedalSmoothness?: number | null;
	/** The right pedal smoothness for the split */
	rightPedalSmoothness?: number | null;
	/** The ground contact time for the split, in milliseconds */
	groundContactTime?: number | null;
	/** The ground contact balance left for the split */
	groundContactBalanceLeft?: number | null;
	/** Stride length for the split, in centimeters */
	strideLength?: number | null;
	/** The vertical oscillation for the split, in centimeters */
	verticalOscillation?: number | null;
	/** The training effect for the split */
	trainingEffect?: number | null;
	/** The anaerobic training effect for the split */
	anaerobicTrainingEffect?: number | null;
	/** Aerobic training-effect classification for the activity */
	aerobicTrainingEffectMessage?: string | null;
	/** Anaerobic training-effect classification for the activity */
	anaerobicTrainingEffectMessage?: string | null;
	/** The training stress score for the split */
	trainingStressScore?: number | null;
	/** The intensity factor for the split, in percent */
	intensityFactor?: number | null;
	/** Pool length; its unit is provided by unitOfPoolLength. */
	poolLength?: number | null;
	/** Number of active lengths recorded for the split */
	numberOfActiveLengths?: number | null;
	/** Unit used for the pool length value */
	unitOfPoolLength?: GarminUnitDTO | null;
	/** Total number of strokes recorded for the split */
	totalNumberOfStrokes?: number | null;
	/** Average number of strokes per active length for the split */
	averageStrokes?: number | null;
	/** Minimum number of strokes recorded for a length in the split */
	minimumStrokes?: number | null;
	/** The average SWOLF for the split */
	averageSWOLF?: number | null;
	/** The minimum SWOLF for the split */
	minSWOLF?: number | null;
	/** The stroke distance for the split, in meters */
	strokeDistance?: number | null;
	/** Number of standing periods recorded for the split */
	standingCount?: number | null;
	/** The seated time for the split, in seconds */
	seatedTime?: number | null;
	/** The standing time for the split, in seconds */
	standingTime?: number | null;
	/** The maximum seated power for the split, in watts */
	maxSeatedPower?: number | null;
	/** The maximum standing power for the split, in watts */
	maxStandingPower?: number | null;
	/** The average seated power for the split, in watts */
	averageSeatedPower?: number | null;
	/** The average standing power for the split, in watts */
	averageStandingPower?: number | null;
	/** The maximum seated cadence for the split, in revolutions per minute */
	maxSeatedCadence?: number | null;
	/** The maximum standing cadence for the split, in revolutions per minute */
	maxStandingCadence?: number | null;
	/** The average seated cadence for the split, in revolutions per minute */
	averageSeatedCadence?: number | null;
	/** The average standing cadence for the split, in revolutions per minute */
	averageStandingCadence?: number | null;
	/** The left power phase start for the split */
	leftPowerPhaseStart?: number | null;
	/** The left power phase end for the split */
	leftPowerPhaseEnd?: number | null;
	/** The left power phase arc length for the split */
	leftPowerPhaseArcLength?: number | null;
	/** The left power phase arc center for the split */
	leftPowerPhaseArcCenter?: number | null;
	/** The left power phase peak start for the split */
	leftPowerPhasePeakStart?: number | null;
	/** The left power phase peak end for the split */
	leftPowerPhasePeakEnd?: number | null;
	/** The left power phase peak arc length for the split */
	leftPowerPhasePeakArcLength?: number | null;
	/** The left power phase peak arc center for the split */
	leftPowerPhasePeakArcCenter?: number | null;
	/** The left platform center offset for the split, in millimeters */
	leftPlatformCenterOffset?: number | null;
	/** The right power phase start for the split */
	rightPowerPhaseStart?: number | null;
	/** The right power phase end for the split */
	rightPowerPhaseEnd?: number | null;
	/** The right power phase arc length for the split */
	rightPowerPhaseArcLength?: number | null;
	/** The right power phase arc center for the split */
	rightPowerPhaseArcCenter?: number | null;
	/** The right power phase peak start for the split */
	rightPowerPhasePeakStart?: number | null;
	/** The right power phase peak end for the split */
	rightPowerPhasePeakEnd?: number | null;
	/** The right power phase peak arc length for the split */
	rightPowerPhasePeakArcLength?: number | null;
	/** The right power phase peak arc center for the split */
	rightPowerPhasePeakArcCenter?: number | null;
	/** The right platform center offset for the split, in millimeters */
	rightPlatformCenterOffset?: number | null;
	/** The lactate threshold heart rate for the split, in beats per minute */
	lactateThresholdHeartRate?: number | null;
	/** The average G-force for the split, in g */
	averageGforce?: number | null;
	/** The maximum G-force for the split, in g */
	maxGforce?: number | null;
	/** The vertical ratio for the split */
	verticalRatio?: number | null;
	/** The lactate threshold speed for the split, in meters per second */
	lactateThresholdSpeed?: number | null;
	/** The direct functional threshold power for the split, in watts */
	directFunctionalThresholdPower?: number | null;
	/** Distance traveled per stroke for the split, in meters */
	distancePerStroke?: number | null;
	/** The stroke cadence for the split, in strokes per minute */
	strokeCadence?: number | null;
	/** The average stroke distance for the split, in meters */
	averageStrokeDistance?: number | null;
	/** The average stroke cadence for the split, in strokes per minute */
	averageStrokeCadence?: number | null;
	/** The maximum stroke cadence for the split, in strokes per minute */
	maxStrokeCadence?: number | null;
	/** The rider position for the split */
	riderPosition?: number | null;
	/** Numeric representation of the activity start time in GMT */
	startTimeGMTDoubleValue?: number | null;
	/** Total number of exercise repetitions recorded for the split */
	totalExerciseReps?: number | null;
	/** Total number of repetitions recorded for the split */
	totalReps?: number | null;
	/** Total number of exercise sets recorded for the split */
	totalSets?: number | null;
	/** Number of active exercise sets recorded for the split */
	activeSets?: number | null;
	/** Maximum repetition count recorded for a lap in the split */
	maxLapRepCount?: number | null;
	/** The maximum depth for the split, in meters */
	maxDepth?: number | null;
	/** The average depth for the split, in meters */
	averageDepth?: number | null;
	/** The surface interval for the split, in seconds */
	surfaceInterval?: number | null;
	/** The start CNS for the split */
	startCns?: number | null;
	/** The end CNS for the split */
	endCns?: number | null;
	/** The start N2 for the split */
	startN2?: number | null;
	/** The end N2 for the split */
	endN2?: number | null;
	/** The bottom time for the split, in seconds */
	bottomTime?: number | null;
	/** The maximum bottom time for the split, in seconds */
	maxBottomTime?: number | null;
	/** The dive alert associated with the split */
	diveAlert?: string | null;
	/** The end latitude for the split, in decimal degrees */
	endLatitude?: number | null;
	/** The end longitude for the split, in decimal degrees */
	endLongitude?: number | null;
	/** Indicates whether the dive was a decompression dive. */
	isDecoDive?: boolean | null;
	/** Number of floors climbed during the split */
	floorsClimbed?: number | null;
	/** Number of floors descended during the split */
	floorsDescended?: number | null;
	/** The average vertical speed for the split, in meters per second */
	avgVerticalSpeed?: number | null;
	/** The maximum vertical speed for the split, in meters per second */
	maxVerticalSpeed?: number | null;
	/** The perceived workout effort for the split */
	perceivedWorkoutEffort?: number | null;
	/** The flow for the split */
	flow?: number | null;
	/** The grit for the split */
	grit?: number | null;
	/** Number of jumps recorded for the split */
	jumpCount?: number | null;
	/** The calories estimated for the split, in kilocalories */
	caloriesEstimated?: number | null;
	/** The calories consumed for the split, in kilocalories */
	caloriesConsumed?: number | null;
	/** The water estimated for the split, in milliliters */
	waterEstimated?: number | null;
	/** The water consumed for the split, in milliliters */
	waterConsumed?: number | null;
	/** The minimum respiration rate for the split, in breaths per minute */
	minRespirationRate?: number | null;
	/** The maximum respiration rate for the split, in breaths per minute */
	maxRespirationRate?: number | null;
	/** The average respiration rate for the split, in breaths per minute */
	avgRespirationRate?: number | null;
	/** Training-effect label for the activity */
	trainingEffectLabel?: string | null;
	/** The activity training load for the split */
	activityTrainingLoad?: number | null;
	/** The average flow for the split */
	avgFlow?: number | null;
	/** The average grit for the split */
	avgGrit?: number | null;
	/** The minimum activity lap duration for the split, in seconds */
	minActivityLapDuration?: number | null;
	/** The start stress for the split */
	startStress?: number | null;
	/** The end stress for the split */
	endStress?: number | null;
	/** The difference stress for the split */
	differenceStress?: number | null;
	/** The direct workout feel for the split */
	directWorkoutFeel?: number | null;
	/** The direct workout RPE for the split */
	directWorkoutRpe?: number | null;
	/** The direct workout compliance score for the split */
	directWorkoutComplianceScore?: number | null;
	/** The target duration for the split, in seconds */
	targetDuration?: number | null;
	/** The target distance for the split, in meters */
	targetDistance?: number | null;
	/** The target average speed for the split, in meters per second */
	targetAverageSpeed?: number | null;
	/** Total moderate-intensity activity time for the split, in minutes. */
	moderateIntensityMinutes?: number | null;
	/** Total vigorous-intensity activity time for the split, in minutes. */
	vigorousIntensityMinutes?: number | null;
	/** Total number of steps recorded for the split */
	steps?: number | null;
	/** The average stress for the split */
	avgStress?: number | null;
	/** The maximum stress for the split */
	maxStress?: number | null;
	/** The recovery heart rate for the split, in beats per minute */
	recoveryHeartRate?: number | null;
	/** The begin potential stamina for the split */
	beginPotentialStamina?: number | null;
	/** The end potential stamina for the split */
	endPotentialStamina?: number | null;
	/** The minimum available stamina for the split */
	minAvailableStamina?: number | null;
	/** The gain solar activity time for the split, in seconds */
	gainSolarActivityTime?: number | null;
	/** The average solar charge percent for the split */
	avgSolarChargePercent?: number | null;
	/** The average ebike assist level percent for the split */
	avgEbikeAssistLevelPercent?: number | null;
	/** The average grade adjusted speed for the split, in meters per second */
	avgGradeAdjustedSpeed?: number | null;
	/** The average wheelchair cadence for the split, in strokes per minute */
	avgWheelchairCadence?: number | null;
	/** The maximum wheelchair cadence for the split, in strokes per minute */
	maxWheelchairCadence?: number | null;
	/** The average jump rope cadence for the split, in repetitions per minute */
	avgJumpRopeCadence?: number | null;
	/** The maximum jump rope cadence for the split, in repetitions per minute */
	maxJumpRopeCadence?: number | null;
	/** The average elapsed duration vertical speed for the split, in meters per second */
	avgElapsedDurationVerticalSpeed?: number | null;
	/** The surface type unpaved percentage for the split */
	surfaceTypeUnpavedPercentage?: number | null;
	/** The body battery difference between the start and end of the activity */
	differenceBodyBattery?: number | null;
	/** Pack weight (in grams) carried by the user at the start of the activity */
	beginPackWeight?: number | null;
	/** Mechanical impact on the body post activity(equivalent distance in meters) */
	impactLoad?: number | null;
	/** Step Speed Loss metric for a running activity (distance in meters) */
	stepSpeedLoss?: number | null;
	/** Step Speed Loss Percentage metric for a running activity (in percentage) */
	stepSpeedLossPercent?: number | null;
	/** Number of dives recorded in the split */
	diveCount?: number | null;
	/** The duration of the longest pool apnea interval, in seconds */
	longestPoolApneaInterval?: number | null;
	/** Average force applied in the cycling activity (in Newton) */
	avgForce?: number | null;
	/** Max force applied in the cycling activity (in Newton) */
	maxForce?: number | null;
	/** Normalized force applied in the cycling activity (in Newton) */
	normalizedForce?: number | null;
	/** The total pool apnea breath hold time duration, in seconds */
	poolApneaBreathHoldDuration?: number | null;
	/** The average saturated pulse Ox value, in percentage */
	avgSpo2?: number | null;
	/** The minimum saturated pulse Ox value, in percentage */
	minSpo2?: number | null;
	/** The maximum saturated pulse Ox value, in percentage */
	maxSpo2?: number | null;
	/** The carbon offset of the activity expressed in grams of CO2 */
	carbonOffset?: number | null;
	/** Calories burned due to pack weight during the split, in kilocalories */
	packWeightCalories?: number | null;
	/** Message index for the split */
	messageIndex?: number | null;
	/** Identifies the activity feature represented by the split's data, such as an interval, climb, or dive. */
	splitType?: string | null;
	/** Number of splits represented by this summary */
	noOfSplits?: number | null;
	/** The average power target for the split, in watts */
	averagePowerTarget?: number | null;
	/** Number of falls recorded in the split */
	numFalls?: number | null;
	/** Number of climbing routes completed in the split */
	numClimbSends?: number | null;
	/** Number of climbing attempts in the split */
	numClimbsAttempted?: number | null;
	/** Number of climbs completed in the split */
	numClimbsCompleted?: number | null;
	/** The maximum elevation gain for the split, in meters */
	maxElevationGain?: number | null;
	/** The average elevation gain for the split, in meters */
	averageElevationGain?: number | null;
	/** The maximum distance for the split, in meters */
	maxDistance?: number | null;
	/** Same as maxDistance, but without precision loss, in meters */
	maxDistanceWithPrecision?: number | null;
	/** Maximum grade value and its grading scale for the split */
	maxGradeValue?: GarminGradeValueDTO | null;
	/** Activity mode associated with the split */
	mode?: string | null;
	/** The number of games won for the session */
	gamesWon?: number | null;
	/** Swim straightness score for the split */
	swimStraightnessScore?: number | null;
	/** Additional distance caused by deviations from a straight swim path, in meters */
	swimStraightnessExtraDistance?: number | null;
	/** The weighted mean best five maximum speed over ten seconds for the split, in meters per second */
	weightedMeanBestFiveMaxSpeedOverTenSeconds?: number | null;
	/** Maximum piste difficulty rating recorded in the split */
	maxPisteDifficulty?: string | null;
	/** Average reaction time for the split, in seconds */
	avgReactionTime?: number | null;
	/** The minimum reaction time for starting a rep, in seconds */
	minReactionTime?: number | null;
	/** Average step frequency during the split, in steps per minute */
	avgStepFrequency?: number | null;
	/** The maximum frequency of steps during the activity, in steps per minute */
	maxStepFrequency?: number | null;
	/** The ratio of ground contact time to air time, as a percent */
	gctAirTimeRatio?: number | null;
	/** The maximum acceleration during the activity, in meters per second squared */
	maxAcceleration?: number | null;
	/** The average of the maximum accelerations during the activity, in meters per second squared */
	avgMaxAcceleration?: number | null;
	/** The average of the maximum speeds during the activity, in meters per second */
	avgMaxSpeed?: number | null;
	/** Minimum stance (ground-contact) time for the split, in milliseconds */
	minStanceTime?: number | null;
	/** Average stance (ground-contact) time for the split, in milliseconds */
	avgStanceTime?: number | null;
	/** The average stance time (ground contact time) percent */
	avgStanceTimePercent?: number | null;
	/** Average step length for the split, in meters */
	avgStepLength?: number | null;
	/** Maximum step length for the split, in meters */
	maxStepLength?: number | null;
	/** The average distance to reach the max speed of a split, in meters */
	avgDistanceToMaxSpeed?: number | null;
	/** The average pack weight for the split, in grams */
	avgPackWeight?: number | null;
	/** The maximum pack weight for the split, in grams */
	maxPackWeight?: number | null;
	/** The maximum duration in seconds */
	maxDuration?: number | null;
	/** Indicates whether the activity was a decompression dive. */
	decoDive?: boolean | null;
};

export type GarminStepsDailyStatDTO = {
	calendarDate?: string | null;
	/** Total steps taken for the day */
	totalSteps?: number | null;
	/** Total step distance in meters */
	totalDistance?: number | null;
	/** User's step goal for the day */
	stepGoal?: number | null;
};

/** Contains information about stress. Garmin stress levels are given on a scale of 0 to 100. */
export type GarminStressV2DTO = {
	/** Average Garmin stress level. */
	avgLevel?: number | null;
	/** Maximum Garmin stress level. */
	maxLevel?: number | null;
	/** Proportion of time spent in rest. */
	restProportion?: number | null;
	/** Proportion of time spent in activity stress. */
	activityProportion?: number | null;
	/** Proportion of time spent in uncategorized stress. */
	uncategorizedProportion?: number | null;
	/** Proportion of time spent in low stress. */
	lowStressProportion?: number | null;
	/** Proportion of time spent in medium stress. */
	mediumStressProportion?: number | null;
	/** Proportion of time spent in high stress. */
	highStressProportion?: number | null;
	/** Stress qualifier/descriptor for the day. */
	qualifier?: string | null;
	/** Total duration of stress data. */
	totalDurationInMillis?: number | null;
	/** Duration of rest. */
	restDurationInMillis?: number | null;
	/** Duration of activity stress. */
	activityDurationInMillis?: number | null;
	/** Duration of uncategorized stress. */
	uncategorizedDurationInMillis?: number | null;
	/** Duration of low stress. */
	lowStressDurationInMillis?: number | null;
	/** Duration of medium stress. */
	mediumStressDurationInMillis?: number | null;
	/** Duration of high stress. */
	highStressDurationInMillis?: number | null;
};

export type GarminSummarizedActivityDTO = {
	/** Unique identifier of the activity */
	activityId?: number | null;
	/** Name of the activity */
	activityName?: string | null;
	/** User provided description of the activity */
	description?: string | null;
	/** Activity start date and time in the local time zone, in yyyy-MM-dd HH:mm:ss format without a UTC offset */
	startTimeLocal?: string | null;
	/** Activity start date and time in GMT (UTC), in yyyy-MM-dd HH:mm:ss format without a UTC offset suffix */
	startTimeGMT?: string | null;
	/** Activity type for the activity, such as running, cycling, or swimming */
	activityType?: GarminActivityTypeDTO | null;
	/** Event classification associated with the activity */
	eventType?: GarminEventTypeDTO | null;
	/** Comment associated with an activity, including its text, author details, creation and update timestamps, likes, and the requesting user\u0027s edit and delete permissions" */
	comments?: Array<GarminActivityCommentDTO> | null;
	/** Indicates whether the user marked the activity as a favorite. */
	isFavorite?: boolean | null;
	/** Indicates whether the activity is a personal record. */
	isPR?: boolean | null;
	/** Indicates whether calories were automatically calculated for the activity. */
	isAutoCalcCalories?: boolean | null;
	/** Indicates whether the activity is a parent activity. */
	isParent?: boolean | null;
	/** Identifier of the parent activity */
	parentId?: number | null;
	/** The distance for the activity, in meters */
	distance?: number | null;
	/** The duration for the activity, in seconds */
	duration?: number | null;
	/** The elapsed duration for the activity, in seconds */
	elapsedDuration?: number | null;
	/** The moving duration for the activity, in seconds */
	movingDuration?: number | null;
	/** The elevation gain for the activity, in meters */
	elevationGain?: number | null;
	/** The elevation loss for the activity, in meters */
	elevationLoss?: number | null;
	/** The average speed for the activity, in meters per second */
	averageSpeed?: number | null;
	/** The maximum speed for the activity, in meters per second */
	maxSpeed?: number | null;
	/** The start latitude for the activity, in decimal degrees */
	startLatitude?: number | null;
	/** The start longitude for the activity, in decimal degrees */
	startLongitude?: number | null;
	/** Indicates whether the activity has a polyline. */
	hasPolyline?: boolean | null;
	/** Indicates whether the activity has images. */
	hasImages?: boolean | null;
	/** Identifier of the activity owner */
	ownerId?: number | null;
	/** The owner display name associated with the activity */
	ownerDisplayName?: string | null;
	/** The owner full name associated with the activity */
	ownerFullName?: string | null;
	/** The owner profile image url small associated with the activity */
	ownerProfileImageUrlSmall?: string | null;
	/** The owner profile image url medium associated with the activity */
	ownerProfileImageUrlMedium?: string | null;
	/** The owner profile image url large associated with the activity */
	ownerProfileImageUrlLarge?: string | null;
	/** The calories for the activity, in kilocalories */
	calories?: number | null;
	/** The BMR calories for the activity, in kilocalories */
	bmrCalories?: number | null;
	/** The average heart rate for the activity, in beats per minute */
	averageHR?: number | null;
	/** The maximum heart rate for the activity, in beats per minute */
	maxHR?: number | null;
	/** The average running cadence for the activity, in steps per minute */
	averageRunningCadenceInStepsPerMinute?: number | null;
	/** The maximum running cadence for the activity, in steps per minute */
	maxRunningCadenceInStepsPerMinute?: number | null;
	/** The maximum lap average run cadence for the activity, in steps per minute */
	maxLapAvgRunCadence?: number | null;
	/** The average biking cadence in rev per minute for the activity, in revolutions per minute */
	averageBikingCadenceInRevPerMinute?: number | null;
	/** The maximum biking cadence in rev per minute for the activity, in revolutions per minute */
	maxBikingCadenceInRevPerMinute?: number | null;
	/** The average swim cadence in strokes per minute for the activity, in strokes per minute */
	averageSwimCadenceInStrokesPerMinute?: number | null;
	/** The maximum swim cadence in strokes per minute for the activity, in strokes per minute */
	maxSwimCadenceInStrokesPerMinute?: number | null;
	/** The average SWOLF for the activity */
	averageSwolf?: number | null;
	/** Number of active lengths recorded for the activity */
	activeLengths?: number | null;
	/** Total number of steps recorded for the activity */
	steps?: number | null;
	/** Number of likes associated with the activity */
	numberOfActivityLikes?: number | null;
	/** Number of comments associated with the activity */
	numberOfActivityComments?: number | null;
	/** Indicates whether the current user has liked the activity. */
	likedByUser?: boolean | null;
	/** Indicates whether the current user has commented on the activity. */
	commentedByUser?: boolean | null;
	/** List of activity like display names values associated with the activity */
	activityLikeDisplayNames?: Array<string> | null;
	/** List of activity like full names values associated with the activity */
	activityLikeFullNames?: Array<string> | null;
	/** List of activity like profile image urls values associated with the activity */
	activityLikeProfileImageUrls?: Array<string> | null;
	/** The requestor relationship associated with the activity */
	requestorRelationship?: string | null;
	/** Additional AccessControlRule details for the activity */
	privacy?: GarminAccessControlRuleDTO | null;
	/** Pool length, in centimeters. The current implementation returns the normalized value without conversion, even when unitOfPoolLength indicates meters or yards. */
	poolLength?: number | null;
	/** Unit used for the pool length value */
	unitOfPoolLength?: GarminUnitDTO | null;
	/** Indicates whether the activity has a video. */
	hasVideo?: boolean | null;
	/** The video url associated with the activity */
	videoUrl?: string | null;
	/** Activity start timestamp, in milliseconds since the Unix epoch (1970-01-01T00:00:00Z) */
	beginTimestamp?: number | null;
	/** Identifier of the sport type */
	sportTypeId?: number | null;
	/** The average power for the activity, in watts */
	avgPower?: number | null;
	/** The maximum power for the activity, in watts */
	maxPower?: number | null;
	/** The aerobic training effect for the activity */
	aerobicTrainingEffect?: number | null;
	/** The anaerobic training effect for the activity */
	anaerobicTrainingEffect?: number | null;
	/** Total number of strokes recorded for the activity */
	strokes?: number | null;
	/** The norm power for the activity, in watts */
	normPower?: number | null;
	/** The left balance for the activity */
	leftBalance?: number | null;
	/** The right balance for the activity */
	rightBalance?: number | null;
	/** The average left balance for the activity */
	avgLeftBalance?: number | null;
	/** Maximum average power over a 20-minute interval for the activity, in watts */
	max20MinPower?: number | null;
	/** The average vertical oscillation for the activity, in centimeters */
	avgVerticalOscillation?: number | null;
	/** The average ground contact time for the activity, in milliseconds */
	avgGroundContactTime?: number | null;
	/** Average stride length for the activity, in centimeters */
	avgStrideLength?: number | null;
	/** The average fractional cadence for the activity, in steps per minute */
	avgFractionalCadence?: number | null;
	/** The maximum fractional cadence for the activity, in steps per minute */
	maxFractionalCadence?: number | null;
	/** The training stress score for the activity */
	trainingStressScore?: number | null;
	/** The intensity factor for the activity, expressed as a percentage in decimal form (for example, 0.80 represents 80%) */
	intensityFactor?: number | null;
	/** The vo2max value for the activity */
	vO2MaxValue?: number | null;
	/** The average vertical ratio for the activity */
	avgVerticalRatio?: number | null;
	/** The average ground contact balance for the activity */
	avgGroundContactBalance?: number | null;
	/** Lactate-threshold heart rate for the activity, in beats per minute */
	lactateThresholdBpm?: number | null;
	/** The lactate threshold speed for the activity, in centimeters per millisecond */
	getlactateThresholdSpeed?: number | null;
	/** The maximum FTP for the activity, in watts */
	maxFtp?: number | null;
	/** The average stroke distance for the activity, in centimeters */
	avgStrokeDistance?: number | null;
	/** The average stroke cadence for the activity, in strokes per minute */
	avgStrokeCadence?: number | null;
	/** The maximum stroke cadence for the activity, in strokes per minute */
	maxStrokeCadence?: number | null;
	/** Average number of strokes per active length for the activity */
	avgStrokes?: number | null;
	/** Minimum number of strokes recorded for a length in the activity */
	minStrokes?: number | null;
	/** The minimum temperature for the activity, in degrees Celsius */
	minTemperature?: number | null;
	/** The maximum temperature for the activity, in degrees Celsius */
	maxTemperature?: number | null;
	/** The minimum elevation for the activity, in meters */
	minElevation?: number | null;
	/** The maximum elevation for the activity, in meters */
	maxElevation?: number | null;
	/** The average elevation of the activity in meters */
	avgElevation?: number | null;
	/** The average double cadence for the activity, in steps per minute */
	avgDoubleCadence?: number | null;
	/** The maximum double cadence for the activity, in steps per minute */
	maxDoubleCadence?: number | null;
	/** Indicates whether elevation data for the activity has been corrected. */
	isElevationCorrected?: boolean | null;
	/** List of SummarizedExerciseSet values associated with the activity */
	summarizedExerciseSets?: Array<GarminSummarizedExerciseSet> | null;
	/** The maximum depth for the activity, in centimeters */
	maxDepth?: number | null;
	/** The average depth for the activity, in centimeters */
	avgDepth?: number | null;
	/** The surface interval for the activity, in milliseconds */
	surfaceInterval?: number | null;
	/** The start N2 for the activity */
	startN2?: number | null;
	/** The end N2 for the activity */
	endN2?: number | null;
	/** The start CNS for the activity */
	startCns?: number | null;
	/** The end CNS for the activity */
	endCns?: number | null;
	/** Indicates whether the dive was a decompression dive. */
	isDecoDive?: boolean | null;
	/** Additional SummarizedDiveInfo details for the activity */
	summarizedDiveInfo?: GarminSummarizedDiveInfoDTO | null;
	/** Number of dives recorded in the activity */
	diveCount?: number | null;
	/** List of UserInfoDto values associated with the activity */
	activityLikeAuthors?: Array<GarminUserInfoDto> | null;
	/** The average vertical speed for the activity, in meters per second */
	avgVerticalSpeed?: number | null;
	/** The maximum vertical speed for the activity, in meters per second */
	maxVerticalSpeed?: number | null;
	/** Number of floors climbed during the activity */
	floorsClimbed?: number | null;
	/** Number of floors descended during the activity */
	floorsDescended?: number | null;
	/** The manufacturer associated with the activity */
	manufacturer?: string | null;
	/** Sequential dive number for the activity */
	diveNumber?: number | null;
	/** Location name associated with the activity */
	locationName?: string | null;
	/** The bottom time for the activity, in seconds */
	bottomTime?: number | null;
	/** Number of laps recorded for the activity */
	lapCount?: number | null;
	/** The end latitude for the activity, in decimal degrees */
	endLatitude?: number | null;
	/** The end longitude for the activity, in decimal degrees */
	endLongitude?: number | null;
	/** The flow for the activity */
	flow?: number | null;
	/** The grit for the activity */
	grit?: number | null;
	/** Number of jumps recorded for the activity */
	jumpCount?: number | null;
	/** The energy expenditure estimated for the activity, in kilojoules */
	caloriesEstimated?: number | null;
	/** The energy consumed for the activity, in kilojoules */
	caloriesConsumed?: number | null;
	/** The water estimated for the activity, in milliliters */
	waterEstimated?: number | null;
	/** The water consumed for the activity, in milliliters */
	waterConsumed?: number | null;
	/** Maximum average power over a 1-second interval for the activity, in watts */
	maxAvgPower_1?: number | null;
	/** Maximum average power over a 2-second interval for the activity, in watts */
	maxAvgPower_2?: number | null;
	/** Maximum average power over a 5-second interval for the activity, in watts */
	maxAvgPower_5?: number | null;
	/** Maximum average power over a 10-second interval for the activity, in watts */
	maxAvgPower_10?: number | null;
	/** Maximum average power over a 20-second interval for the activity, in watts */
	maxAvgPower_20?: number | null;
	/** Maximum average power over a 30-second interval for the activity, in watts */
	maxAvgPower_30?: number | null;
	/** Maximum average power over a 60-second interval for the activity, in watts */
	maxAvgPower_60?: number | null;
	/** Maximum average power over a 120-second interval for the activity, in watts */
	maxAvgPower_120?: number | null;
	/** Maximum average power over a 300-second interval for the activity, in watts */
	maxAvgPower_300?: number | null;
	/** Maximum average power over a 600-second interval for the activity, in watts */
	maxAvgPower_600?: number | null;
	/** Maximum average power over a 1200-second interval for the activity, in watts */
	maxAvgPower_1200?: number | null;
	/** Maximum average power over a 1800-second interval for the activity, in watts */
	maxAvgPower_1800?: number | null;
	/** Maximum average power over a 3600-second interval for the activity, in watts */
	maxAvgPower_3600?: number | null;
	/** Maximum average power over a 7200-second interval for the activity, in watts */
	maxAvgPower_7200?: number | null;
	/** Maximum average power over a 18000-second interval for the activity, in watts */
	maxAvgPower_18000?: number | null;
	/** Indicates whether the activity is excluded from power curve reports. */
	excludeFromPowerCurveReports?: boolean | null;
	/** Total number of exercise sets recorded for the activity */
	totalSets?: number | null;
	/** Number of active exercise sets recorded for the activity */
	activeSets?: number | null;
	/** Total number of repetitions recorded for the activity */
	totalReps?: number | null;
	/** The minimum respiration rate for the activity, in breaths per minute */
	minRespirationRate?: number | null;
	/** The maximum respiration rate for the activity, in breaths per minute */
	maxRespirationRate?: number | null;
	/** The average respiration rate for the activity, in breaths per minute */
	avgRespirationRate?: number | null;
	/** Training-effect label for the activity */
	trainingEffectLabel?: string | null;
	/** The activity training load for the activity */
	activityTrainingLoad?: number | null;
	/** The average flow for the activity */
	avgFlow?: number | null;
	/** The average grit for the activity */
	avgGrit?: number | null;
	/** The minimum activity lap duration for the activity, in seconds */
	minActivityLapDuration?: number | null;
	/** The average stress for the activity */
	avgStress?: number | null;
	/** The start stress for the activity */
	startStress?: number | null;
	/** The end stress for the activity */
	endStress?: number | null;
	/** The difference stress for the activity */
	differenceStress?: number | null;
	/** The maximum stress for the activity */
	maxStress?: number | null;
	/** Aerobic training-effect classification for the activity */
	aerobicTrainingEffectMessage?: string | null;
	/** Anaerobic training-effect classification for the activity */
	anaerobicTrainingEffectMessage?: string | null;
	/** Summary measurements for the activity splits */
	splitSummaries?: Array<GarminMinimalSplitSummaryDTO> | null;
	/** Indicates whether the activity was recorded manually. */
	isManualActivity?: boolean | null;
	/** The moderate intensity duration for the activity, in minutes */
	moderateIntensityMinutes?: number | null;
	/** The vigorous intensity duration for the activity, in minutes */
	vigorousIntensityMinutes?: number | null;
	/** The maximum bottom time for the activity, in seconds */
	maxBottomTime?: number | null;
	/** Indicates whether the activity has a Seed Firstbeat profile. */
	hasSeedFirstbeatProfile?: boolean | null;
	/** The average grade adjusted speed for the activity, in meters per second */
	avgGradeAdjustedSpeed?: number | null;
	/** The average wheelchair cadence for the activity, in strokes per minute */
	avgWheelchairCadence?: number | null;
	/** The maximum wheelchair cadence for the activity, in strokes per minute */
	maxWheelchairCadence?: number | null;
	/** The average jump rope cadence for the activity, in repetitions per minute */
	avgJumpRopeCadence?: number | null;
	/** The maximum jump rope cadence for the activity, in repetitions per minute */
	maxJumpRopeCadence?: number | null;
	/** The name of the game being played */
	gameName?: string | null;
	/** The difference body battery for the activity */
	differenceBodyBattery?: number | null;
	/** The type of game the activity was recorded */
	gameType?: string | null;
	/** Pack weight carried by the user at the start of the activity, in grams */
	beginPackWeight?: number | null;
	/** the time, in seconds, for the fastest 1000 meter split in the activity */
	fastestSplit_1000?: number | null;
	/** the time, in seconds, for the fastest mile split in the activity */
	fastestSplit_1609?: number | null;
	/** the time, in seconds, for the fastest 5k meter split in the activity */
	fastestSplit_5000?: number | null;
	/** the time, in seconds, for the fastest 10k meter split in the activity */
	fastestSplit_10000?: number | null;
	/** the time, in seconds, for the fastest half marathon split in the activity */
	fastestSplit_21098?: number | null;
	/** the time, in seconds, for the fastest marathon split in the activity */
	fastestSplit_42195?: number | null;
	/** the time, in seconds, for the fastest 40k split in the activity */
	fastestSplit_40000?: number | null;
	/** the time, in seconds, for the fastest 100 meter split in the activity */
	fastestSplit_100?: number | null;
	/** the time, in seconds, for the fastest 400 meter split in the activity */
	fastestSplit_400?: number | null;
	/** the time, in seconds, for the fastest 750 meter split in the activity */
	fastestSplit_750?: number | null;
	/** the time, in seconds, for the fastest 1500 meter split in the activity */
	fastestSplit_1500?: number | null;
	/** the time, in seconds, for the fastest 100 yard (actually 91.44 meter) split in the activity */
	fastestSplit_91?: number | null;
	/** the time, in seconds, for the fastest 500 yard (actually 457.2 meter) split in the activity */
	fastestSplit_457?: number | null;
	/** the time, in seconds, for the fastest 1000 yard (actually 914.4 meter) split in the activity */
	fastestSplit_914?: number | null;
	/** the time, in seconds, for the fastest 1650 yard (actually 1508.76 meter) split in the activity */
	fastestSplit_1508?: number | null;
	/** Impact on the body post activity(equivalent distance in meters) */
	impactLoad?: number | null;
	/** Step Speed Loss metric for a running activity, expressed as a distance in centimeters */
	avgStepSpeedLoss?: number | null;
	/** Step Speed Loss Percentage metric for a running activity, expressed as a percentage */
	avgStepSpeedLossPercent?: number | null;
	/** The number of seconds that the user's heart rate was in zone 1 */
	hrTimeInZone_1?: number | null;
	/** The number of seconds that the user's heart rate was in zone 2 */
	hrTimeInZone_2?: number | null;
	/** The number of seconds that the user's heart rate was in zone 3 */
	hrTimeInZone_3?: number | null;
	/** The number of seconds that the user's heart rate was in zone 4 */
	hrTimeInZone_4?: number | null;
	/** The number of seconds that the user's heart rate was in zone 5 */
	hrTimeInZone_5?: number | null;
	/** The number of seconds that the user's power was in zone 1 */
	powerTimeInZone_1?: number | null;
	/** The number of seconds that the user's power was in zone 2 */
	powerTimeInZone_2?: number | null;
	/** The number of seconds that the user's power was in zone 3 */
	powerTimeInZone_3?: number | null;
	/** The number of seconds that the user's power was in zone 4 */
	powerTimeInZone_4?: number | null;
	/** The number of seconds that the user's power was in zone 5 */
	powerTimeInZone_5?: number | null;
	/** The number of seconds that the user's power was in zone 6 */
	powerTimeInZone_6?: number | null;
	/** The number of seconds that the user's power was in zone 7 */
	powerTimeInZone_7?: number | null;
	/** The duration of the longest pool apnea interval, in seconds */
	longestPoolApneaInterval?: number | null;
	/** Average force applied in the cycling activity (in Newton) */
	avgForce?: number | null;
	/** Max force applied in the cycling activity (in Newton) */
	maxForce?: number | null;
	/** Normalized force applied in the cycling activity (in Newton) */
	normalizedForce?: number | null;
	/** The total pool apnea breath hold time duration, in seconds */
	poolApneaBreathHoldDuration?: number | null;
	/** Display unit preferences reported by the device */
	deviceDisplayUnitsDTO?: GarminDeviceDisplayUnitsDTO | null;
	/** Activity end date and time in GMT (UTC), in yyyy-MM-dd HH:mm:ss format without a UTC offset suffix */
	endTimeGMT?: string | null;
	/** Indicates whether the dive meets the qualifying criteria. */
	qualifyingDive?: boolean | null;
	/** UUIDs of multiDayActivities, the activity is part of */
	multiDayActivityUUIDs?: Array<string> | null;
	/** UUID of the activity */
	activityUUID?: string | null;
	/** The carbon offset achieved with this activity expressed in grams */
	carbonOffset?: number | null;
	/** Calories burned due to pack weight during the activity, in kilocalories */
	packWeightCalories?: number | null;
	/** The time spent in the standing position during a cycling activity, in seconds */
	standingTime?: number | null;
	/** The time spent in the seated position during a cycling activity, in seconds */
	seatedTime?: number | null;
	/** The max power while in the standing position during a cycling activity, in watts */
	maxStandingPower?: number | null;
	/** The max power while in the seated position during a cycling activity, in watts */
	maxSeatedPower?: number | null;
	/** The average power while in the standing position during a cycling activity, in watts */
	avgStandingPower?: number | null;
	/** The average power while in the seated position during a cycling activity, in watts */
	avgSeatedPower?: number | null;
	/** Indicates whether the activity is a parent activity. */
	parent?: boolean | null;
	/** Indicates whether the activity was a decompression dive. */
	decoDive?: boolean | null;
	/** Indicates whether elevation data for the activity has been corrected. */
	elevationCorrected?: boolean | null;
	/** Indicates whether the activity is a personal record. */
	pr?: boolean | null;
	/** Indicates whether the activity was recorded manually. */
	manualActivity?: boolean | null;
	/** Indicates whether the user marked the activity as a favorite. */
	favorite?: boolean | null;
	/** Indicates whether calories were automatically calculated for the activity. */
	autoCalcCalories?: boolean | null;
};

export type GarminSummarizedDiveGasDTO = {
	/** Helium content of the gas mixture, as a percentage */
	heliumContent?: number | null;
	/** Oxygen content of the gas mixture, as a percentage */
	oxygenContent?: number | null;
	/** Index of the gas mixture in the dive configuration */
	gasIndex?: number | null;
	/** Gas mode code for the dive configuration */
	gasMode?: number | null;
};

export type GarminSummarizedDiveInfoDTO = {
	/** Diver weight; its unit is provided by weightUnit. */
	weight?: number | null;
	/** Additional Unit details for the dive */
	weightUnit?: GarminUnitDTO | null;
	/** Dive visibility; its unit is provided by visibilityUnit. */
	visibility?: number | null;
	/** Additional Unit details for the dive */
	visibilityUnit?: GarminUnitDTO | null;
	/** The surface condition associated with the dive */
	surfaceCondition?: string | null;
	/** The current associated with the dive */
	current?: string | null;
	/** Water type code used for the dive settings */
	waterType?: number | null;
	/** Water density in kilograms per cubic meter */
	waterDensity?: number | null;
	/** Gas mixtures recorded for the dive */
	summarizedDiveGases?: Array<GarminSummarizedDiveGasDTO> | null;
	/** Total time spent at the surface, in seconds */
	totalSurfaceTime?: number | null;
};

export type GarminSummarizedExerciseSet = {
	/** The category associated with the exercise set */
	category?: string | null;
	/** The sub category associated with the exercise set */
	subCategory?: string | null;
	/** The number of reps for the exercise set */
	reps?: number | null;
	/** Exercise volume, calculated as weight in grams multiplied by repetitions and summed across the exercise sets */
	volume?: number | null;
	/** The duration for the exercise set, in milliseconds */
	duration?: number | null;
	/** The number of sets for the exercise set */
	sets?: number | null;
	/** Maximum weight lifted in the exercise set, in grams */
	maxWeight?: number | null;
	/** Peak power recorded for the exercise set, in watts */
	peakPower?: number | null;
	/** Mean concentric movement velocity, in centimeters per millisecond */
	concentricMeanVelocity?: number | null;
};

export type GarminSummaryDTO = {
	/** ISO 8601 timestamp in the local time of the activity's time zone, represented without a GMT offset or trailing 'Z' */
	startTimeLocal?: string | null;
	/** ISO 8601 timestamp in UTC, represented without a GMT offset or trailing 'Z' */
	startTimeGMT?: string | null;
	/** The start latitude for the activity, in decimal degrees */
	startLatitude?: number | null;
	/** The start longitude for the activity, in decimal degrees */
	startLongitude?: number | null;
	/** The distance for the activity, in meters */
	distance?: number | null;
	/** The duration for the activity, in seconds */
	duration?: number | null;
	/** The moving duration for the activity, in seconds */
	movingDuration?: number | null;
	/** The elapsed duration for the activity, in seconds */
	elapsedDuration?: number | null;
	/** The elevation gain for the activity, in meters */
	elevationGain?: number | null;
	/** The elevation loss for the activity, in meters */
	elevationLoss?: number | null;
	/** The maximum elevation for the activity, in meters */
	maxElevation?: number | null;
	/** The minimum elevation for the activity, in meters */
	minElevation?: number | null;
	/** Average elevation of the activity in meters */
	avgElevation?: number | null;
	/** The average speed for the activity, in meters per second */
	averageSpeed?: number | null;
	/** The average moving speed for the activity, in meters per second */
	averageMovingSpeed?: number | null;
	/** The maximum speed for the activity, in meters per second */
	maxSpeed?: number | null;
	/** The calories for the activity, in kilocalories */
	calories?: number | null;
	/** The BMR calories for the activity, in kilocalories */
	bmrCalories?: number | null;
	/** The average heart rate for the activity, in beats per minute */
	averageHR?: number | null;
	/** The maximum heart rate for the activity, in beats per minute */
	maxHR?: number | null;
	/** The minimum heart rate for the activity, in beats per minute */
	minHR?: number | null;
	/** The average run cadence for the activity, in steps per minute */
	averageRunCadence?: number | null;
	/** The maximum run cadence for the activity, in steps per minute */
	maxRunCadence?: number | null;
	/** The maximum lap average run cadence for the activity, in steps per minute */
	maxLapAvgRunCadence?: number | null;
	/** The average bike cadence for the activity, in revolutions per minute */
	averageBikeCadence?: number | null;
	/** The maximum bike cadence for the activity, in revolutions per minute */
	maxBikeCadence?: number | null;
	/** The average swim cadence for the activity, in strokes per minute */
	averageSwimCadence?: number | null;
	/** The maximum swim cadence for the activity, in strokes per minute */
	maxSwimCadence?: number | null;
	/** The average temperature for the activity, in degrees Celsius */
	averageTemperature?: number | null;
	/** The maximum temperature for the activity, in degrees Celsius */
	maxTemperature?: number | null;
	/** The minimum temperature for the activity, in degrees Celsius */
	minTemperature?: number | null;
	/** The average power for the activity, in watts */
	averagePower?: number | null;
	/** The maximum power for the activity, in watts */
	maxPower?: number | null;
	/** The maximum power twenty minutes for the activity, in watts */
	maxPowerTwentyMinutes?: number | null;
	/** The minimum power for the activity, in watts */
	minPower?: number | null;
	/** The normalized power for the activity, in watts */
	normalizedPower?: number | null;
	/** The functional threshold power for the activity, in watts */
	functionalThresholdPower?: number | null;
	/** The total work for the activity, in kilocalories */
	totalWork?: number | null;
	/** The left balance for the activity */
	leftBalance?: number | null;
	/** The right balance for the activity */
	rightBalance?: number | null;
	/** The left torque effectiveness for the activity */
	leftTorqueEffectiveness?: number | null;
	/** The right torque effectiveness for the activity */
	rightTorqueEffectiveness?: number | null;
	/** The left pedal smoothness for the activity */
	leftPedalSmoothness?: number | null;
	/** The right pedal smoothness for the activity */
	rightPedalSmoothness?: number | null;
	/** The ground contact time for the activity, in milliseconds */
	groundContactTime?: number | null;
	/** The ground contact balance left for the activity */
	groundContactBalanceLeft?: number | null;
	/** Stride length for the activity, in centimeters */
	strideLength?: number | null;
	/** The vertical oscillation for the activity, in centimeters */
	verticalOscillation?: number | null;
	/** The training effect for the activity */
	trainingEffect?: number | null;
	/** The anaerobic training effect for the activity */
	anaerobicTrainingEffect?: number | null;
	/** Aerobic training-effect classification for the activity */
	aerobicTrainingEffectMessage?: string | null;
	/** Anaerobic training-effect classification for the activity */
	anaerobicTrainingEffectMessage?: string | null;
	/** The training stress score for the activity */
	trainingStressScore?: number | null;
	/** The intensity factor for the activity, in percent */
	intensityFactor?: number | null;
	/** Pool length; its unit is provided by unitOfPoolLength. */
	poolLength?: number | null;
	/** Number of active lengths recorded for the activity */
	numberOfActiveLengths?: number | null;
	/** Unit used for the pool length value */
	unitOfPoolLength?: GarminUnitDTO | null;
	/** Total number of strokes recorded for the activity */
	totalNumberOfStrokes?: number | null;
	/** Average number of strokes per active length for the activity */
	averageStrokes?: number | null;
	/** Minimum number of strokes recorded for a length in the activity */
	minimumStrokes?: number | null;
	/** The average SWOLF for the activity */
	averageSWOLF?: number | null;
	/** The minimum SWOLF for the activity */
	minSWOLF?: number | null;
	/** The stroke distance for the activity, in meters */
	strokeDistance?: number | null;
	/** Number of standing periods recorded for the activity */
	standingCount?: number | null;
	/** The seated time for the activity, in seconds */
	seatedTime?: number | null;
	/** The standing time for the activity, in seconds */
	standingTime?: number | null;
	/** The maximum seated power for the activity, in watts */
	maxSeatedPower?: number | null;
	/** The maximum standing power for the activity, in watts */
	maxStandingPower?: number | null;
	/** The average seated power for the activity, in watts */
	averageSeatedPower?: number | null;
	/** The average standing power for the activity, in watts */
	averageStandingPower?: number | null;
	/** The maximum seated cadence for the activity, in revolutions per minute */
	maxSeatedCadence?: number | null;
	/** The maximum standing cadence for the activity, in revolutions per minute */
	maxStandingCadence?: number | null;
	/** The average seated cadence for the activity, in revolutions per minute */
	averageSeatedCadence?: number | null;
	/** The average standing cadence for the activity, in revolutions per minute */
	averageStandingCadence?: number | null;
	/** The left power phase start for the activity */
	leftPowerPhaseStart?: number | null;
	/** The left power phase end for the activity */
	leftPowerPhaseEnd?: number | null;
	/** The left power phase arc length for the activity */
	leftPowerPhaseArcLength?: number | null;
	/** The left power phase arc center for the activity */
	leftPowerPhaseArcCenter?: number | null;
	/** The left power phase peak start for the activity */
	leftPowerPhasePeakStart?: number | null;
	/** The left power phase peak end for the activity */
	leftPowerPhasePeakEnd?: number | null;
	/** The left power phase peak arc length for the activity */
	leftPowerPhasePeakArcLength?: number | null;
	/** The left power phase peak arc center for the activity */
	leftPowerPhasePeakArcCenter?: number | null;
	/** The left platform center offset for the activity, in millimeters */
	leftPlatformCenterOffset?: number | null;
	/** The right power phase start for the activity */
	rightPowerPhaseStart?: number | null;
	/** The right power phase end for the activity */
	rightPowerPhaseEnd?: number | null;
	/** The right power phase arc length for the activity */
	rightPowerPhaseArcLength?: number | null;
	/** The right power phase arc center for the activity */
	rightPowerPhaseArcCenter?: number | null;
	/** The right power phase peak start for the activity */
	rightPowerPhasePeakStart?: number | null;
	/** The right power phase peak end for the activity */
	rightPowerPhasePeakEnd?: number | null;
	/** The right power phase peak arc length for the activity */
	rightPowerPhasePeakArcLength?: number | null;
	/** The right power phase peak arc center for the activity */
	rightPowerPhasePeakArcCenter?: number | null;
	/** The right platform center offset for the activity, in millimeters */
	rightPlatformCenterOffset?: number | null;
	/** The lactate threshold heart rate for the activity, in beats per minute */
	lactateThresholdHeartRate?: number | null;
	/** The average G-force for the activity, in g */
	averageGforce?: number | null;
	/** The maximum G-force for the activity, in g */
	maxGforce?: number | null;
	/** The vertical ratio for the activity */
	verticalRatio?: number | null;
	/** The lactate threshold speed for the activity, in meters per second */
	lactateThresholdSpeed?: number | null;
	/** The direct functional threshold power for the activity, in watts */
	directFunctionalThresholdPower?: number | null;
	/** Distance traveled per stroke for the activity, in meters */
	distancePerStroke?: number | null;
	/** The stroke cadence for the activity, in strokes per minute */
	strokeCadence?: number | null;
	/** The average stroke distance for the activity, in meters */
	averageStrokeDistance?: number | null;
	/** The average stroke cadence for the activity, in strokes per minute */
	averageStrokeCadence?: number | null;
	/** The maximum stroke cadence for the activity, in strokes per minute */
	maxStrokeCadence?: number | null;
	/** The rider position for the activity */
	riderPosition?: number | null;
	/** Numeric representation of the activity start time in GMT */
	startTimeGMTDoubleValue?: number | null;
	/** Total number of exercise repetitions recorded for the activity */
	totalExerciseReps?: number | null;
	/** Total number of repetitions recorded for the activity */
	totalReps?: number | null;
	/** Total number of exercise sets recorded for the activity */
	totalSets?: number | null;
	/** Number of active exercise sets recorded for the activity */
	activeSets?: number | null;
	/** Maximum repetition count recorded for a lap in the activity */
	maxLapRepCount?: number | null;
	/** The maximum depth for the activity, in meters */
	maxDepth?: number | null;
	/** The average depth for the activity, in meters */
	averageDepth?: number | null;
	/** The surface interval for the activity, in seconds */
	surfaceInterval?: number | null;
	/** The start CNS for the activity */
	startCns?: number | null;
	/** The end CNS for the activity */
	endCns?: number | null;
	/** The start N2 for the activity */
	startN2?: number | null;
	/** The end N2 for the activity */
	endN2?: number | null;
	/** The bottom time for the activity, in seconds */
	bottomTime?: number | null;
	/** The maximum bottom time for the activity, in seconds */
	maxBottomTime?: number | null;
	/** The dive alert associated with the activity */
	diveAlert?: string | null;
	/** The end latitude for the activity, in decimal degrees */
	endLatitude?: number | null;
	/** The end longitude for the activity, in decimal degrees */
	endLongitude?: number | null;
	/** Indicates whether the dive was a decompression dive. */
	isDecoDive?: boolean | null;
	/** Number of floors climbed during the activity */
	floorsClimbed?: number | null;
	/** Number of floors descended during the activity */
	floorsDescended?: number | null;
	/** The average vertical speed for the activity, in meters per second */
	avgVerticalSpeed?: number | null;
	/** The maximum vertical speed for the activity, in meters per second */
	maxVerticalSpeed?: number | null;
	/** The perceived workout effort for the activity */
	perceivedWorkoutEffort?: number | null;
	/** The flow for the activity */
	flow?: number | null;
	/** The grit for the activity */
	grit?: number | null;
	/** Number of jumps recorded for the activity */
	jumpCount?: number | null;
	/** The calories estimated for the activity, in kilocalories */
	caloriesEstimated?: number | null;
	/** The calories consumed for the activity, in kilocalories */
	caloriesConsumed?: number | null;
	/** The water estimated for the activity, in milliliters */
	waterEstimated?: number | null;
	/** The water consumed for the activity, in milliliters */
	waterConsumed?: number | null;
	/** The minimum respiration rate for the activity, in breaths per minute */
	minRespirationRate?: number | null;
	/** The maximum respiration rate for the activity, in breaths per minute */
	maxRespirationRate?: number | null;
	/** The average respiration rate for the activity, in breaths per minute */
	avgRespirationRate?: number | null;
	/** Training-effect label for the activity */
	trainingEffectLabel?: string | null;
	/** The activity training load for the activity */
	activityTrainingLoad?: number | null;
	/** The average flow for the activity */
	avgFlow?: number | null;
	/** The average grit for the activity */
	avgGrit?: number | null;
	/** The minimum activity lap duration for the activity, in seconds */
	minActivityLapDuration?: number | null;
	/** The start stress for the activity */
	startStress?: number | null;
	/** The end stress for the activity */
	endStress?: number | null;
	/** The difference stress for the activity */
	differenceStress?: number | null;
	/** The direct workout feel for the activity */
	directWorkoutFeel?: number | null;
	/** The direct workout RPE for the activity */
	directWorkoutRpe?: number | null;
	/** The direct workout compliance score for the activity */
	directWorkoutComplianceScore?: number | null;
	/** The target duration for the activity, in seconds */
	targetDuration?: number | null;
	/** The target distance for the activity, in meters */
	targetDistance?: number | null;
	/** The target average speed for the activity, in meters per second */
	targetAverageSpeed?: number | null;
	/** Total moderate intensity activity time, in minutes. */
	moderateIntensityMinutes?: number | null;
	/** Total vigorous intensity activity time, in minutes. */
	vigorousIntensityMinutes?: number | null;
	/** Total number of steps recorded for the activity */
	steps?: number | null;
	/** The average stress for the activity */
	avgStress?: number | null;
	/** The maximum stress for the activity */
	maxStress?: number | null;
	/** The recovery heart rate for the activity, in beats per minute */
	recoveryHeartRate?: number | null;
	/** The begin potential stamina for the activity */
	beginPotentialStamina?: number | null;
	/** The end potential stamina for the activity */
	endPotentialStamina?: number | null;
	/** The minimum available stamina for the activity */
	minAvailableStamina?: number | null;
	/** The gain solar activity time for the activity, in seconds */
	gainSolarActivityTime?: number | null;
	/** The average solar charge percent for the activity */
	avgSolarChargePercent?: number | null;
	/** The average ebike assist level percent for the activity */
	avgEbikeAssistLevelPercent?: number | null;
	/** The average grade adjusted speed for the activity, in meters per second */
	avgGradeAdjustedSpeed?: number | null;
	/** The average wheelchair cadence for the activity, in strokes per minute */
	avgWheelchairCadence?: number | null;
	/** The maximum wheelchair cadence for the activity, in strokes per minute */
	maxWheelchairCadence?: number | null;
	/** The average jump rope cadence for the activity, in repetitions per minute */
	avgJumpRopeCadence?: number | null;
	/** The maximum jump rope cadence for the activity, in repetitions per minute */
	maxJumpRopeCadence?: number | null;
	/** The average elapsed duration vertical speed for the activity, in meters per second */
	avgElapsedDurationVerticalSpeed?: number | null;
	/** The surface type unpaved percentage for the activity */
	surfaceTypeUnpavedPercentage?: number | null;
	/** The body battery difference between the start and end of the activity */
	differenceBodyBattery?: number | null;
	/** Pack weight (in grams) carried by the user at the start of the activity */
	beginPackWeight?: number | null;
	/** Mechanical impact on the body post activity(equivalent distance in meters) */
	impactLoad?: number | null;
	/** Step Speed Loss metric for a running activity (distance in meters) */
	stepSpeedLoss?: number | null;
	/** Step Speed Loss Percentage metric for a running activity (in percentage) */
	stepSpeedLossPercent?: number | null;
	/** Number of dives recorded in the activity */
	diveCount?: number | null;
	/** The duration of the longest pool apnea interval, in seconds */
	longestPoolApneaInterval?: number | null;
	/** Average force applied in the cycling activity (in Newton) */
	avgForce?: number | null;
	/** Max force applied in the cycling activity (in Newton) */
	maxForce?: number | null;
	/** Normalized force applied in the cycling activity (in Newton) */
	normalizedForce?: number | null;
	/** The total pool apnea breath hold time duration, in seconds */
	poolApneaBreathHoldDuration?: number | null;
	/** The average saturated pulse Ox value, in percentage */
	avgSpo2?: number | null;
	/** The minimum saturated pulse Ox value, in percentage */
	minSpo2?: number | null;
	/** The maximum saturated pulse Ox value, in percentage */
	maxSpo2?: number | null;
	/** The carbon offset of the activity expressed in grams of CO2 */
	carbonOffset?: number | null;
	/** Calories burned due to pack weight during the activity, in kilocalories */
	packWeightCalories?: number | null;
	/** Indicates whether the activity was a decompression dive. */
	decoDive?: boolean | null;
};

/** A summary of a specific type of data associated with the wellness activity. Includes the type of data, the minimum value, maximum value, and average value. */
export type GarminSummaryTypeDataDTO = {
	summaryType?: string | null;
	minValue?: number | null;
	maxValue?: number | null;
	avgValue?: number | null;
};

/** All-day summary of calories and other nutrients consumed by the user on the given date. */
export type GarminThinNutritionContentDTO = {
	/** Calories/energy; given in kilocalories (kilocalorie/kcal; i.e.: 4.184 kJ per kcal). */
	calories?: number | null;
	caloriesPercentage?: number | null;
	/** Total carbohydrates; given in grams (g). */
	carbs?: number | null;
	/** Total protein; given in grams (g). */
	protein?: number | null;
	/** Total fat; given in grams (g). */
	fat?: number | null;
};

/** A summary of the time spent in a specific zone, including which zone, the duration in ms spent in the zone, and the lower boundary of the zone. */
export type GarminTimeInZoneDTO = {
	/** Zone number. */
	zoneNumber?: number | null;
	/** Total time, in milliseconds, spent in this zone during the activity. */
	millisInZone?: number | null;
	/** Lower boundary value defining this zone. */
	zoneLowBoundary?: number | null;
};

/** Time zone associated with the activity */
export type GarminTimeZoneUnitDTO = {
	/** Identifier of the time zone unit */
	unitId?: number | null;
	/** Key identifying the time zone unit, such as America/Chicago */
	unitKey?: string | null;
	/** The IANA time zone identifier from the activity's local time, such as America/Chicago */
	timeZone?: string | null;
};

/** Universally unique identifier */
export type GarminUUID = {
	uuid?: string | null;
};

export type GarminUnitDTO = {
	/** Case-sensitive identifier for the unit of the associated measurement, such as kilogram or pound for weight, or meter or foot for distance. */
	unitKey?: string | null;
};

export type GarminUnitFormatDTO = {
	formatId?: number | null;
	formatKey?: string | null;
	minFraction?: number | null;
	maxFraction?: number | null;
	groupingUsed?: boolean | null;
	displayFormat?: string | null;
};

export type GarminUserDailyHydrationDTO = {
	calendarDate?: string | null;
	/** The amount of hydration consumed for the day, in milliliters. */
	valueInML?: number | null;
	/** The user's hydration goal for the day, in milliliters. */
	goalInML?: number | null;
};

export type GarminUserDailySummaryDto = {
	userProfileId?: number | null;
	displayName?: string | null;
	/** Total calories burned for the day, including basal metabolic rate (BMR) and active calories. */
	totalKilocalories?: number | null;
	/** Active calories burned while moving throughout the day. */
	activeKilocalories?: number | null;
	/** Basal metabolic rate (BMR) calories burned for the day. */
	bmrKilocalories?: number | null;
	/** Calories consumed for the day. */
	consumedKilocalories?: number | null;
	/** Remaining calories for the day. This is calculated as the user's daily calorie goal minus the calories consumed. */
	remainingKilocalories?: number | null;
	/** Total steps taken for the day. */
	totalSteps?: number | null;
	/** The user's net calorie goal for the day. */
	netCalorieGoal?: number | null;
	/** Total distance traveled for the day, in meters, including both steps and activity distance. */
	totalDistanceMeters?: number | null;
	/** Total steps distance traveled for the day, in meters. */
	wellnessDistanceMeters?: number | null;
	userDailySummaryId?: number | null;
	calendarDate?: string | null;
	uuid?: string | null;
	/** User's daily step goal. */
	dailyStepGoal?: number | null;
	/** User's daily pushes goal. */
	dailyPushesGoal?: number | null;
	/** Total distance traveled for the day through wheelchair pushes, in meters. */
	totalPushDistance?: number | null;
	/** Total wheelchair pushes for the day. */
	totalPushes?: number | null;
	/** GMT timestamp of the first wellness data for the day. */
	wellnessStartTimeGmt?: string | null;
	/** Local timestamp of the first wellness data for the day. */
	wellnessStartTimeLocal?: string | null;
	/** GMT timestamp of the last wellness data for the day. */
	wellnessEndTimeGmt?: string | null;
	/** Local timestamp of the last wellness data for the day. */
	wellnessEndTimeLocal?: string | null;
	/** Total duration of wellness data for the day, in milliseconds. */
	durationInMilliseconds?: number | null;
	wellnessDescription?: string | null;
	/** Total seconds spent while highly active */
	highlyActiveSeconds?: number | null;
	/** Total seconds spent while active */
	activeSeconds?: number | null;
	/** Total seconds spent while sedentary */
	sedentarySeconds?: number | null;
	/** Total seconds spent while sleeping */
	sleepingSeconds?: number | null;
	/** Indicates if wellness was uploaded for the day. */
	includesWellnessData?: boolean | null;
	/** Indicates if activity was uploaded for the day. */
	includesActivityData?: boolean | null;
	/** Indicates if calorie consumed data was provided for the day. */
	includesCalorieConsumedData?: boolean | null;
	/** Total number of moderate intensity minutes for the day. */
	moderateIntensityMinutes?: number | null;
	/** Total number of vigorous intensity minutes for the day. */
	vigorousIntensityMinutes?: number | null;
	/** Total floors distance ascended in meters for the day. */
	floorsAscendedInMeters?: number | null;
	/** Total floors distance descended in meters for the day. */
	floorsDescendedInMeters?: number | null;
	/** Total number of floors ascended for the day. */
	floorsAscended?: number | null;
	/** Total number of floors descended for the day. */
	floorsDescended?: number | null;
	/** User's weekly intensity minutes goal. */
	intensityMinutesGoal?: number | null;
	/** User's daily floors ascended goal. */
	userFloorsAscendedGoal?: number | null;
	/** Minimum heart rate for the day. */
	minHeartRate?: number | null;
	/** Maximum heart rate for the day. */
	maxHeartRate?: number | null;
	/** Resting heart rate for the day. */
	restingHeartRate?: number | null;
	/** Average resting heart rate for the last seven days. */
	lastSevenDaysAvgRestingHeartRate?: number | null;
	source?: string | null;
	/** Average stress level for the day. */
	averageStressLevel?: number | null;
	/** Maximum stress level for the day. */
	maxStressLevel?: number | null;
	/** Total duration stress (low, medium, or high) for the day, in seconds. */
	stressDuration?: number | null;
	/** Total duration of 'rest' stress data, in seconds. */
	restStressDuration?: number | null;
	/** Total duration of 'activity' stress data, in seconds. */
	activityStressDuration?: number | null;
	/** Total duration of 'uncategorized' stress data, in seconds. */
	uncategorizedStressDuration?: number | null;
	/** Total duration of stress data from across all categories, in seconds. */
	totalStressDuration?: number | null;
	/** Total duration of 'low' stress data, in seconds. */
	lowStressDuration?: number | null;
	/** Total duration of 'medium' stress data, in seconds. */
	mediumStressDuration?: number | null;
	/** Total duration of 'high' stress data, in seconds. */
	highStressDuration?: number | null;
	/** Percentage of the day spent in stress (low, medium, or high). */
	stressPercentage?: number | null;
	/** Percentage of the day spent in 'rest' stress. */
	restStressPercentage?: number | null;
	/** Percentage of the day spent in 'activity' stress. */
	activityStressPercentage?: number | null;
	/** Percentage of the day spent in 'uncategorized' stress. */
	uncategorizedStressPercentage?: number | null;
	/** Percentage of the day spent in 'low' stress. */
	lowStressPercentage?: number | null;
	/** Percentage of the day spent in 'medium' stress. */
	mediumStressPercentage?: number | null;
	/** Percentage of the day spent in 'high' stress. */
	highStressPercentage?: number | null;
	stressQualifier?: string | null;
	/** Measured awake time, in seconds. */
	measurableAwakeDuration?: number | null;
	/** Measured asleep time, in seconds. */
	measurableAsleepDuration?: number | null;
	lastSyncTimestampGMT?: string | number | null;
	/** Minimum average heart rate for the day, measured over a 2-minute period. */
	minAvgHeartRate?: number | null;
	/** Maximum average heart rate for the day, measured over a 2-minute period. */
	maxAvgHeartRate?: number | null;
	/** Body Battery charged value for the day. */
	bodyBatteryChargedValue?: number | null;
	/** Body Battery drained value for the day. */
	bodyBatteryDrainedValue?: number | null;
	/** Body Battery highest value for the day. */
	bodyBatteryHighestValue?: number | null;
	/** Body Battery lowest value for the day. */
	bodyBatteryLowestValue?: number | null;
	/** Body Battery most recent value. */
	bodyBatteryMostRecentValue?: number | null;
	/** Body Battery charged value during sleep. */
	bodyBatteryDuringSleep?: number | null;
	/** Body Battery value at wake time. */
	bodyBatteryAtWakeTime?: number | null;
	/** Body Battery version. */
	bodyBatteryVersion?: number | null;
	/** Count of abnormal heart rate alerts for the day. */
	abnormalHeartRateAlertsCount?: number | null;
	/** Average Pulse Ox value for the day. */
	averageSpo2?: number | null;
	/** Lowest Pulse Ox value for the day. */
	lowestSpo2?: number | null;
	/** Latest Pulse Ox value for the day. */
	latestSpo2?: number | null;
	/** GMT timestamp of the latest Pulse Ox reading for the day. */
	latestSpo2ReadingTimeGmt?: string | null;
	/** Local timestamp of the latest Pulse Ox reading for the day. */
	latestSpo2ReadingTimeLocal?: string | null;
	/** Average Pulse Ox Acclimation for the day. */
	averageMonitoringEnvironmentAltitude?: number | null;
	/** Most recent Body Battery dynamic feedback event. */
	bodyBatteryDynamicFeedbackEvent?: GarminBodyBatteryDynamicFeedbackEventDTO | null;
	/** End of day Body Battery dynamic feedback event. */
	endOfDayBodyBatteryDynamicFeedbackEvent?: GarminBodyBatteryDynamicFeedbackEventDTO | null;
	/** List of Body Battery factors for the day. */
	bodyBatteryActivityEventList?: Array<GarminBodyBatteryActivityEventDTO> | null;
	/** Indicates if the user is experiencing jet lag on this day. */
	isJetLagDay?: boolean | null;
	/** Name of the trip associated with jet lag, if applicable. */
	jetLagTripName?: string | null;
	/** The amount of hydration consumed for the day, in milliliters. */
	hydrationValueInML?: number | null;
	/** The user's hydration goal for the day, in milliliters. */
	hydrationGoalInML?: number | null;
	/** Average respiration value while awake. */
	avgWakingRespirationValue?: number | null;
	/** Highest respiration value for the day. */
	highestRespirationValue?: number | null;
	/** Lowest respiration value for the day. */
	lowestRespirationValue?: number | null;
	/** Latest respiration value for the day. */
	latestRespirationValue?: number | null;
	latestRespirationTimeGMT?: string | null;
	/** Version of the respiration algorithm used. */
	respirationAlgorithmVersion?: number | null;
};

/** A user's daily summary. Related fields are grouped together (see each nested object's schema for more details). Unless otherwise noted, the following conventions are observed: Dates and timestamps are given as unqualified (no timezone) ISO-8601 strings; durations are given as integer… */
export type GarminUserDailySummaryV2DTO = {
	uuid?: string | null;
	userProfilePk?: number | null;
	calendarDate?: string | null;
	/** The programmatic source of this summary. Values are case insensitive. */
	source?: string | null;
	/** Whether or not wellness data is reflected in this user daily summary. */
	includesWellnessData?: boolean | null;
	/** Whether or not activity data is reflected in this user daily summary. */
	includesActivityData?: boolean | null;
	wellnessChronology?: GarminWellnessChronologyV2DTO | null;
	movement?: (GarminMovementV2DTO | string) | null;
	calories?: GarminCaloriesV2DTO | null;
	heartRate?: GarminHeartRateV2DTO | null;
	intensityMinutes?: GarminIntensityMinutesV2DTO | null;
	stress?: GarminStressV2DTO | null;
	bodyBattery?: GarminBodyBatteryV2DTO | null;
	hydration?: GarminHydrationV2DTO | null;
	respiration?: GarminRespirationV2DTO | null;
	pulseOx?: GarminPulseOxV2DTO | null;
	jetLag?: GarminJetLagV2DTO | null;
};

export type GarminUserGoalDTO = {
	/** Category or source of the weight goal. */
	userGoalCategory?: string | null;
	/** Goal metric. This endpoint returns weight goals measured in grams. */
	userGoalType?: string | null;
	/** Date on which the goal becomes effective. */
	startDate?: GarminConnectDate | null;
	/** Date on which the goal ceases to be effective, when present. */
	endDate?: GarminConnectDate | null;
	/** Display name of the goal. */
	goalName?: string | null;
	/** Target weight in grams. */
	goalValue?: number | null;
	/** Date and time when the goal was last updated. */
	updateDate?: GarminConnectDate | null;
	/** Date and time when the goal was created. */
	createDate?: GarminConnectTimestamp | null;
	/** Period over which the goal is tracked. */
	trackingPeriodType?: string | null;
};

export type GarminUserGoalHighLowRangeDTO = {
	/** Category or source of the weight goal range. */
	userGoalCategory?: string | null;
	/** Goal metric. This endpoint returns weight goal ranges measured in grams. */
	userGoalType?: string | null;
	/** Start date of the weight goal range. */
	startDate?: GarminConnectDate | null;
	/** End date of the weight goal range. */
	endDate?: GarminConnectDate | null;
	/** Lower weight target in grams. */
	lowWeightGoalInGrams?: number | null;
	/** Upper weight target in grams. */
	highWeightGoalInGrams?: number | null;
	/** Week number when the range belongs to a sequential plan. */
	weekNum?: number | null;
	/** Period over which the goal range is tracked. */
	trackingPeriodType?: string | null;
};

export type GarminUserGoalsRangeDTO = {
	/** Individual effective weight goal records. */
	userGoals?: Array<GarminUserGoalDTO> | null;
	/** Effective low/high weight goal ranges. */
	userGoalRanges?: Array<GarminUserGoalHighLowRangeDTO> | null;
};

export type GarminUserInfoDto = {
	userProfilePk?: number | null;
	displayname?: string | null;
	fullname?: string | null;
	profileImageUrlLarge?: string | null;
	profileImageUrlMedium?: string | null;
	profileImageUrlSmall?: string | null;
};

export type GarminUserSettingsDTO = {
	/** The user's display name. */
	displayName?: string | null;
	/** The user's preferred locale. */
	preferredLocale?: string | null;
	/** The user's preferred measurement system. */
	measurementSystem?: string | null;
	/** The user's preferred first day of the week. */
	firstDayOfWeek?: GarminDayOfWeekDTO | null;
	/** The user's preferred number format. */
	numberFormat?: string | null;
	/** The user's preferred time format. */
	timeFormat?: GarminUnitFormatDTO | null;
	/** The user's preferred date format. */
	dateFormat?: GarminUnitFormatDTO | null;
	/** The user's preferred power format. */
	powerFormat?: GarminUnitFormatDTO | null;
	/** The user's preferred heart rate format. */
	heartRateFormat?: GarminUnitFormatDTO | null;
	/** The user's time zone. */
	timeZone?: string | null;
	/** The user's preferred hydration measurement unit. */
	hydrationMeasurementUnit?: string | null;
	hydrationContainers?: Array<GarminHydrationContainer> | null;
	/** The user's preferred glucose measurement unit. */
	glucoseMeasurementUnit?: string | null;
	/** The user's preferred golf distance unit. */
	golfDistanceUnit?: string | null;
	/** The user's preferred golf elevation unit. */
	golfElevationUnit?: string | null;
	/** The user's preferred golf speed unit. */
	golfSpeedUnit?: string | null;
	/** Indicates whether the wheelchair mode is enabled. */
	wheelchairModeEnabled?: boolean | null;
	/** The days of the week the user is available for training. */
	availableTrainingDays?: Array<string> | null;
	/** The days of the week the user prefers for long training sessions. */
	preferredLongTrainingDays?: Array<string> | null;
};

export type GarminVO2MaxDTO = {
	calendarDate?: string | null;
	vo2MaxPreciseValue?: number | null;
	vo2MaxValue?: number | null;
};

/** The video game info for eSport activities */
export type GarminVideoGameInfoDTO = {
	/** The freeform name of the game */
	name?: string | null;
	/** The type of game played */
	type?: string | null;
};

/** Average weight and body composition measurements over a date range. */
export type GarminWeightAverageDTO = {
	/** Start date of the range for which the averages are calculated. DateFormat: epoch milliseconds */
	from?: number | null;
	/** End date of the range for which the averages are calculated. DateFormat: epoch milliseconds */
	until?: number | null;
	/** Average weight over the date range. */
	weight?: number | null;
	/** Average Body Mass Index (BMI) over the date range. */
	bmi?: number | null;
	/** Average body fat percentage over the date range. */
	bodyFat?: number | null;
	/** Average body water percentage over the date range. */
	bodyWater?: number | null;
	/** Average bone mass over the date range. */
	boneMass?: number | null;
	/** Average muscle mass over the date range. */
	muscleMass?: number | null;
	/** Average physique rating over the date range. */
	physiqueRating?: number | null;
	/** Average visceral fat over the date range. */
	visceralFat?: number | null;
	/** Average metabolic age over the date range. */
	metabolicAge?: number | null;
};

/** The recommended weight gain range for a given week of pregnancy. */
export type GarminWeightGoalRangeDTO = {
	/** The upper bound of the recommended weight gain, in grams. */
	highWeightGoalInGrams?: number | null;
	/** The lower bound of the recommended weight gain, in grams. */
	lowWeightGoalInGrams?: number | null;
	/** The pregnancy week number this weight goal range applies to. */
	weekNum?: number | null;
};

/** Represents a range of weight summaries, including daily summaries, the total average, and adjacent weights. */
export type GarminWeightRangeDTO = {
	/** Daily weight summaries within the requested date range. */
	dailyWeightSummaries?: Array<GarminDailyWeightSummary> | null;
	/** Average measurements calculated over the requested date range. */
	totalAverage?: GarminWeightAverageDTO | null;
	/** Latest weight measurement before the requested date range, for graph context. */
	previousDateWeight?: GarminDateWeightDTO | null;
	/** Earliest weight measurement after the requested date range, for graph context. */
	nextDateWeight?: GarminDateWeightDTO | null;
};

export type GarminWellnessActivitySummaryDTO = {
	/** The primary key of the user profile this summary belongs to. */
	userProfilePk?: number | null;
	/** The UUID of the wellness activity. */
	activityUuid?: GarminGarminUUID | null;
	/** The calendar date of the wellness activity summary. */
	calendarDate?: GarminConnectDate | null;
	/** The value belonging to the access control rule associated with this activity summary. 1=public, 2=private, 3=shared with subscribers, 4=shared with group. */
	rulePK?: number | null;
	/** The name of the wellness activity. */
	activityName?: string | null;
	/** Additional notes about the wellness activity. */
	notes?: string | null;
	/** The type of the wellness activity. */
	wellnessActivityType?: string | null;
	/** The start timestamp of the wellness activity in the GMT timezone. */
	startTimestampGMT?: GarminConnectTimestamp | null;
	/** The end timestamp of the wellness activity in the GMT timezone. */
	endTimestampGMT?: GarminConnectTimestamp | null;
	/** The start timestamp of the wellness activity in the local timezone of the user that generated the activity. */
	startTimestampLocal?: GarminConnectTimestamp | null;
	/** The end timestamp of the wellness activity in the local timezone of the user that generated the activity. */
	endTimestampLocal?: GarminConnectTimestamp | null;
	/** List of summary statistics for each metric type recorded during this activity. */
	summaryTypeDataList?: Array<GarminSummaryTypeDataDTO> | null;
	/** List of time-in-zone recorded during this activity. */
	timeInZoneList?: Array<GarminTimeInZoneDTO> | null;
	/** Metadata about the device that recorded this activity. */
	deviceMetaData?: GarminDeviceMetaDataDTO | null;
};

/** Contains chronological metadata about the daily summary */
export type GarminWellnessChronologyV2DTO = {
	/** UTC/GMT timestamp of the first wellness data. */
	startTimestampGmt?: string | number | null;
	/** User's local timestamp of the first wellness data. */
	startTimestampLocal?: string | number | null;
	/** UTC/GMT timestamp of the last wellness data. */
	endTimestampGmt?: string | number | null;
	/** User's local timestamp of the last wellness data. */
	endTimestampLocal?: string | number | null;
	/** Total duration of wellness data. */
	totalDurationInMillis?: number | null;
};

/** An individual step or repeat instruction in the activity's structured workout. Describes when the step ends, its training target, and optional exercise details. Numeric duration and target values must be interpreted together with their type identifiers. */
export type GarminWorkoutStepDTO = {
	/** Zero-based index identifying the step within the workout. Repeat instructions use these indices to identify the step to return to. */
	stepIndex?: number | null;
	/** Name of the workout step, when supplied. May be null or blank. */
	name?: string | null;
	/** Role or effort classification of the step, such as ACTIVE, WARMUP, COOLDOWN, REST, or RECOVERY. */
	intensity?: string | null;
	/** Condition that ends the step, such as TIME, DISTANCE, REPS, HR_LESS_THAN, HR_GREATER_THAN, OPEN for no fixed duration, and REPEAT_UNTIL_STEPS_CMPLT for a repeat group. */
	durationType?: string | null;
	/** Value for the step's end condition: seconds for TIME, meters for DISTANCE, or repetition count for REPS. For repeat instructions, this is the stepIndex to return to, not elapsed time. Heart-rate thresholds use percentage of maximum heart rate or bpm + 100; power thresholds use percentage of… */
	durationValue?: number | null;
	/** Training target for the step, returned as an uppercase identifier such as HEART_RATE, SPEED, CADENCE, POWER, or SWIM_STROKE. OPEN indicates no specific target. Repeat instructions are interpreted using durationType instead. */
	targetType?: string | null;
	/** Target selector whose meaning depends on the step type. For speed, heart-rate, cadence, or power zones, 0 selects a custom range defined by targetValueLow and targetValueHigh; a nonzero value selects a zone. For REPEAT_UNTIL_STEPS_CMPLT, this is the repeat count; other repeat types use it as… */
	targetValue?: number | null;
	/** Lower bound of a custom target range. Speed is in meters per second. Heart rate uses percentage of maximum heart rate or bpm + 100 (250 means 150 bpm). Power uses percentage of FTP or watts + 1000. Cadence is in revolutions per minute, or steps per minute for running workouts. */
	targetValueLow?: number | null;
	/** Upper bound of a custom target range, using the same units and encoding as targetValueLow. For a heart-rate target, 270 represents 170 bpm. */
	targetValueHigh?: number | null;
	/** Free-text instructions or notes associated with the step. */
	notes?: string | null;
	/** Equipment associated with the step, returned as an uppercase identifier such as NONE, SWIM_FINS, SWIM_KICKBOARD, or SWIM_PULL_BUOY. */
	equipmentType?: string | null;
	/** Exercise category associated with the step, returned as an uppercase identifier such as BENCH_PRESS. Used with exerciseName to identify a specific exercise. */
	exerciseCategory?: string | null;
	/** Specific exercise within exerciseCategory, returned as an uppercase identifier rather than localized display text. */
	exerciseName?: string | null;
	/** Exercise weight, in kilograms, when available. The numeric value remains in kilograms regardless of weightDisplayUnit. */
	exerciseWeightValue?: number | null;
	/** Preferred unit for displaying exerciseWeightValue, returned as an uppercase identifier such as KILOGRAM or POUND. Does not change the unit of the returned numeric weight. */
	weightDisplayUnit?: string | null;
};

export type GarminOperationInputs = {
	'activityTypes.list': Record<string, never>;
	'activities.get': {
		/** The ID of the activity to retrieve the summary */
		activityId: number;
	};
	'activities.listWorkouts': {
		/** The ID of the activity for which to retrieve workouts */
		activityId: number;
	};
	'activities.search': {
		/** Zero-based offset of the first activity to return. Defaults to 0. */
		start?: number;
		/** Maximum number of activities to return. Defaults to 99. */
		limit?: number;
		/** `1` returns favorites, `0` non-favorites, `-1` applies no favorite filter. Defaults to -1. */
		favorite?: 1 | 0 | -1;
		/** Sort direction: `asc` or `desc`. Defaults to `desc`. */
		sortOrder?: 'asc' | 'desc';
		/** Whether to exclude child activities that have a parent activity, such as individual legs of a multisport activity. Defaults to true. */
		excludeChildren?: boolean;
		/** Activity field to sort by, such as name, distance, or duration. Defaults to startLocal, the activity's local start date and time. */
		sortBy?: string;
		/** Text to search for in activity names and descriptions. */
		search?: string;
		/** Parent activity type key to include, such as running or cycling. Must identify a parent type, not a subtype. */
		activityType?: string;
		/** Activity subtype key to include. Must identify a child type and, if activityType is also provided, belong to that parent type. For example, use activitySubType=trail_running with activityType=running, or activitySubType=road_cycling with activityType=cycling. */
		activitySubType?: string;
		/** Event classification key to include, such as race, training, recreation, fitness, specialEvent, or uncategorized. */
		eventType?: string;
		/** Inclusive minimum activity distance, in meters. */
		minDistance?: number;
		/** Inclusive maximum activity distance, in meters. */
		maxDistance?: number;
		/** Inclusive minimum activity timer duration, in seconds. */
		minDuration?: number;
		/** Inclusive maximum activity timer duration, in seconds. */
		maxDuration?: number;
		/** Inclusive minimum total elevation gain for the activity, in meters. */
		minElevation?: number;
		/** Inclusive maximum total elevation gain for the activity, in meters. */
		maxElevation?: number;
		/** Inclusive earliest activity start date, based on the activity's local start time, in YYYY-MM-DD format. */
		startDate?: string;
		/** Inclusive latest activity start date, based on the activity's local start time, in YYYY-MM-DD format. */
		endDate?: string;
		/** Northern latitude boundary of the bounding box for activity start locations, in decimal degrees. Provide all four latitude and longitude boundaries to apply this filter. */
		upperLatitude?: number;
		/** Eastern longitude boundary of the bounding box for activity start locations, in decimal degrees. Provide all four latitude and longitude boundaries to apply this filter. */
		rightLongitude?: number;
		/** Southern latitude boundary of the bounding box for activity start locations, in decimal degrees. Provide all four latitude and longitude boundaries to apply this filter. */
		lowerLatitude?: number;
		/** Western longitude boundary of the bounding box for activity start locations, in decimal degrees. Provide all four latitude and longitude boundaries to apply this filter. */
		leftLongitude?: number;
		/** Inclusive lower bound on the dive activity's maximum depth, in centimeters. */
		lowerMaxDepth?: number;
		/** Inclusive upper bound on the dive activity's maximum depth, in centimeters. */
		upperMaxDepth?: number;
		/** Filter by decompression dive status: true returns decompression dives and false returns activities marked as non-decompression dives. Omit to apply no decompression dive filter. */
		decoDive?: boolean;
		/** Inclusive minimum total elapsed activity duration, including paused time, in seconds. */
		minElapsedDuration?: number;
		/** Inclusive maximum total elapsed activity duration, including paused time, in seconds. */
		maxElapsedDuration?: number;
		/** Inclusive minimum dive bottom time, in seconds. */
		minBottomTime?: number;
		/** Inclusive maximum dive bottom time, in seconds. */
		maxBottomTime?: number;
		/** Inclusive minimum average activity power, in watts. */
		minAvgPower?: number;
		/** Activity subtype keys to exclude. Repeat this query parameter to exclude multiple subtypes. */
		excludedActivitySubType?: Array<string>;
		/** Activity fields that must have a non-null value for an activity to be included. Repeat this query parameter to require multiple fields; all specified fields must be present. */
		requiredField?: Array<string>;
	};
	'heartRateZones.get': {
		/** Whether to generate default zones when the user has no configured zones. */
		generateDefaults?: boolean;
	};
	'activities.download': {
		activityId: number;
	};
	'fitnessAge.get': {
		/** The target date. Fitness Age information returned will be the latest available as of this date. */
		calendarDate: string;
		/** Whether to scan the full history to find the latest Fitness Age information. If false, only the last 28 days relative to the target calendar date will be considered. */
		fullHistoryScan?: boolean;
	};
	'weightGoals.list': {
		/** Beginning of the requested date interval. */
		startDate: string;
		/** End of the requested date interval. */
		endDate: string;
	};
	'hrv.get': {
		calendarDate: string;
	};
	'hrv.listDaily': {
		fromDate: string;
		toDate: string;
	};
	'vo2Max.listDaily': {
		startDate: string;
		endDate: string;
		/** An optional list of sport types to filter the results. All valid sport types can be found in the FIT SDK. Examples include CYCLING, ROWING, RUNNING, WALKING, etc. */
		sport?: Array<string>;
	};
	'nutrition.getDailyLog': {
		/** Goals are included by default unless requested with includeGoals=false */
		includeGoals?: boolean;
		/** Nutrition information is included by default unless requested with includeNutrition=false */
		includeNutrition?: boolean;
		/** Images is included by default unless requested with includeMedia=false */
		includeMedia?: boolean;
		/** Id of the meal like id for Breakfast, Lunch, Snacks or Dinner */
		mealId?: number;
		/** Date for which to retrieve the daily nutrition logs. Date must be in the YYYY-MM-DD format. The date is interpreted in the user's local timezone. */
		date: string;
	};
	'menstrualCycle.getSummary': {
		/** The calendar date (yyyy-MM-dd) to retrieve data for. */
		calendarDate: string;
	};
	'menstrualCycle.getDay': {
		/** The calendar date (yyyy-MM-dd) to retrieve data for. */
		calendarDate: string;
		/** The current calendar date (yyyy-MM-dd) from the caller's perspective, used as a reference point for predictions and calculations. */
		todayDate?: string;
		/** When true, returns a reduced/lightweight version of the response payload. */
		reducedResponse?: boolean;
		/** When true, excludes baby movement (kick count) data from the response. */
		skipbm?: boolean;
		/** When true, includes menstrual cycle analysis data in the response. */
		includeAnalysis?: boolean;
	};
	'sleep.getDaily': {
		date: string;
	};
	'sleep.listDailySummaries': {
		startDate: string;
		endDate: string;
	};
	'userSettings.get': Record<string, never>;
	'hydration.listDaily': {
		startDate: string;
		endDate: string;
	};
	'steps.listDaily': {
		startDate: string;
		endDate: string;
	};
	'stress.listDaily': {
		startDate: string;
		endDate: string;
	};
	'dailySummaries.get': {
		calendarDate: string;
	};
	'dailySummaries.list': {
		startDate: string;
		endDate: string;
	};
	'weight.listEntries': {
		/** The start date (user's local calendar) of the range, inclusive. Format yyyy-MM-dd. */
		startDate: string;
		/** The end date (user's local calendar) of the range, inclusive. Format yyyy-MM-dd. */
		endDate: string;
	};
	'weight.listSummaries': {
		/** The start date (user's local calendar) of the range, inclusive. Format yyyy-MM-dd. */
		startDate: string;
		/** The end date (user's local calendar) of the range, inclusive. Format yyyy-MM-dd. */
		endDate: string;
		/** If true, include all weight entries for each day in the range. If false, only include the latest weight entry for each day. */
		includeAll?: boolean;
	};
	'bodyBattery.listDaily': {
		startDate: string;
		endDate: string;
		/** Number of time intervals each day is divided into; the response includes the lowest and highest Body Battery readings from each interval. */
		chunks?: number;
	};
	'spo2.getDaily': {
		calendarDate: string;
	};
	'heartRate.getDaily': {
		date: string;
	};
	'wellnessActivities.list': {
		fromDate: string;
		untilDate: string;
	};
};

export type GarminOperationOutputs = {
	'activityTypes.list': GarminOrNoData<Array<GarminSimpleActivityTypeDTO>>;
	'activities.get': GarminOrNoData<GarminActivitySummaryDTO>;
	'activities.listWorkouts': GarminOrNoData<Array<GarminActivityWorkoutDTO>>;
	'activities.search': GarminOrNoData<Array<GarminSummarizedActivityDTO>>;
	'heartRateZones.get': GarminOrNoData<Array<GarminHeartRateZonesDTO>>;
	'activities.download': FileOutput;
	'fitnessAge.get': GarminOrNoData<GarminFitnessAgeDTO>;
	'weightGoals.list': GarminOrNoData<GarminUserGoalsRangeDTO>;
	'hrv.get': GarminOrNoData<GarminHrvChartDTO>;
	'hrv.listDaily': GarminOrNoData<GarminHrvDailySummaryDTO>;
	'vo2Max.listDaily': GarminOrNoData<Array<GarminMaxMetDTO>>;
	'nutrition.getDailyLog': GarminOrNoData<GarminDailyNutritionSummaryDTO>;
	'menstrualCycle.getSummary': GarminOrNoData<GarminMenstrualCycleSummaryDTO>;
	'menstrualCycle.getDay': GarminOrNoData<GarminDetailedMenstrualCycleDayDTO>;
	'sleep.getDaily': GarminOrNoData<GarminDailySleepDTO>;
	'sleep.listDailySummaries': GarminOrNoData<Array<GarminDailySleepDTO>>;
	'userSettings.get': GarminOrNoData<GarminUserSettingsDTO>;
	'hydration.listDaily': GarminOrNoData<Array<GarminUserDailyHydrationDTO>>;
	'steps.listDaily': GarminOrNoData<Array<GarminStepsDailyStatDTO>>;
	'stress.listDaily': GarminOrNoData<
		Array<GarminMultiValueWellnessChartItemDTO>
	>;
	'dailySummaries.get': GarminOrNoData<GarminUserDailySummaryDto>;
	'dailySummaries.list': GarminOrNoData<GarminApiDocumentListUserDailySummaryV2DTO>;
	'weight.listEntries': GarminOrNoData<Array<GarminDateWeightDTO>>;
	'weight.listSummaries': GarminOrNoData<GarminWeightRangeDTO>;
	'bodyBattery.listDaily': GarminOrNoData<
		Array<GarminBodyBatteryDailyReportDTO>
	>;
	'spo2.getDaily': GarminOrNoData<GarminDailySpO2AndAcclimationDTO>;
	'heartRate.getDaily': GarminOrNoData<GarminDailyHeartRateDTO>;
	'wellnessActivities.list': GarminOrNoData<
		Array<GarminWellnessActivitySummaryDTO>
	>;
};
