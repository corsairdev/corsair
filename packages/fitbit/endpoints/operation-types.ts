// Generated from Fitbit's OpenAPI spec (https://health.googleapis.com/$discovery/rest?version=v4, version v4 (discovery revision 20261207),
// fetched 2026-12-10); fitbit-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request body fields in one object. Outputs
// make every declared field optional and nullable; zod keeps fields the spec does not
// list. Regenerate rather than edit.

export type FitbitJsonValue =
	| null
	| boolean
	| number
	| string
	| FitbitJsonValue[]
	| { [key: string]: FitbitJsonValue | undefined };

export const FITBIT_OPERATION_IDS = [
	'settings.get',
	'settings.update',
	'profile.get',
	'profile.update',
	'irnProfile.get',
	'identity.get',
	'dataPoints.exportTcx',
	'dataPoints.list',
	'dataPoints.create',
	'dataPoints.reconcile',
	'dataPoints.dailyRollUp',
	'dataPoints.rollUp',
	'dataPoints.get',
	'dataPoints.update',
	'dataPoints.deleteMany',
	'pairedDevices.get',
	'pairedDevices.list',
] as const;

/**
 * An empty 2xx answer (Y105: a day with no data), or the documented 204 with its reason.
 */
export type FitbitNoData = { noData: true; status?: number; reason?: string };

/** A documented answer, or no data; the answer's fields read as undefined on the no-data side. */
export type FitbitOrNoData<T> = T extends readonly unknown[]
	? T | FitbitNoData
	:
			| T
			| (FitbitNoData & {
					[K in Exclude<keyof T, keyof FitbitNoData>]?: undefined;
			  });

/**
 * A write Fitbit accepted (2xx) whose answer isn't the documented shape: no
 * body, a body on a route documented without one, or a body the output schema
 * refused (`schemaMismatch` says how). The write still happened (Y90).
 */
export type FitbitLandedWrite =
	| { success: true; status: number; body?: FitbitJsonValue }
	| { status: number; body: FitbitJsonValue; schemaMismatch: string };

export type FitbitOperationId = (typeof FITBIT_OPERATION_IDS)[number];

/** Energy burned as part of an activity, excluding the basal energy burn. */
export type FitbitActiveEnergyBurnedInput = {
	/** Required. Observed interval */
	interval?: FitbitObservationTimeIntervalInput;
	/** Required. Energy burned during an activity, measured in kilocalories. Must be in the range `[0, 1000000]`. */
	kcal?: number;
};

/** Record of active minutes in a given time interval. */
export type FitbitActiveMinutesInput = {
	/** Required. Active minutes by activity level. At most one record per activity level is allowed. */
	activeMinutesByActivityLevel?: Array<FitbitActiveMinutesByActivityLevelInput>;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeIntervalInput;
};

/** Active minutes at a given activity level. */
export type FitbitActiveMinutesByActivityLevelInput = {
	/** Required. Number of whole minutes spent in activity. */
	activeMinutes?: string;
	/** Required. The level of activity. Values: `ACTIVITY_LEVEL_UNSPECIFIED`: Activity level is unspecified.; `LIGHT`: Light activity level.; `MODERATE`: Moderate activity level.; `VIGOROUS`: Vigorous activity level.. */
	activityLevel?:
		| 'ACTIVITY_LEVEL_UNSPECIFIED'
		| 'LIGHT'
		| 'MODERATE'
		| 'VIGOROUS';
};

/** Record of active zone minutes in a given time interval. */
export type FitbitActiveZoneMinutesInput = {
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeIntervalInput;
	/** Required. Heart rate zone in which the active zone minutes have been earned, in the given time interval. Values: `HEART_RATE_ZONE_UNSPECIFIED`: Unspecified heart rate zone.; `FAT_BURN`: The fat burn heart rate zone.; `CARDIO`: The cardio heart rate zone.; `PEAK`: The peak heart rate zone.. */
	heartRateZone?:
		| 'HEART_RATE_ZONE_UNSPECIFIED'
		| 'FAT_BURN'
		| 'CARDIO'
		| 'PEAK';
	/** Required. Number of Active Zone Minutes earned in the given time interval. Note: active_zone_minutes equals to 1 for low intensity (fat burn) zones or 2 for high intensity zones (cardio, peak). */
	activeZoneMinutes?: string;
};

/** Internal type to capture activity level during a certain time interval. */
export type FitbitActivityLevelInput = {
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeIntervalInput;
	/** Required. Activity level type in the given time interval. Values: `ACTIVITY_LEVEL_TYPE_UNSPECIFIED`: Unspecified activity level type.; `SEDENTARY`: Sedentary activity level.; `LIGHTLY_ACTIVE`: Lightly active activity level.; `MODERATELY_ACTIVE`: Moderately active activity level.; `VERY_ACTIVE`:… */
	activityLevelType?:
		| 'ACTIVITY_LEVEL_TYPE_UNSPECIFIED'
		| 'SEDENTARY'
		| 'LIGHTLY_ACTIVE'
		| 'MODERATELY_ACTIVE'
		| 'VERY_ACTIVE';
};

/** An analysis window evaluated for AFib. Note: The current version of the algorithm will only produce alerts if all windows are positive. So anything returned from the API will always have the positive bit set to true. Internally, windows can be negative, however. We never save "inconclusive"… */
export type FitbitAlertWindowInput = {
	/** Required. The end time of the analysis window. */
	endTime?: string;
	/** Required. Observed interval. The start time of the analysis window. */
	startTime?: string;
	/** Required. The UTC offset of the user's timezone when the analysis window started. */
	startUtcOffset?: string;
	/** Required. The UTC offset of the user's timezone when the analysis window ended. */
	endUtcOffset?: string;
	/** Optional. All heart beats in the interval contained in this analysis window. */
	heartBeats?: Array<FitbitHeartBeatInput>;
	/** Optional. Flag indicating whether the window was positive for AFib or not. A `true` value indicates that AFib was detected in this window. A `false` value means AFib was not detected, but does not guarantee the absence of AFib. */
	positive?: boolean;
};

/** Captures the altitude gain (i.e. deltas), and not level above sea, for a user in millimeters. */
export type FitbitAltitudeInput = {
	/** Required. Altitude gain in millimeters over the observed interval. Must be in the range `[-1000000000, 1000000000]`. */
	gainMillimeters?: string;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeIntervalInput;
};

/** Number of calories burned due to basal metabolic rate (BMR) over a period of time. */
export type FitbitBasalEnergyBurnedInput = {
	/** Required. Number of calories burned due to basal metabolic rate in kilocalories over the observed interval. */
	kcal?: number;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeIntervalInput;
};

/** Represents a blood glucose level measurement. LINT: LEGACY_NAMES */
export type FitbitBloodGlucoseInput = {
	/** Required. Blood glucose level concentration in mg/dL. Must be in the range `[0, 900]`. */
	bloodGlucoseMilligramsPerDeciliter?: number;
	/** Optional. Meal type of the measurement. Values: `MEAL_TYPE_UNSPECIFIED`: Unspecified meal type.; `BREAKFAST`: Breakfast.; `LUNCH`: Lunch.; `DINNER`: Dinner.; `SNACK`: Snack.. */
	mealType?:
		| 'MEAL_TYPE_UNSPECIFIED'
		| 'BREAKFAST'
		| 'LUNCH'
		| 'DINNER'
		| 'SNACK';
	/** Optional. Timing of the measurement. Values: `MEASUREMENT_TIMING_UNSPECIFIED`: Unspecified measurement timing.; `AFTER_MEAL`: Measurement taken after meal.; `BEFORE_MEAL`: Measurement taken before meal.; `FASTING`: Measurement taken while fasting.; `GENERAL`: General measurement (not associated… */
	measurementTiming?:
		| 'MEASUREMENT_TIMING_UNSPECIFIED'
		| 'AFTER_MEAL'
		| 'BEFORE_MEAL'
		| 'FASTING'
		| 'GENERAL'
		| 'BEFORE_BED'
		| 'OVER_NIGHT';
	/** Required. The time at which blood glucose was measured. */
	sampleTime?: FitbitObservationSampleTimeInput;
	/** Optional. Standard free-form notes captured at manual logging. */
	notes?: string;
	/** Optional. Source of the measurement. Values: `MEASUREMENT_SOURCE_UNSPECIFIED`: Unspecified measurement source.; `SELF_MONITORING_BLOOD_GLUCOSE`: Self-monitoring of blood glucose (Blood glucose meter); `CONTINUOUS_GLUCOSE_MONITORING`: Continuous glucose monitoring device; `LAB_TEST`: Laboratory test. */
	measurementSource?:
		| 'MEASUREMENT_SOURCE_UNSPECIFIED'
		| 'SELF_MONITORING_BLOOD_GLUCOSE'
		| 'CONTINUOUS_GLUCOSE_MONITORING'
		| 'LAB_TEST';
	/** Optional. Type of body fluid used to measure the blood glucose. Values: `SPECIMEN_UNSPECIFIED`: Unspecified specimen.; `CAPILLARY_BLOOD`: Capillary blood.; `INTERSTITIAL_FLUID`: Interstitial fluid.; `PLASMA`: Plasma.; `SERUM`: Serum.; `TEARS`: Tears.; `WHOLE_BLOOD`: Whole blood.. */
	specimen?:
		| 'SPECIMEN_UNSPECIFIED'
		| 'CAPILLARY_BLOOD'
		| 'INTERSTITIAL_FLUID'
		| 'PLASMA'
		| 'SERUM'
		| 'TEARS'
		| 'WHOLE_BLOOD';
};

/** Body fat measurement. */
export type FitbitBodyFatInput = {
	/** Required. Body fat percentage. Must be in the range `[0, 100]`. */
	percentage?: number;
	/** Required. The time at which body fat was measured. */
	sampleTime?: FitbitObservationSampleTimeInput;
};

/** Civil time representation similar to google.type.DateTime, but ensures that neither the timezone nor the UTC offset can be set to avoid confusion between civil and physical time queries. */
export type FitbitCivilDateTimeInput = {
	/** Required. Calendar date. */
	date?: FitbitDateInput;
	/** Optional. Time of day. Defaults to the start of the day, at midnight if omitted. */
	time?: FitbitTimeOfDayInput;
};

/** Counterpart of google.type.Interval, but using CivilDateTime. */
export type FitbitCivilTimeIntervalInput = {
	/** Required. The exclusive end of the range. */
	end?: FitbitCivilDateTimeInput;
	/** Required. The inclusive start of the range. */
	start?: FitbitCivilDateTimeInput;
};

/** Core body temperature measurement, distinct from peripheral body temperature, reflects the temperature of the body's internal organs. */
export type FitbitCoreBodyTemperatureInput = {
	/** Optional. The unique identifier of the core body temperature measurement. */
	id?: string;
	/** Optional. The location of the core body temperature measurement. Values: `MEASUREMENT_LOCATION_UNSPECIFIED`: Measurement location is unspecified.; `OTHER`: Other measurement location.; `ARMPIT`: Armpit measurement location.; `BODY`: Body measurement location.; `EAR`: Ear measurement location.;… */
	measurementLocation?:
		| 'MEASUREMENT_LOCATION_UNSPECIFIED'
		| 'OTHER'
		| 'ARMPIT'
		| 'BODY'
		| 'EAR'
		| 'FINGER'
		| 'GASTRO_INTESTINAL'
		| 'MOUTH'
		| 'RECTUM'
		| 'TOE'
		| 'EAR_DRUM'
		| 'TEMPORAL_ARTERY'
		| 'FOREHEAD'
		| 'URINARY_BLADDER'
		| 'NASAL'
		| 'NASOPHARYNGEAL'
		| 'WRIST'
		| 'VAGINA';
	/** Required. The core body temperature in Celsius. Must be in the range `[0, 100]`. */
	temperatureCelsius?: number;
	/** Required. The time at which core body temperature was measured. */
	sampleTime?: FitbitObservationSampleTimeInput;
};

/** Represents the daily heart rate variability data type. At least one of the following fields must be set: - `average_heart_rate_variability_milliseconds` - `non_rem_heart_rate_beats_per_minute` - `entropy` - `deep_sleep_root_mean_square_of_successive_differences_milliseconds` */
export type FitbitDailyHeartRateVariabilityInput = {
	/** Optional. The Shanon entropy of heartbeat intervals. Entropy quantifies randomness or disorder in a system. High entropy indicates high HRV. Entropy is measured from the histogram of time interval between successive heart beats values measured during sleep. */
	entropy?: number;
	/** Optional. Non-REM heart rate */
	nonRemHeartRateBeatsPerMinute?: string;
	/** Required. Date (in the user's timezone) of heart rate variability measurement. */
	date?: FitbitDateInput;
	/** Optional. A user's average heart rate variability calculated using the root mean square of successive differences (RMSSD) in times between heartbeats. */
	averageHeartRateVariabilityMilliseconds?: number;
	/** Optional. The root mean square of successive differences (RMSSD) value during deep sleep. */
	deepSleepRootMeanSquareOfSuccessiveDifferencesMilliseconds?: number;
};

/** User's heart rate zone thresholds based on the Karvonen algorithm for a specific day. */
export type FitbitDailyHeartRateZonesInput = {
	/** Required. The heart rate zones. */
	heartRateZones?: Array<FitbitHeartRateZoneInput>;
	/** Required. Date (in user's timezone) of the heart rate zones record. */
	date?: FitbitDateInput;
};

/** A daily oxygen saturation (SpO2) record. Represents the user's daily oxygen saturation summary, typically calculated during sleep. */
export type FitbitDailyOxygenSaturationInput = {
	/** Optional. Standard deviation of the daily oxygen saturation averages from the past 7-30 days. */
	standardDeviationPercentage?: number;
	/** Required. Date (in user's timezone) of the daily oxygen saturation record. */
	date?: FitbitDateInput;
	/** Required. The lower bound of the confidence interval of oxygen saturation samples during sleep. Must be in the range `[0, 100]`. */
	lowerBoundPercentage?: number;
	/** Required. The upper bound of the confidence interval of oxygen saturation samples during sleep. Must be in the range `[0, 100]`. */
	upperBoundPercentage?: number;
	/** Required. The average value of the oxygen saturation samples during the sleep. Must be in the range `[0, 100]`. */
	averagePercentage?: number;
};

/** A daily average respiratory rate (breaths per minute) for a day of the year. One data point per day calculated for the main sleep. */
export type FitbitDailyRespiratoryRateInput = {
	/** Required. The average number of breaths taken per minute. */
	breathsPerMinute?: number;
	/** Required. The date on which the respiratory rate was measured. */
	date?: FitbitDateInput;
};

/** Measures the daily resting heart rate for a user, calculated using the all day heart rate measurements. */
export type FitbitDailyRestingHeartRateInput = {
	/** Optional. Metadata for the daily resting heart rate. */
	dailyRestingHeartRateMetadata?: FitbitDailyRestingHeartRateMetadataInput;
	/** Required. The resting heart rate value in beats per minute. */
	beatsPerMinute?: string;
	/** Required. Date (in the user's timezone) of the resting heart rate measurement. */
	date?: FitbitDateInput;
};

/** Metadata for the daily resting heart rate. */
export type FitbitDailyRestingHeartRateMetadataInput = {
	/** Required. The method used to calculate the resting heart rate. Values: `CALCULATION_METHOD_UNSPECIFIED`: The calculation method is unspecified.; `WITH_SLEEP`: The resting heart rate is calculated using the sleep data.; `ONLY_WITH_AWAKE_DATA`: The resting heart rate is calculated using only awake… */
	calculationMethod?:
		| 'CALCULATION_METHOD_UNSPECIFIED'
		| 'WITH_SLEEP'
		| 'ONLY_WITH_AWAKE_DATA';
};

/** Provides derived sleep temperature values, calculated from skin or internal device temperature readings during sleep. */
export type FitbitDailySleepTemperatureDerivationsInput = {
	/** Required. Date for which the sleep temperature derivations are calculated. */
	date?: FitbitDateInput;
	/** Optional. The user's baseline skin temperature. It is the median of the user's nightly skin temperature over the past 30 days. */
	baselineTemperatureCelsius?: number;
	/** Optional. The standard deviation of the user’s relative nightly skin temperature (temperature - baseline) over the past 30 days. */
	relativeNightlyStddev30dCelsius?: number;
	/** Required. The user's nightly skin temperature. It is the mean of skin temperature samples taken from the user’s sleep. */
	nightlyTemperatureCelsius?: number;
};

/** Contains a daily summary of the user's VO2 max (cardio fitness score), which is the maximum rate of oxygen the body can use during exercise. */
export type FitbitDailyVO2MaxInput = {
	/** Optional. The covariance of the VO2 max value. */
	vo2MaxCovariance?: number;
	/** Required. The date for which the Daily VO2 max was measured. */
	date?: FitbitDateInput;
	/** Optional. An estimated field is added to indicate when the confidence has decreased sufficiently to consider the value an estimation. */
	estimated?: boolean;
	/** Required. Daily VO2 max value measured as in ml consumed oxygen / kg of body weight / min. Must be in the range `[0, 100]`. */
	vo2Max?: number;
	/** Optional. Represents the user's cardio fitness level based on their VO2 max. Values: `CARDIO_FITNESS_LEVEL_UNSPECIFIED`: Unspecified cardio fitness level.; `POOR`: Poor cardio fitness level.; `FAIR`: Fair cardio fitness level.; `AVERAGE`: Average cardio fitness level.; `GOOD`: Good cardio… */
	cardioFitnessLevel?:
		| 'CARDIO_FITNESS_LEVEL_UNSPECIFIED'
		| 'POOR'
		| 'FAIR'
		| 'AVERAGE'
		| 'GOOD'
		| 'VERY_GOOD'
		| 'EXCELLENT';
};

/** Data Source definition to track the origin of data. Each health data point, regardless of the complexity or data model (whether a simple step count or a detailed sleep session) must retain information about its source of origin (e.g. the device or app that collected it). */
export type FitbitDataSourceInput = {
	/** Optional. Captures metadata for raw data points originating from devices. We expect this data source to be used for data points written on device sync. */
	device?: FitbitDeviceInput;
	/** Optional. Captures how the data was recorded. Values: `RECORDING_METHOD_UNSPECIFIED`: The recording method is unspecified.; `MANUAL`: The data was manually entered by the user.; `PASSIVELY_MEASURED`: The data was passively measured by a device.; `DERIVED`: The data was derived from other data,… */
	recordingMethod?:
		| 'RECORDING_METHOD_UNSPECIFIED'
		| 'MANUAL'
		| 'PASSIVELY_MEASURED'
		| 'DERIVED'
		| 'ACTIVELY_MEASURED'
		| 'UNKNOWN';
};

/** Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. *… */
export type FitbitDateInput = {
	/** Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant. */
	day?: number;
	/** Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day. */
	month?: number;
	/** Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year. */
	year?: number;
};

/** Captures metadata about the device that recorded the measurement. */
export type FitbitDeviceInput = {
	/** Optional. An optional name for the device. */
	displayName?: string;
	/** Optional. Captures the form factor of the device. Values: `FORM_FACTOR_UNSPECIFIED`: The form factor is unspecified.; `FITNESS_BAND`: The device is a fitness band.; `WATCH`: The device is a watch.; `PHONE`: The device is a phone.; `RING`: The device is a ring.; `CHEST_STRAP`: The device is a… */
	formFactor?:
		| 'FORM_FACTOR_UNSPECIFIED'
		| 'FITNESS_BAND'
		| 'WATCH'
		| 'PHONE'
		| 'RING'
		| 'CHEST_STRAP'
		| 'SCALE'
		| 'TABLET'
		| 'HEAD_MOUNTED'
		| 'SMART_DISPLAY';
	/** Optional. An optional manufacturer of the device. */
	manufacturer?: string;
};

/** Distance traveled over an interval of time. */
export type FitbitDistanceInput = {
	/** Required. Distance in millimeters over the observed interval. Must be in the range `[0, 1000000000]`. */
	millimeters?: string;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeIntervalInput;
};

/** Represents an Electrocardiogram (ECG) measurement session. This data type is based on SaMD feature and any changes to it may require additional review. */
export type FitbitElectrocardiogramInput = {
	/** Optional. The number of leads used for ECG reading. */
	leadNumber?: number;
	/** Optional. An array of voltage values representing lead I ECG values. Each sample represents voltage difference in ECG graph. The first value in array corresponds to the start of the reading. */
	waveformSamples?: Array<number>;
	/** Optional. Average heart rate recorded during ECG reading in beats per minute. */
	beatsPerMinuteAvg?: string;
	/** Required. Observed interval. NOTE: Historical ECG data lacks timezone offsets, so `start_utc_offset` and `end_utc_offset` will be missing or default to zero. As a result, the civil time fields within this interval will default to UTC. It is recommended to use physical time fields instead for… */
	interval?: FitbitSessionTimeIntervalInput;
	/** Optional. The factor by which to divide waveform samples to get voltage in millivolts: millivolts = waveform_sample / millivolts_scaling_factor. */
	millivoltsScalingFactor?: number;
	/** Optional. The result classification of the ECG reading. Values: `RESULT_CLASSIFICATION_UNSPECIFIED`: Unspecified result classification.; `NORMAL_SINUS_RHYTHM`: Heart rhythm appears normal. Corresponds to result "Normal Sinus Rhythm".; `ATRIAL_FIBRILLATION`: Signs of Atrial Fibrillation detected.… */
	resultClassification?:
		| 'RESULT_CLASSIFICATION_UNSPECIFIED'
		| 'NORMAL_SINUS_RHYTHM'
		| 'ATRIAL_FIBRILLATION'
		| 'INCONCLUSIVE'
		| 'INCONCLUSIVE_HIGH_HEART_RATE'
		| 'INCONCLUSIVE_LOW_HEART_RATE'
		| 'UNREADABLE'
		| 'NOT_ANALYZED';
	/** Optional. The sampling frequency of waveform samples in hertz. */
	samplingFrequencyHertz?: number;
};

/** Represents the energy quantity. */
export type FitbitEnergyQuantityInput = {
	/** Required. The energy value in kilocalories. Must be in the range `[0, 100000]`. */
	kcal?: number;
	/** Optional. Value representing the user provided unit. Values: `ENERGY_UNIT_UNSPECIFIED`: Unspecified energy unit.; `JOULE`: Value representing joule.; `KILOJOULE`: Value representing kilojoule.; `KILOCALORIE`: Value representing kilocalorie.; `SMALL_CALORIE`: Value representing small calorie.;… */
	userProvidedUnit?:
		| 'ENERGY_UNIT_UNSPECIFIED'
		| 'JOULE'
		| 'KILOJOULE'
		| 'KILOCALORIE'
		| 'SMALL_CALORIE'
		| 'CALORIE';
};

/** An exercise that stores information about a physical activity. */
export type FitbitExerciseInput = {
	/** Optional. Exercise events that happen during an exercise, such as pause & restarts. */
	exerciseEvents?: Array<FitbitExerciseEventInput>;
	/** Required. The type of activity performed during an exercise. */
	exerciseType?:
		| 'EXERCISE_TYPE_UNSPECIFIED'
		| 'ACTIVITY'
		| 'AEROBATICS'
		| 'AEROBIC_WORKOUT'
		| 'AFROBEATS'
		| 'AIKIDO'
		| 'AQUATHLON'
		| 'AQUA_CYCLING'
		| 'ARCHERY'
		| 'ASSAULT_BIKE'
		| 'ATV_RIDING'
		| 'AXE_THROWING'
		| 'BABY_CARRYING'
		| 'BACHATA'
		| 'BACKCOUNTRY_SKIING'
		| 'BACKPACKING'
		| 'BADMINTON'
		| 'BALLET'
		| 'BALLROOM_DANCE'
		| 'BARRE3'
		| 'BARRE_CLASS'
		| 'BARRYS'
		| 'BASEBALL'
		| 'BASKETBALL'
		| 'BATTLE_ROPES'
		| 'BELLY_DANCE'
		| 'BHANGRA'
		| 'BIATHLON'
		| 'BIKEPACKING'
		| 'BIKING'
		| 'BILLIARDS'
		| 'BLIND_FOOTBALL'
		| 'BMX'
		| 'BOBSLEIGH'
		| 'BOCCE_BALL'
		| 'BODYBOARDING'
		| 'BODY_FIT_TRAINING'
		| 'BODY_WEIGHT'
		| 'BOLLYWOOD_DANCE'
		| 'BOLLYX'
		| 'BOOTCAMP'
		| 'BOULDERING'
		| 'BOULES'
		| 'BOWLING'
		| 'BOXING'
		| 'BREAKDANCING'
		| 'CALISTHENICS'
		| 'CAMOGIE'
		| 'CANICROSS'
		| 'CANOEING'
		| 'CANOE_POLO'
		| 'CANYONING'
		| 'CAPOEIRA'
		| 'CARDIO_KICKBOXING'
		| 'CARDIO_SCULPT'
		| 'CARDIO_WORKOUT'
		| 'CARPENTRY'
		| 'CATCH_WRESTLING'
		| 'CAVING'
		| 'CHEERLEADING'
		| 'CHILDCARE'
		| 'CIRCUIT_TRAINING'
		| 'CLEANING'
		| 'CLIMBING'
		| 'CLOGGING'
		| 'CLUB_PILATES'
		| 'COLD_PLUNGE'
		| 'CONTEMPORARY_DANCE'
		| 'CONTRAST_THERAPY'
		| 'COOKING'
		| 'COREPOWER_YOGA'
		| 'CORE_TRAINING'
		| 'CORNHOLE'
		| 'COUNTRY_TWO_STEP'
		| 'CRICKET'
		| 'CROQUET'
		| 'CROSS_COUNTRY_SKI'
		| 'CROSS_TRAINING'
		| 'CROSSFIT'
		| 'CURLING'
		| 'CYCLOCROSS'
		| 'DANCEHALL_DANCE'
		| 'DANCE_CARDIO'
		| 'DANCING'
		| 'DARTS'
		| 'DEEP_WATER_SOLOING'
		| 'DISC_GOLF'
		| 'DIVING'
		| 'DODGEBALL'
		| 'DOG_WALKING'
		| 'DOWNHILL_SKI'
		| 'DRAGON_BOATING'
		| 'DRIVING'
		| 'DRIVING_RANGE'
		| 'DRY_TOOLING'
		| 'DUATHLON'
		| 'ELECTRIC_BIKE'
		| 'ELECTRIC_SCOOTER'
		| 'ELLIPTICAL'
		| 'EQUESTRIAN_SPORTS'
		| 'ESPORTS'
		| 'EXERCISE_CLASS'
		| 'F45_TRAINING'
		| 'FENCING'
		| 'FIELD_HOCKEY'
		| 'FIGURE_SKATING'
		| 'FISHING'
		| 'FITNESS_GAMING'
		| 'FLAG_FOOTBALL'
		| 'FLAMENCO'
		| 'FLOORBALL'
		| 'FOAM_ROLLING'
		| 'FOILING'
		| 'FOOTBALL_AMERICAN'
		| 'FOOTBALL_AUSTRALIAN'
		| 'FREEDIVING'
		| 'FREE_WEIGHTS'
		| 'FRISBEE_PLAYING_GENERAL'
		| 'FRONTENIS'
		| 'FUNCTIONAL_STRENGTH_TRAINING'
		| 'FUTSAL'
		| 'GAELIC_FOOTBALL'
		| 'GARDENING'
		| 'GOALBALL'
		| 'GOLF'
		| 'GO_KARTING'
		| 'GRAVEL_BIKING'
		| 'GROCERY_SHOPPING'
		| 'GYMNASTICS'
		| 'HANDBALL'
		| 'HAND_CYCLING'
		| 'HEELS_DANCE'
		| 'HEMA'
		| 'HIIT'
		| 'HIKING'
		| 'HIP_HOP'
		| 'HOCKEY'
		| 'HOEING'
		| 'HOME_IMPROVEMENT'
		| 'HORSEBACK_RIDING'
		| 'HORSESHOES'
		| 'HOUSEHOLD_CHORES'
		| 'HOUSE_DANCE'
		| 'HOUSE_MOVING'
		| 'HUNTING'
		| 'HURLING'
		| 'HYROX'
		| 'ICE_CLIMBING'
		| 'ICE_SKATING'
		| 'INCLINE_RUN'
		| 'INCLINE_WALK'
		| 'INDOOR_CLIMBING'
		| 'INTERVAL_WORKOUT'
		| 'ISOMETRIC_TRAINING'
		| 'JAZZ_DANCE'
		| 'JET_SKIING'
		| 'JIU_JITSU'
		| 'JUDO'
		| 'JUMPING_ROPE'
		| 'KABADDI'
		| 'KARATE'
		| 'KAYAKING'
		| 'KENDO'
		| 'KICKBOXING'
		| 'KITESURFING'
		| 'KIZOMBA'
		| 'KNEEBOARDING'
		| 'KRAV_MAGA'
		| 'KRUMPING'
		| 'KUNG_FU'
		| 'KYUDO'
		| 'LACROSSE'
		| 'LATIN_BALLROOM'
		| 'LAUNDRY'
		| 'LAWN_BOWLING'
		| 'LES_MILLS_BODY_COMBAT'
		| 'LES_MILLS_THE_TRIP'
		| 'LETHWEI'
		| 'LINE_DANCING'
		| 'LUGE'
		| 'LYRICAL_DANCE'
		| 'MARTIAL_ARTS'
		| 'MAT_PILATES'
		| 'MEDITATE'
		| 'MERENGUE'
		| 'MIXED_MARTIAL_ARTS'
		| 'MOBILITY_TRAINING'
		| 'MODERN_DANCE'
		| 'MOTOCROSS'
		| 'MOTORCYCLE'
		| 'MOUNTAINEERING'
		| 'MOUNTAIN_BIKE'
		| 'MOWING_LAWN'
		| 'MUAY_THAI'
		| 'MULTISPORT'
		| 'MUSICAL_PERFORMANCE'
		| 'MUSICAL_THEATRE_DANCE'
		| 'NETBALL'
		| 'NORDIC_WALKING'
		| 'OBSTACLE_COURSE_RACING'
		| 'OLYMPIC_WEIGHTLIFTING'
		| 'ONE_REBEL'
		| 'ORANGETHEORY'
		| 'ORIENTEERING'
		| 'OTHER'
		| 'OUTDOOR_BIKE'
		| 'OUTDOOR_WORKOUT'
		| 'OUTRIGGER_CANOEING'
		| 'PADDLEBOARDING'
		| 'PADEL'
		| 'PAINTING'
		| 'PARAGLIDING'
		| 'PARA_ICE_HOCKEY'
		| 'PARKOUR'
		| 'PETANQUE'
		| 'PHYSICAL_THERAPY'
		| 'PICKELBALL'
		| 'PILATES'
		| 'PILATES_REFORMER'
		| 'PLATFORM_TENNIS'
		| 'PLYOMETRICS'
		| 'POLE_FITNESS'
		| 'POLO'
		| 'POPPING_AND_LOCKING'
		| 'POWERLIFTING'
		| 'POWER_WALKING'
		| 'PRANAYAMA'
		| 'PURE_BARRE'
		| 'PVOLVE'
		| 'RACE_CAR_DRIVING'
		| 'RACE_WALKING'
		| 'RACING_WHEELCHAIR'
		| 'RACKETLON'
		| 'RACKET_SPORTS'
		| 'RACQUETBALL'
		| 'RESISTANCE_BANDS'
		| 'ROCK_CLIMBING'
		| 'ROLLERBLADING'
		| 'ROLLER_SKATING'
		| 'ROLLER_SKIING'
		| 'ROWING'
		| 'ROWING_MACHINE'
		| 'ROW_HOUSE'
		| 'RUCKING'
		| 'RUGBY'
		| 'RUMBLE_BOXING'
		| 'RUNNING'
		| 'SAILING'
		| 'SALSA'
		| 'SAMBO'
		| 'SANDBAG_TRAINING'
		| 'SAUNA'
		| 'SAVATE'
		| 'SCOOTERING'
		| 'SCUBA_DIVING'
		| 'SEPAK_TAKRAW'
		| 'SHOOTING'
		| 'SHOVELING'
		| 'SHOWERING'
		| 'SHUFFLE_DANCE'
		| 'SKATEBOARDING'
		| 'SKATING'
		| 'SKELETON'
		| 'SKIING'
		| 'SKIJORING'
		| 'SKIMBOARDING'
		| 'SKI_ERG'
		| 'SKYDIVING'
		| 'SKYRUNNING'
		| 'SLACKLINING'
		| 'SLEDDING'
		| 'SLED_PUSH'
		| 'SNORKELING'
		| 'SNOWBOARDING'
		| 'SNOWMOBILING'
		| 'SNOWSHOEING'
		| 'SNOW_SPORT'
		| 'SOCCER'
		| 'SOFTBALL'
		| 'SOLIDCORE'
		| 'SOMATIC_MOVEMENT'
		| 'SOULCYCLE'
		| 'SPEARFISHING'
		| 'SPEED_SKATING'
		| 'SPIKEBALL'
		| 'SPINNING'
		| 'SPLITBOARDING'
		| 'SPORT'
		| 'SQUASH'
		| 'STAIRCLIMBER'
		| 'STATIONARY_BIKE'
		| 'STEAM_ROOM'
		| 'STEP_AEROBICS'
		| 'STEP_TRAINING'
		| 'STRENGTH_TRAINING'
		| 'STRETCHING'
		| 'STROLLER_FITNESS'
		| 'STROLLER_RUN'
		| 'STROLLER_WALK'
		| 'SUMO_WRESTLING'
		| 'SURFING'
		| 'SURFSKI'
		| 'SWIMMING'
		| 'SWIMMING_OPEN_WATER'
		| 'SWIMMING_POOL'
		| 'SWIM_RUN'
		| 'SWING_DANCE'
		| 'SYNCHRONIZED_SWIMMING'
		| 'TABATA_WORKOUT'
		| 'TABLE_TENNIS'
		| 'TAEKWONDO'
		| 'TAI_CHI'
		| 'TANGO'
		| 'TAP_DANCE'
		| 'TCHOUKBALL'
		| 'TECHNICAL_DIVING'
		| 'TENNIS'
		| 'TITLE_BOXING_CLUB'
		| 'TRACK_AND_FIELD'
		| 'TRACK_CYCLING'
		| 'TRACK_RUN'
		| 'TRAIL_RUN'
		| 'TRAIN_TRAVEL'
		| 'TRAMPOLINE'
		| 'TREADMILL'
		| 'TREADMILL_WALK'
		| 'TRIATHLON'
		| 'TRX'
		| 'ULTIMATE_FRISBEE'
		| 'ULTRA_RUNNING'
		| 'UNICYCLING'
		| 'VIA_FERRATA'
		| 'VOGUING'
		| 'VOLLEYBALL'
		| 'VOLLEYBALL_BEACH'
		| 'VR_FITNESS'
		| 'WAKEBOARDING'
		| 'WAKESURFING'
		| 'WALKING'
		| 'WALK_WITH_WEIGHTS'
		| 'WATER_AEROBICS'
		| 'WATER_JOGGING'
		| 'WATER_POLO'
		| 'WATER_SKIING'
		| 'WATER_SPORT'
		| 'WATER_TUBING'
		| 'WATER_VOLLEYBALL'
		| 'WEEDING'
		| 'WEIGHTLIFTING'
		| 'WEIGHT_MACHINES'
		| 'WEIGHTS'
		| 'WHEELCHAIR'
		| 'WHEELCHAIR_BASKETBALL'
		| 'WHEELCHAIR_RACKET_SPORTS'
		| 'WHEELCHAIR_RUGBY'
		| 'WHEELCHAIR_TENNIS'
		| 'WHITEWATER_RAFTING'
		| 'WINDSURFING'
		| 'WING_CHUN'
		| 'WORKOUT'
		| 'WRESTLING'
		| 'Y7_STUDIO'
		| 'YARD_WORK'
		| 'YOGA'
		| 'YOGA_ACRO'
		| 'YOGA_AERIAL'
		| 'YOGA_ASHTANGA'
		| 'YOGA_BIKRAM'
		| 'YOGA_HATHA'
		| 'YOGA_KUNDALINI'
		| 'YOGA_POWER'
		| 'YOGA_RESTORATIVE'
		| 'YOGA_VINYASA'
		| 'YOGA_YIN'
		| 'ZUMBA';
	/** Required. Summary metrics for this exercise ( ) */
	metricsSummary?: FitbitMetricsSummaryInput;
	/** Required. The localized, human-readable name of the exercise. For all exercise types other than `OTHER`, the system ignores client input and overrides this field with a generated name based on `exercise_type` (e.g., "Walking" for `WALKING`). If `exercise_type` is `OTHER`, this field can contain… */
	displayName?: string;
	/** Required. Observed exercise interval */
	interval?: FitbitSessionTimeIntervalInput;
	/** Optional. Duration excluding pauses. */
	activeDuration?: string;
	/** Optional. Additional exercise metadata. */
	exerciseMetadata?: FitbitExerciseMetadataInput;
	/** Optional. Laps or splits recorded within an exercise. Laps could be split based on distance or other criteria (duration, etc.) Laps should not be overlapping with each other. */
	splitSummaries?: Array<FitbitSplitSummaryInput>;
	/** Optional. Standard free-form notes captured at manual logging. */
	notes?: string;
	/** Optional. The default split is 1 km or 1 mile. - if the movement distance is less than the default, then there are no splits - if the movement distance is greater than or equal to the default, then we have splits */
	splits?: Array<FitbitSplitSummaryInput>;
};

/** Represents instantaneous events that happen during an exercise, such as start, stop, pause, split. */
export type FitbitExerciseEventInput = {
	/** Required. The type of the event, such as start, stop, pause, resume. Values: `EXERCISE_EVENT_TYPE_UNSPECIFIED`: Exercise event type is unspecified.; `START`: Exercise start event.; `STOP`: Exercise stop event.; `PAUSE`: Exercise pause event.; `RESUME`: Exercise resume event.; `AUTO_PAUSE`:… */
	exerciseEventType?:
		| 'EXERCISE_EVENT_TYPE_UNSPECIFIED'
		| 'START'
		| 'STOP'
		| 'PAUSE'
		| 'RESUME'
		| 'AUTO_PAUSE'
		| 'AUTO_RESUME';
	/** Required. Exercise event time offset from UTC */
	eventUtcOffset?: string;
	/** Required. Exercise event time */
	eventTime?: string;
};

/** Additional exercise metadata. */
export type FitbitExerciseMetadataInput = {
	/** Optional. Pool length in millimeters. Only present in the swimming exercises. */
	poolLengthMillimeters?: string;
	/** Optional. Whether the exercise had GPS tracking. */
	hasGps?: boolean;
};

/** Gained elevation measured in floors over the time interval */
export type FitbitFloorsInput = {
	/** Required. Observed interval */
	interval?: FitbitObservationTimeIntervalInput;
	/** Required. Number of floors in the recorded interval. Must be in the range `[0, 1000000]`. */
	count?: string;
};

/** Represents a food item. */
export type FitbitFoodInput = {
	/** Required. The display name of the food. */
	displayName?: string;
	/** Optional. Value representing the energy from fat of the food for the default serving. */
	energyFromFat?: FitbitEnergyQuantityInput;
	/** Optional. Value representing the average energy of the food for the default serving. */
	energyAvg?: FitbitEnergyQuantityInput;
	/** Optional. Value representing the nutrients of the food for the default serving. */
	nutrients?: Array<FitbitNutrientQuantityInput>;
	/** Required. The access level of the food. Values: `FOOD_ACCESS_LEVEL_UNSPECIFIED`: Unspecified food access level.; `FOOD_ACCESS_LEVEL_PUBLIC`: Public food access level.; `FOOD_ACCESS_LEVEL_PRIVATE`: Private food access level.. */
	accessLevel?:
		| 'FOOD_ACCESS_LEVEL_UNSPECIFIED'
		| 'FOOD_ACCESS_LEVEL_PUBLIC'
		| 'FOOD_ACCESS_LEVEL_PRIVATE';
	/** Optional. Value representing the total carbohydrate of the food for the default serving. */
	totalCarbohydrate?: FitbitWeightQuantityInput;
	/** Optional. The serving of the food. */
	servings?: Array<FitbitFoodServingInput>;
	/** Optional. The language code where the food is available in format xx-XX. Supported values are defined in Settings.food_language_code. */
	languageCode?: string;
	/** Optional. Value representing the minimum energy of the food for the default serving. */
	energyMin?: FitbitEnergyQuantityInput;
	/** Optional. Value representing the total fat of the food for the default serving. */
	totalFat?: FitbitWeightQuantityInput;
	/** Optional. Value representing the maximum energy of the food for the default serving. */
	energyMax?: FitbitEnergyQuantityInput;
	/** Optional. The description of the food. */
	description?: string;
	/** Optional. The meal type associated with this food. Values: `MEAL_TYPE_UNSPECIFIED`: Unspecified meal type.; `BEFORE_BREAKFAST`: Value representing a meal before breakfast.; `BREAKFAST`: Value representing a breakfast.; `BEFORE_LUNCH`: Value representing a morning snack.; `LUNCH`: Value… */
	mealType?:
		| 'MEAL_TYPE_UNSPECIFIED'
		| 'BEFORE_BREAKFAST'
		| 'BREAKFAST'
		| 'BEFORE_LUNCH'
		| 'LUNCH'
		| 'BEFORE_DINNER'
		| 'DINNER'
		| 'AFTER_DINNER'
		| 'SNACK'
		| 'ANYTIME';
	/** Optional. The brand of the food. */
	brand?: string;
	/** Required. Value representing the default serving of the food. */
	defaultServing?: FitbitFoodServingInput;
};

/** Represents a food measurement unit. */
export type FitbitFoodMeasurementUnitInput = {
	/** Optional. The plural display name of the food measurement unit (e.g., "grams", "pieces"). */
	pluralDisplayName?: string;
	/** Required. The display name of the food measurement unit (e.g., "gram", "piece"). */
	displayName?: string;
};

/** Represents different properties and information about the serving of a specific food. */
export type FitbitFoodServingInput = {
	/** Required. Food measurement unit */
	foodMeasurementUnit?: string;
	/** Optional. Amount of food consumed, fractional values are supported. */
	amount?: number;
	/** Optional. Value representing the multiplier used to compute the energy when using this serving instead of the default serving. */
	multiplier?: number;
};

/** A single heart beat measurement. */
export type FitbitHeartBeatInput = {
	/** Required. The time of the heart beat measurement. */
	physicalTime?: string;
	/** Required. The UTC offset of the user's timezone when the heart beat measurement occurred. */
	utcOffset?: string;
	/** Required. The beats-per-minute value extrapolated from the time before the following heart beat. This is calculated as 60000 / rr, where rr is the gap between heart beats in milliseconds (IBI - Interbeat Interval). */
	beatsPerMinute?: number;
};

/** A heart rate measurement. */
export type FitbitHeartRateInput = {
	/** Optional. Metadata about the heart rate sample. */
	metadata?: FitbitHeartRateMetadataInput;
	/** Required. The heart rate value in beats per minute. Must be in the range `[1, 300]`. */
	beatsPerMinute?: string;
	/** Required. Observation time */
	sampleTime?: FitbitObservationSampleTimeInput;
};

/** Heart rate metadata. */
export type FitbitHeartRateMetadataInput = {
	/** Optional. Indicates the user’s level of activity when the heart rate sample was measured Values: `MOTION_CONTEXT_UNSPECIFIED`: The default value when no data is available.; `ACTIVE`: The user is active.; `SEDENTARY`: The user is inactive.. */
	motionContext?: 'MOTION_CONTEXT_UNSPECIFIED' | 'ACTIVE' | 'SEDENTARY';
	/** Optional. Indicates the location of the sensor that measured the heart rate. Values: `SENSOR_LOCATION_UNSPECIFIED`: The default value when no data is available.; `CHEST`: Chest sensor.; `WRIST`: Wrist sensor.; `FINGER`: Finger sensor.; `HAND`: Hand sensor.; `EAR_LOBE`: Ear lobe sensor.; `FOOT`:… */
	sensorLocation?:
		| 'SENSOR_LOCATION_UNSPECIFIED'
		| 'CHEST'
		| 'WRIST'
		| 'FINGER'
		| 'HAND'
		| 'EAR_LOBE'
		| 'FOOT';
};

/** Captures user's heart rate variability (HRV) as measured by the root mean square of successive differences (RMSSD) between normal heartbeats or by standard deviation of the inter-beat intervals (SDNN). */
export type FitbitHeartRateVariabilityInput = {
	/** Optional. Additional information about the heart rate variability measurement. */
	metadata?: FitbitHeartRateVariabilityMetadataInput;
	/** Required. The time of the heart rate variability measurement. */
	sampleTime?: FitbitObservationSampleTimeInput;
	/** Optional. The standard deviation of the heart rate variability measurement. */
	standardDeviationMilliseconds?: number;
	/** Optional. The root mean square of successive differences between normal heartbeats. This is a measure of heart rate variability used by Google Health. Must be in the range `[1, 200]`. */
	rootMeanSquareOfSuccessiveDifferencesMilliseconds?: number;
};

/** Metadata for HeartRateVariability. */
export type FitbitHeartRateVariabilityMetadataInput = {
	/** Optional. The power in interbeat interval fluctuations within the high frequency band (0.15 Hz - 0.4 Hz). */
	highFrequencyPower?: number;
	/** Optional. The power in interbeat interval fluctuations within the low frequency band (0.04 Hz - 0.15 Hz). */
	lowFrequencyPower?: number;
};

/** The heart rate zone. */
export type FitbitHeartRateZoneInput = {
	/** Required. The heart rate zone type. Values: `HEART_RATE_ZONE_TYPE_UNSPECIFIED`: Unspecified heart rate zone.; `LIGHT`: The light heart rate zone.; `MODERATE`: The moderate heart rate zone.; `VIGOROUS`: The vigorous heart rate zone.; `PEAK`: The peak heart rate zone.. */
	heartRateZoneType?:
		| 'HEART_RATE_ZONE_TYPE_UNSPECIFIED'
		| 'LIGHT'
		| 'MODERATE'
		| 'VIGOROUS'
		| 'PEAK';
	/** Required. Minimum heart rate for this zone in beats per minute. */
	minBeatsPerMinute?: string;
	/** Required. Maximum heart rate for this zone in beats per minute. */
	maxBeatsPerMinute?: string;
};

/** Body height measurement. */
export type FitbitHeightInput = {
	/** Required. The time at which the height was recorded. */
	sampleTime?: FitbitObservationSampleTimeInput;
	/** Required. Height of the user in millimeters. Must be in the range `[0, 3000]`. */
	heightMillimeters?: string;
};

/** Holds information about a user logged hydration. */
export type FitbitHydrationLogInput = {
	/** Required. Observed interval. */
	interval?: FitbitSessionTimeIntervalInput;
	/** Required. Amount of liquid (ex. water) consumed. */
	amountConsumed?: FitbitVolumeQuantityInput;
};

/** Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time. */
export type FitbitIntervalInput = {
	/** Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end. */
	endTime?: string;
	/** Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start. */
	startTime?: string;
};

/** Represents an Irregular Rhythm Notification alert, indicating a potential sign of atrial fibrillation (AFib). This data type is based on SaMD feature and any changes to it may require additional review. */
export type FitbitIrregularRhythmNotificationInput = {
	/** Required. Observed interval. */
	interval?: FitbitSessionTimeIntervalInput;
	/** Optional. The overlapping analysis windows that were used to evaluate rhythm for potential AFib, containing specific information about the user's heart rhythm. */
	alertWindows?: Array<FitbitAlertWindowInput>;
};

/** Menstrual period record. */
export type FitbitMenstrualPeriodInput = {
	/** Optional. Standard free-form notes captured at manual logging. */
	notes?: string;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeIntervalInput;
};

/** Summary metrics for an exercise. */
export type FitbitMetricsSummaryInput = {
	/** Optional. Total elevation gain during the exercise. */
	elevationGainMillimeters?: number;
	/** Optional. Mobility workouts specific metrics. Only present in the advanced running exercises. */
	mobilityMetrics?: FitbitMobilityMetricsInput;
	/** Optional. Total active zone minutes for the exercise. */
	activeZoneMinutes?: string;
	/** Optional. Total steps taken during the exercise. */
	steps?: string;
	/** Optional. Average heart rate during the exercise. */
	averageHeartRateBeatsPerMinute?: string;
	/** Optional. Total calories burned by the user during the exercise. */
	caloriesKcal?: number;
	/** Optional. Time spent in each heart rate zone. */
	heartRateZoneDurations?: FitbitTimeInHeartRateZonesInput;
	/** Optional. Average pace in seconds per meter. */
	averagePaceSecondsPerMeter?: number;
	/** Optional. Total distance covered by the user during the exercise. */
	distanceMillimeters?: number;
	/** Optional. Number of full pool lengths completed during the exercise. Only present in the swimming exercises at the top level as in the summary of the whole exercise. */
	totalSwimLengths?: number;
	/** Optional. Average speed in millimeters per second. */
	averageSpeedMillimetersPerSecond?: number;
	/** Optional. Run VO2 max value for the exercise. Only present in the running exercises at the top level as in the summary of the whole exercise. */
	runVo2Max?: number;
};

/** Mobility workouts specific metrics */
export type FitbitMobilityMetricsInput = {
	/** Optional. Cadence is a measure of the frequency of your foot strikes. Steps / min in real time during workout. */
	avgCadenceStepsPerMinute?: number;
	/** Optional. Distance off the ground your center of mass moves with each stride while running */
	avgVerticalOscillationMillimeters?: string;
	/** Optional. Stride length is a measure of the distance covered by a single stride */
	avgStrideLengthMillimeters?: string;
	/** Optional. The ground contact time for a particular stride is the amount of time for which the foot was in contact with the ground on that stride */
	avgGroundContactTimeDuration?: string;
	/** Optional. Vertical oscillation/stride length between [5.0, 11.0]. */
	avgVerticalRatio?: number;
};

/** Moods record. */
export type FitbitMoodsInput = {
	/** Optional. The valences. */
	valences?: Array<
		'VALENCE_UNSPECIFIED' | 'UNPLEASANT' | 'BASELINE' | 'PLEASANT'
	>;
	/** Required. The time at which moods were measured. */
	sampleTime?: FitbitObservationSampleTimeInput;
	/** Required. The moods logged. */
	moods?: Array<
		| 'MOOD_UNSPECIFIED'
		| 'AMAZED'
		| 'AMUSED'
		| 'ANGRY'
		| 'ANNOYED'
		| 'ANXIOUS'
		| 'HAPPY'
		| 'CONTENT'
		| 'SAD'
		| 'WORRIED'
		| 'FRUSTRATED'
		| 'EXCITED'
		| 'CALM'
		| 'STRESSED'
		| 'ASHAMED'
		| 'BRAVE'
		| 'CONFIDENT'
		| 'DISAPPOINTED'
		| 'DISCOURAGED'
		| 'DISGUSTED'
		| 'DRAINED'
		| 'EMBARRASSED'
		| 'GRATEFUL'
		| 'GUILTY'
		| 'HOPEFUL'
		| 'HOPELESS'
		| 'INDIFFERENT'
		| 'IRRITATED'
		| 'JEALOUS'
		| 'JOYFUL'
		| 'LONELY'
		| 'OVERWHELMED'
		| 'PASSIONATE'
		| 'PEACEFUL'
		| 'PROUD'
		| 'RELIEVED'
		| 'SATISFIED'
		| 'SCARED'
		| 'SURPRISED'
		| 'ENERGIZED'
		| 'FATIGUED'
		| 'VERY_CALM'
		| 'VERY_STRESSED'
		| 'NEUTRAL'
		| 'AFRAID'
		| 'HURTING'
		| 'BORED'
		| 'BITTER'
		| 'ENVIOUS'
		| 'CONFUSED'
		| 'CURIOUS'
		| 'AWESTRUCK'
		| 'INSPIRED'
		| 'LONGING'
		| 'ACCOMPLISHED'
		| 'LOVING'
		| 'COMPASSIONATE'
		| 'DEPRESSED'
		| 'GOOD'
		| 'LOW_ENERGY'
		| 'OBSESSIVE_THOUGHTS'
		| 'PANIC'
		| 'PLAYFUL'
		| 'PLEASED'
		| 'SENSITIVE'
		| 'SLEEPY'
		| 'SWINGS'
		| 'UNHAPPY'
		| 'VERY_SELF_CRITICAL'
	>;
};

/** Represents the quantity of a nutrient. */
export type FitbitNutrientQuantityInput = {
	/** Required. The nutrient type. */
	nutrient?:
		| 'NUTRIENT_UNSPECIFIED'
		| 'BIOTIN'
		| 'CAFFEINE'
		| 'CALCIUM'
		| 'CHLORIDE'
		| 'CARBOHYDRATES'
		| 'CHOLESTEROL'
		| 'CHROMIUM'
		| 'COPPER'
		| 'DIETARY_FIBER'
		| 'FOLIC_ACID'
		| 'IODINE'
		| 'IRON'
		| 'MAGNESIUM'
		| 'MANGANESE'
		| 'MOLYBDENUM'
		| 'MONOUNSATURATED_FAT'
		| 'NIACIN'
		| 'PANTOTHENIC_ACID'
		| 'PHOSPHORUS'
		| 'POLYUNSATURATED_FAT'
		| 'POTASSIUM'
		| 'PROTEIN'
		| 'RIBOFLAVIN'
		| 'SATURATED_FAT'
		| 'SELENIUM'
		| 'SODIUM'
		| 'SUGAR'
		| 'THIAMIN'
		| 'TRANS_FAT'
		| 'UNSATURATED_FAT'
		| 'VITAMIN_A'
		| 'VITAMIN_B12'
		| 'VITAMIN_B6'
		| 'VITAMIN_C'
		| 'VITAMIN_D'
		| 'VITAMIN_E'
		| 'VITAMIN_K'
		| 'ZINC'
		| 'FOLATE';
	/** Required. The quantity of the nutrient, measured in grams. */
	quantity?: FitbitWeightQuantityInput;
};

/** Holds information about food logged by a user. There are two ways of creating a nutrition log based on the food type: 1. Identified food: Using the food field, which is a reference to a Food resource. In this case fields `nutrients`, `energy`, `energy_from_fat`, `total_carbohydrate`,… */
export type FitbitNutritionLogInput = {
	/** Optional. The resource name of the Food item. Required when creating a nutrition log from an identified food. For anonymous food logs, use the `food_display_name` field instead. */
	food?: string;
	/** Optional. The energy from fat, measured in kilocalories (`kcal`). */
	energyFromFat?: FitbitEnergyQuantityInput;
	/** Optional. The meal category. One of `BREAKFAST`, `LUNCH`, `DINNER`, or `SNACK`. Values: `MEAL_TYPE_UNSPECIFIED`: Unspecified meal type.; `BEFORE_BREAKFAST`: Value representing a meal before breakfast.; `BREAKFAST`: Value representing a breakfast.; `BEFORE_LUNCH`: Value representing a morning… */
	mealType?:
		| 'MEAL_TYPE_UNSPECIFIED'
		| 'BEFORE_BREAKFAST'
		| 'BREAKFAST'
		| 'BEFORE_LUNCH'
		| 'LUNCH'
		| 'BEFORE_DINNER'
		| 'DINNER'
		| 'AFTER_DINNER'
		| 'SNACK'
		| 'ANYTIME';
	/** Optional. The serving information for the logged food. */
	serving?: FitbitServingInput;
	/** Optional. An array of individual nutrient values for the nutrition log. */
	nutrients?: Array<FitbitNutrientQuantityInput>;
	/** Required. The time window when the food was logged. */
	interval?: FitbitSessionTimeIntervalInput;
	/** Optional. The total fat content, measured in grams. */
	totalFat?: FitbitWeightQuantityInput;
	/** Optional. The total carbohydrate content, measured in grams. */
	totalCarbohydrate?: FitbitWeightQuantityInput;
	/** Optional. The total energy of the food, measured in kilocalories (`kcal`). */
	energy?: FitbitEnergyQuantityInput;
	/** The display name of the food. For identified food logs, this is populated automatically from the referenced food. */
	foodDisplayName?: string;
};

/** Represents a sample time of an observed data point. */
export type FitbitObservationSampleTimeInput = {
	/** Required. The time of the observation. */
	physicalTime?: string;
	/** Required. The offset of the user's local time during the observation relative to the Coordinated Universal Time (UTC). */
	utcOffset?: string;
};

/** Represents a time interval of an observed data point. */
export type FitbitObservationTimeIntervalInput = {
	/** Required. The offset of the user's local time at the start of the observation relative to the Coordinated Universal Time (UTC). */
	startUtcOffset?: string;
	/** Required. Observed interval start time. */
	startTime?: string;
	/** Required. The offset of the user's local time at the end of the observation relative to the Coordinated Universal Time (UTC). */
	endUtcOffset?: string;
	/** Required. Observed interval end time. */
	endTime?: string;
};

/** A time interval to represent an out-of-bed segment. */
export type FitbitOutOfBedSegmentInput = {
	/** Required. The offset of the user's local time at the end of the segment relative to the Coordinated Universal Time (UTC). */
	endUtcOffset?: string;
	/** Required. The offset of the user's local time at the start of the segment relative to the Coordinated Universal Time (UTC). */
	startUtcOffset?: string;
	/** Required. Segment end time. */
	endTime?: string;
	/** Required. Segment tart time. */
	startTime?: string;
};

/** Ovulation test record. */
export type FitbitOvulationTestInput = {
	/** Optional. The type of ovulation test. Values: `TEST_TYPE_UNSPECIFIED`: Unspecified test type.; `STRIP`: Test strip.; `DIGITAL`: Digital test.; `OWN_METHOD`: The user's own method, not a test kit.. */
	testType?: 'TEST_TYPE_UNSPECIFIED' | 'STRIP' | 'DIGITAL' | 'OWN_METHOD';
	/** Required. The time at which ovulation test was measured. */
	sampleTime?: FitbitObservationSampleTimeInput;
	/** Required. The result of the ovulation test. Values: `OVULATION_TEST_RESULT_UNSPECIFIED`: Unspecified result.; `NEGATIVE`: Negative result.; `LUTEINIZING_HORMONE_SURGE`: Luteinizing hormone surge.; `ESTROGEN_SURGE`: Estrogen surge.; `POSITIVE`: Positive result.; `INDETERMINATE`: Indeterminate… */
	result?:
		| 'OVULATION_TEST_RESULT_UNSPECIFIED'
		| 'NEGATIVE'
		| 'LUTEINIZING_HORMONE_SURGE'
		| 'ESTROGEN_SURGE'
		| 'POSITIVE'
		| 'INDETERMINATE'
		| 'OWN_METHOD';
};

/** Captures the user's instantaneous oxygen saturation percentage (SpO2). */
export type FitbitOxygenSaturationInput = {
	/** Required. The time at which oxygen saturation was measured. */
	sampleTime?: FitbitObservationSampleTimeInput;
	/** Required. The oxygen saturation percentage. Must be in the range `[0, 100]`. */
	percentage?: number;
};

/** Records respiratory rate details during sleep. Can have multiple per day if the user sleeps multiple times. */
export type FitbitRespiratoryRateSleepSummaryInput = {
	/** Optional. Respiratory rate statistics for deep sleep. */
	deepSleepStats?: FitbitRespiratoryRateSleepSummaryStatisticsInput;
	/** Required. The time at which respiratory rate was measured. */
	sampleTime?: FitbitObservationSampleTimeInput;
	/** Required. Full respiratory rate statistics. */
	fullSleepStats?: FitbitRespiratoryRateSleepSummaryStatisticsInput;
	/** Optional. Respiratory rate statistics for REM sleep. */
	remSleepStats?: FitbitRespiratoryRateSleepSummaryStatisticsInput;
	/** Optional. Respiratory rate statistics for light sleep. */
	lightSleepStats?: FitbitRespiratoryRateSleepSummaryStatisticsInput;
};

/** Respiratory rate statistics for a given sleep stage. */
export type FitbitRespiratoryRateSleepSummaryStatisticsInput = {
	/** Required. Average breaths per minute. */
	breathsPerMinute?: number;
	/** Optional. How trustworthy the data is for the computation. */
	signalToNoise?: number;
	/** Optional. Standard deviation of the respiratory rate during sleep. */
	standardDeviation?: number;
};

/** VO2 max value calculated based on the user's running activity. Value stored in ml/kg/min. */
export type FitbitRunVO2MaxInput = {
	/** Required. The time at which the metric was measured. */
	sampleTime?: FitbitObservationSampleTimeInput;
	/** Required. Run VO2 max value in ml/kg/min. Must be in the range `[0, 100]`. */
	runVo2Max?: number;
};

/** SedentaryPeriod SedentaryPeriod data represents the periods of time that the user was sedentary (i.e. not moving while wearing the device). */
export type FitbitSedentaryPeriodInput = {
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeIntervalInput;
};

/** Represents different properties and information about the serving of a specific food. */
export type FitbitServingInput = {
	/** Required. Food measurement unit */
	foodMeasurementUnit?: string;
	/** Optional. The number of servings. */
	amount?: number;
};

/** Represents a time interval of session data point, which bundles multiple observed metrics together. */
export type FitbitSessionTimeIntervalInput = {
	/** Required. The start time of the observed session. */
	startTime?: string;
	/** Required. The offset of the user's local time at the end of the session relative to the Coordinated Universal Time (UTC). */
	endUtcOffset?: string;
	/** Required. The end time of the observed session. */
	endTime?: string;
	/** Required. The offset of the user's local time at the start of the session relative to the Coordinated Universal Time (UTC). */
	startUtcOffset?: string;
};

/** A sleep session possibly including stages. */
export type FitbitSleepInput = {
	/** Optional. “Out of bed” segments that can overlap with sleep stages. */
	outOfBedSegments?: Array<FitbitOutOfBedSegmentInput>;
	/** Optional. Sleep metadata: `processed`, `main_sleep`, `manually_edited`, and `stages_status`. */
	metadata?: FitbitSleepMetadataInput;
	/** Optional. List of non-overlapping contiguous sleep stage segments that cover the sleep period. */
	stages?: Array<FitbitSleepStageInput>;
	/** Required. Observed sleep interval. */
	interval?: FitbitSessionTimeIntervalInput;
	/** Optional. SleepType: classic or stages. Values: `SLEEP_TYPE_UNSPECIFIED`: Sleep type is unspecified.; `CLASSIC`: Classic sleep is a sleep with 3 stages types: AWAKE, RESTLESS and ASLEEP.; `STAGES`: On top of "classic" sleep stages an additional processing pass can calculate stages more… */
	type?: 'SLEEP_TYPE_UNSPECIFIED' | 'CLASSIC' | 'STAGES';
};

/** Additional information about how the sleep was processed. */
export type FitbitSleepMetadataInput = {
	/** Optional. Sleep identifier relevant in the context of the data source. */
	externalId?: string;
};

/** Sleep stage segment. */
export type FitbitSleepStageInput = {
	/** Required. Sleep stage type: AWAKE, DEEP, REM, LIGHT etc. Values: `SLEEP_STAGE_TYPE_UNSPECIFIED`: The default unset value.; `AWAKE`: Sleep stage AWAKE.; `LIGHT`: Sleep stage LIGHT.; `DEEP`: Sleep stage DEEP.; `REM`: Sleep stage REM.; `ASLEEP`: Sleep stage ASLEEP.; `RESTLESS`: Sleep stage RESTLESS.. */
	type?:
		| 'SLEEP_STAGE_TYPE_UNSPECIFIED'
		| 'AWAKE'
		| 'LIGHT'
		| 'DEEP'
		| 'REM'
		| 'ASLEEP'
		| 'RESTLESS';
	/** Required. The offset of the user's local time at the start of the sleep stage relative to the Coordinated Universal Time (UTC). */
	startUtcOffset?: string;
	/** Required. Sleep stage end time. */
	endTime?: string;
	/** Required. The offset of the user's local time at the end of the sleep stage relative to the Coordinated Universal Time (UTC). */
	endUtcOffset?: string;
	/** Required. Sleep stage start time. */
	startTime?: string;
};

/** Represents splits or laps recorded within an exercise. Lap events partition a workout into segments based on criteria like distance, time, or calories. */
export type FitbitSplitSummaryInput = {
	/** Required. Lap start time */
	startTime?: string;
	/** Required. Summary metrics for this split. */
	metricsSummary?: FitbitMetricsSummaryInput;
	/** Required. Method used to split the exercise laps. Users may manually mark the lap as complete even if the tracking is automatic. Values: `SPLIT_TYPE_UNSPECIFIED`: Split type is unspecified.; `MANUAL`: Manual split.; `DURATION`: Split by duration.; `DISTANCE`: Split by distance.; `CALORIES`:… */
	splitType?:
		| 'SPLIT_TYPE_UNSPECIFIED'
		| 'MANUAL'
		| 'DURATION'
		| 'DISTANCE'
		| 'CALORIES';
	/** Required. Lap end time offset from UTC */
	endUtcOffset?: string;
	/** Required. Lap start time offset from UTC */
	startUtcOffset?: string;
	/** Required. Lap end time */
	endTime?: string;
};

/** Step count over the time interval. */
export type FitbitStepsInput = {
	/** Required. Number of steps in the recorded interval. Must be in the range `[0, 1000000]`. */
	count?: string;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeIntervalInput;
};

/** Swim lengths data over the time interval. */
export type FitbitSwimLengthsDataInput = {
	/** Required. Number of strokes in the lap. */
	strokeCount?: string;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeIntervalInput;
	/** Required. Swim stroke type. Values: `SWIM_STROKE_TYPE_UNSPECIFIED`: Swim stroke type is unspecified.; `FREESTYLE`: Freestyle swim stroke type.; `BACKSTROKE`: Backstroke swim stroke type.; `BREASTSTROKE`: Breaststroke swim stroke type.; `BUTTERFLY`: Butterfly swim stroke type.. */
	swimStrokeType?:
		| 'SWIM_STROKE_TYPE_UNSPECIFIED'
		| 'FREESTYLE'
		| 'BACKSTROKE'
		| 'BREASTSTROKE'
		| 'BUTTERFLY';
};

/** Symptoms logged by the user. */
export type FitbitSymptomsInput = {
	/** Required. Time when the symptoms were logged. */
	sampleTime?: FitbitObservationSampleTimeInput;
	/** Required. List of symptoms experienced. */
	symptoms?: Array<
		| 'SYMPTOM_VALUE_UNSPECIFIED'
		| 'CRAMPS'
		| 'HEADACHE'
		| 'TENDER_BREASTS'
		| 'ACNE'
		| 'SICK'
		| 'BLOATED'
		| 'HOT_FLASHES'
		| 'PMS'
		| 'COUGH'
		| 'FEVER'
		| 'DIFFICULTY_BREATHING'
		| 'BACK_PAIN'
		| 'SHAKINESS'
		| 'HUNGER'
		| 'SWEATING'
		| 'ANXIETY'
		| 'THIRST'
		| 'FREQUENT_URINATION'
		| 'BLURRED_VISION'
		| 'OTHER'
		| 'SEX_DRIVE_HIGH'
		| 'SEX_DRIVE_MEDIUM'
		| 'SEX_DRIVE_LOW'
		| 'HEART_PALPITATIONS'
		| 'FAINTING'
		| 'CHEST_PAIN'
		| 'FATIGUE'
		| 'CONFUSION'
		| 'DIZZINESS'
		| 'ABDOMINAL_PAIN'
		| 'BLADDER_LEAKS'
		| 'BLEEDING_GUMS'
		| 'BRAIN_FOG'
		| 'BURNING_MOUTH'
		| 'CONSTIPATION'
		| 'CRAVINGS'
		| 'DECREASED_APPETITE'
		| 'DIARRHEA'
		| 'DRAWING_PAIN'
		| 'DRY_EYES'
		| 'DRY_HAIR'
		| 'DRY_SKIN'
		| 'EXHAUSTION'
		| 'FEEL_GOOD'
		| 'FOOD_AVERSIONS'
		| 'HAIR_LOSS'
		| 'HEARTBURN'
		| 'HYPERPIGMENTATION'
		| 'INCREASED_APPETITE'
		| 'INCREASED_APPETITE_V2'
		| 'INSOMNIA'
		| 'JOINT_PAIN'
		| 'LEG_CRAMPS'
		| 'MILKY_NIPPLE_DISCHARGE'
		| 'NAUSEA'
		| 'NIGHT_SWEATS'
		| 'NORMAL_DIGESTION'
		| 'NORMAL_STOOL'
		| 'PERINEUM_PAIN'
		| 'SLEEPINESS'
		| 'STRETCH_MARKS'
		| 'SWELLING'
		| 'VAGINAL_DRYNESS'
		| 'VAGINAL_ITCHING'
		| 'VOMITING'
		| 'LIMBS_SWELLING'
		| 'FACE_SWELLING'
		| 'NASAL_CONGESTION'
	>;
};

/** Time in heart rate zone record. It's an interval spent in specific heart rate zone. */
export type FitbitTimeInHeartRateZoneInput = {
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeIntervalInput;
	/** Required. Heart rate zone type. Values: `HEART_RATE_ZONE_TYPE_UNSPECIFIED`: Unspecified heart rate zone.; `LIGHT`: The light heart rate zone.; `MODERATE`: The moderate heart rate zone.; `VIGOROUS`: The vigorous heart rate zone.; `PEAK`: The peak heart rate zone.. */
	heartRateZoneType?:
		| 'HEART_RATE_ZONE_TYPE_UNSPECIFIED'
		| 'LIGHT'
		| 'MODERATE'
		| 'VIGOROUS'
		| 'PEAK';
};

/** Time spent in each heart rate zone. */
export type FitbitTimeInHeartRateZonesInput = {
	/** Optional. Time spent in light heart rate zone. */
	lightTime?: string;
	/** Optional. Time spent in vigorous heart rate zone. */
	vigorousTime?: string;
	/** Optional. Time spent in peak heart rate zone. */
	peakTime?: string;
	/** Optional. Time spent in moderate heart rate zone. */
	moderateTime?: string;
};

/** Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`. */
export type FitbitTimeOfDayInput = {
	/** Fractions of seconds, in nanoseconds. Must be greater than or equal to 0 and less than or equal to 999,999,999. */
	nanos?: number;
	/** Seconds of a minute. Must be greater than or equal to 0 and typically must be less than or equal to 59. An API may allow the value 60 if it allows leap-seconds. */
	seconds?: number;
	/** Minutes of an hour. Must be greater than or equal to 0 and less than or equal to 59. */
	minutes?: number;
	/** Hours of a day in 24 hour format. Must be greater than or equal to 0 and typically must be less than or equal to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time. */
	hours?: number;
};

/** VO2 max measurement. */
export type FitbitVO2MaxInput = {
	/** Optional. The method used to measure the VO2 max value. Values: `MEASUREMENT_METHOD_UNSPECIFIED`: Unspecified measurement method.; `FITBIT_RUN`: Fitbit specific, measures VO2 max rate during a run.; `GOOGLE_DEMOGRAPHIC`: Google specific, measures VO2 max rate for a user based on their… */
	measurementMethod?:
		| 'MEASUREMENT_METHOD_UNSPECIFIED'
		| 'FITBIT_RUN'
		| 'GOOGLE_DEMOGRAPHIC'
		| 'COOPER_TEST'
		| 'HEART_RATE_RATIO'
		| 'METABOLIC_CART'
		| 'MULTISTAGE_FITNESS_TEST'
		| 'ROCKPORT_FITNESS_TEST'
		| 'MAX_EXERCISE'
		| 'PREDICTION_SUB_MAX_EXERCISE'
		| 'PREDICTION_NON_EXERCISE'
		| 'OTHER';
	/** Required. VO2 max value measured as in ml consumed oxygen / kg of body weight / min. Must be in the range `[0, 100]`. */
	vo2Max?: number;
	/** Required. The time at which VO2 max was measured. */
	sampleTime?: FitbitObservationSampleTimeInput;
};

/** Represents the volume quantity. */
export type FitbitVolumeQuantityInput = {
	/** Required. Value representing the volume in milliliters. Must be in the range `[0, 100000]`. */
	milliliters?: number;
	/** Optional. Value representing the user provided unit, used only for user-facing input and display purposes. In the API format, all volume quantities are converted to milliliters. Values: `VOLUME_UNIT_UNSPECIFIED`: Unspecified volume unit.; `CUP_IMPERIAL`: Cup (imperial); `CUP_US`: Cup (US);… */
	userProvidedUnit?:
		| 'VOLUME_UNIT_UNSPECIFIED'
		| 'CUP_IMPERIAL'
		| 'CUP_US'
		| 'FLUID_OUNCE_IMPERIAL'
		| 'FLUID_OUNCE_US'
		| 'LITER'
		| 'MILLILITER'
		| 'PINT_IMPERIAL'
		| 'PINT_US';
};

/** Body weight measurement. */
export type FitbitWeightInput = {
	/** Required. The time at which the weight was measured */
	sampleTime?: FitbitObservationSampleTimeInput;
	/** Optional. Standard free-form notes captured at manual logging. */
	notes?: string;
	/** Required. Weight of a user in grams. Must be in the range `[0, 1000000]`. */
	weightGrams?: number;
};

/** Represents the weight quantity. */
export type FitbitWeightQuantityInput = {
	/** Required. The weight value in grams. Must be in the range `[0, 100000]`. */
	grams?: number;
	/** Optional. Value representing the user provided unit. Values: `WEIGHT_UNIT_UNSPECIFIED`: Unspecified weight unit.; `GRAM`: Value representing gram.; `KILOGRAM`: Value representing kilogram.; `OUNCE`: Value representing ounce.; `POUND`: Value representing pound.; `STONE`: Value representing… */
	userProvidedUnit?:
		| 'WEIGHT_UNIT_UNSPECIFIED'
		| 'GRAM'
		| 'KILOGRAM'
		| 'OUNCE'
		| 'POUND'
		| 'STONE'
		| 'MILLIGRAM'
		| 'MICROGRAM'
		| 'NANOGRAM';
};

/** Energy burned as part of an activity, excluding the basal energy burn. */
export type FitbitActiveEnergyBurned = {
	/** Required. Observed interval */
	interval?: FitbitObservationTimeInterval | null;
	/** Required. Energy burned during an activity, measured in kilocalories. Must be in the range `[0, 1000000]`. */
	kcal?: number | null;
};

/** Represents the result of the rollup of active energy burned. */
export type FitbitActiveEnergyBurnedRollupValue = {
	/** Output only. Sum of the active energy burned in kilocalories. */
	kcalSum?: number | null;
};

/** Record of active minutes in a given time interval. */
export type FitbitActiveMinutes = {
	/** Required. Active minutes by activity level. At most one record per activity level is allowed. */
	activeMinutesByActivityLevel?: Array<FitbitActiveMinutesByActivityLevel> | null;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeInterval | null;
};

/** Active minutes at a given activity level. */
export type FitbitActiveMinutesByActivityLevel = {
	/** Required. Number of whole minutes spent in activity. */
	activeMinutes?: string | null;
	/** Required. The level of activity. Values: `ACTIVITY_LEVEL_UNSPECIFIED`: Activity level is unspecified.; `LIGHT`: Light activity level.; `MODERATE`: Moderate activity level.; `VIGOROUS`: Vigorous activity level.. */
	activityLevel?: string | null;
};

/** Active minutes by activity level. */
export type FitbitActiveMinutesRollupByActivityLevel = {
	/** Number of whole minutes spent in activity. */
	activeMinutesSum?: string | null;
	/** The level of activity. Values: `ACTIVITY_LEVEL_UNSPECIFIED`: Activity level is unspecified.; `LIGHT`: Light activity level.; `MODERATE`: Moderate activity level.; `VIGOROUS`: Vigorous activity level.. */
	activityLevel?: string | null;
};

/** Represents the result of the rollup of the active minutes data type. */
export type FitbitActiveMinutesRollupValue = {
	/** Active minutes by activity level. At most one record per activity level is allowed. */
	activeMinutesRollupByActivityLevel?: Array<FitbitActiveMinutesRollupByActivityLevel> | null;
};

/** Record of active zone minutes in a given time interval. */
export type FitbitActiveZoneMinutes = {
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeInterval | null;
	/** Required. Heart rate zone in which the active zone minutes have been earned, in the given time interval. Values: `HEART_RATE_ZONE_UNSPECIFIED`: Unspecified heart rate zone.; `FAT_BURN`: The fat burn heart rate zone.; `CARDIO`: The cardio heart rate zone.; `PEAK`: The peak heart rate zone.. */
	heartRateZone?: string | null;
	/** Required. Number of Active Zone Minutes earned in the given time interval. Note: active_zone_minutes equals to 1 for low intensity (fat burn) zones or 2 for high intensity zones (cardio, peak). */
	activeZoneMinutes?: string | null;
};

/** Represents the result of the rollup of the active zone minutes data type. */
export type FitbitActiveZoneMinutesRollupValue = {
	/** Active zone minutes in `HeartRateZone.PEAK`. */
	sumInPeakHeartZone?: string | null;
	/** Active zone minutes in `HeartRateZone.CARDIO`. */
	sumInCardioHeartZone?: string | null;
	/** Active zone minutes in `HeartRateZone.FAT_BURN`. */
	sumInFatBurnHeartZone?: string | null;
};

/** Internal type to capture activity level during a certain time interval. */
export type FitbitActivityLevel = {
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeInterval | null;
	/** Required. Activity level type in the given time interval. Values: `ACTIVITY_LEVEL_TYPE_UNSPECIFIED`: Unspecified activity level type.; `SEDENTARY`: Sedentary activity level.; `LIGHTLY_ACTIVE`: Lightly active activity level.; `MODERATELY_ACTIVE`: Moderately active activity level.; `VERY_ACTIVE`:… */
	activityLevelType?: string | null;
};

/** Represents the total duration in a specific activity level type. */
export type FitbitActivityLevelRollupByActivityLevelType = {
	/** Total duration in the activity level type. */
	totalDuration?: string | null;
	/** Activity level type. Values: `ACTIVITY_LEVEL_TYPE_UNSPECIFIED`: Unspecified activity level type.; `SEDENTARY`: Sedentary activity level.; `LIGHTLY_ACTIVE`: Lightly active activity level.; `MODERATELY_ACTIVE`: Moderately active activity level.; `VERY_ACTIVE`: Very active activity level.. */
	activityLevelType?: string | null;
};

/** Represents the result of the rollup of the activity level data type. */
export type FitbitActivityLevelRollupValue = {
	/** List of total durations in each activity level type. */
	activityLevelRollupsByActivityLevelType?: Array<FitbitActivityLevelRollupByActivityLevelType> | null;
};

/** An analysis window evaluated for AFib. Note: The current version of the algorithm will only produce alerts if all windows are positive. So anything returned from the API will always have the positive bit set to true. Internally, windows can be negative, however. We never save "inconclusive"… */
export type FitbitAlertWindow = {
	/** Required. The end time of the analysis window. */
	endTime?: string | null;
	/** Output only. Observed interval start time in civil time in the timezone the subject is in at the start of the observed interval */
	civilStartTime?: FitbitCivilDateTime | null;
	/** Required. Observed interval. The start time of the analysis window. */
	startTime?: string | null;
	/** Output only. Observed interval end time in civil time in the timezone the subject is in at the end of the observed interval */
	civilEndTime?: FitbitCivilDateTime | null;
	/** Required. The UTC offset of the user's timezone when the analysis window started. */
	startUtcOffset?: string | null;
	/** Required. The UTC offset of the user's timezone when the analysis window ended. */
	endUtcOffset?: string | null;
	/** Optional. All heart beats in the interval contained in this analysis window. */
	heartBeats?: Array<FitbitHeartBeat> | null;
	/** Optional. Flag indicating whether the window was positive for AFib or not. A `true` value indicates that AFib was detected in this window. A `false` value means AFib was not detected, but does not guarantee the absence of AFib. */
	positive?: boolean | null;
};

/** Captures the altitude gain (i.e. deltas), and not level above sea, for a user in millimeters. */
export type FitbitAltitude = {
	/** Required. Altitude gain in millimeters over the observed interval. Must be in the range `[-1000000000, 1000000000]`. */
	gainMillimeters?: string | null;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeInterval | null;
};

/** Represents the result of the rollup of the user's altitude. */
export type FitbitAltitudeRollupValue = {
	/** Sum of the altitude gain in millimeters. */
	gainMillimetersSum?: string | null;
};

/** Optional metadata for the application that provided this data. */
export type FitbitApplication = {
	/** Output only. The Google OAuth 2.0 client ID of the web application or service that recorded the data. This is the client ID used during the Google OAuth flow to obtain user credentials. This field is system-populated when the data is uploaded from Google Web API. */
	googleWebClientId?: string | null;
	/** Output only. The client ID of the application that recorded the data. This ID is a legacy Fitbit API client ID, which is different from a Google OAuth client ID. Example format: `ABC123`. This field is system-populated and used for tracing data from legacy Fitbit API integrations. This field is… */
	webClientId?: string | null;
	/** Output only. A unique identifier for the mobile application that was the source of the data. This is typically the application's package name on Android (e.g., `com.google.fitbit`) or the bundle ID on iOS. This field is informational and helps trace data origin. This field is system-populated… */
	packageName?: string | null;
};

/** Number of calories burned due to basal metabolic rate (BMR) over a period of time. */
export type FitbitBasalEnergyBurned = {
	/** Required. Number of calories burned due to basal metabolic rate in kilocalories over the observed interval. */
	kcal?: number | null;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeInterval | null;
};

/** Represents a blood glucose level measurement. LINT: LEGACY_NAMES */
export type FitbitBloodGlucose = {
	/** Required. Blood glucose level concentration in mg/dL. Must be in the range `[0, 900]`. */
	bloodGlucoseMilligramsPerDeciliter?: number | null;
	/** Optional. Meal type of the measurement. Values: `MEAL_TYPE_UNSPECIFIED`: Unspecified meal type.; `BREAKFAST`: Breakfast.; `LUNCH`: Lunch.; `DINNER`: Dinner.; `SNACK`: Snack.. */
	mealType?: string | null;
	/** Optional. Timing of the measurement. Values: `MEASUREMENT_TIMING_UNSPECIFIED`: Unspecified measurement timing.; `AFTER_MEAL`: Measurement taken after meal.; `BEFORE_MEAL`: Measurement taken before meal.; `FASTING`: Measurement taken while fasting.; `GENERAL`: General measurement (not associated… */
	measurementTiming?: string | null;
	/** Required. The time at which blood glucose was measured. */
	sampleTime?: FitbitObservationSampleTime | null;
	/** Optional. Standard free-form notes captured at manual logging. */
	notes?: string | null;
	/** Optional. Source of the measurement. Values: `MEASUREMENT_SOURCE_UNSPECIFIED`: Unspecified measurement source.; `SELF_MONITORING_BLOOD_GLUCOSE`: Self-monitoring of blood glucose (Blood glucose meter); `CONTINUOUS_GLUCOSE_MONITORING`: Continuous glucose monitoring device; `LAB_TEST`: Laboratory test. */
	measurementSource?: string | null;
	/** Optional. Type of body fluid used to measure the blood glucose. Values: `SPECIMEN_UNSPECIFIED`: Unspecified specimen.; `CAPILLARY_BLOOD`: Capillary blood.; `INTERSTITIAL_FLUID`: Interstitial fluid.; `PLASMA`: Plasma.; `SERUM`: Serum.; `TEARS`: Tears.; `WHOLE_BLOOD`: Whole blood.. */
	specimen?: string | null;
};

/** Represents the result of the rollup of the blood glucose data type. LINT: LEGACY_NAMES */
export type FitbitBloodGlucoseRollupValue = {
	/** Average blood glucose level in mg/dL. */
	bloodGlucoseMilligramsPerDeciliterAvg?: number | null;
};

/** Body fat measurement. */
export type FitbitBodyFat = {
	/** Required. Body fat percentage. Must be in the range `[0, 100]`. */
	percentage?: number | null;
	/** Required. The time at which body fat was measured. */
	sampleTime?: FitbitObservationSampleTime | null;
};

/** Represents the result of the rollup of the body fat data type. */
export type FitbitBodyFatRollupValue = {
	/** Average body fat percentage. */
	bodyFatPercentageAvg?: number | null;
};

/** Represents the result of the rollup of the calories in heart rate zone data type. */
export type FitbitCaloriesInHeartRateZoneRollupValue = {
	/** List of calories burned in each heart rate zone. */
	caloriesInHeartRateZones?: Array<FitbitCaloriesInHeartRateZoneValue> | null;
};

/** Represents the amount of kilocalories burned in a specific heart rate zone. */
export type FitbitCaloriesInHeartRateZoneValue = {
	/** The heart rate zone. Values: `HEART_RATE_ZONE_TYPE_UNSPECIFIED`: Unspecified heart rate zone.; `LIGHT`: The light heart rate zone.; `MODERATE`: The moderate heart rate zone.; `VIGOROUS`: The vigorous heart rate zone.; `PEAK`: The peak heart rate zone.. */
	heartRateZone?: string | null;
	/** The amount of kilocalories burned in the specified heart rate zone. */
	kcal?: number | null;
};

/** Civil time representation similar to google.type.DateTime, but ensures that neither the timezone nor the UTC offset can be set to avoid confusion between civil and physical time queries. */
export type FitbitCivilDateTime = {
	/** Required. Calendar date. */
	date?: FitbitDate | null;
	/** Optional. Time of day. Defaults to the start of the day, at midnight if omitted. */
	time?: FitbitTimeOfDay | null;
};

/** Core body temperature measurement, distinct from peripheral body temperature, reflects the temperature of the body's internal organs. */
export type FitbitCoreBodyTemperature = {
	/** Optional. The unique identifier of the core body temperature measurement. */
	id?: string | null;
	/** Optional. The location of the core body temperature measurement. Values: `MEASUREMENT_LOCATION_UNSPECIFIED`: Measurement location is unspecified.; `OTHER`: Other measurement location.; `ARMPIT`: Armpit measurement location.; `BODY`: Body measurement location.; `EAR`: Ear measurement location.;… */
	measurementLocation?: string | null;
	/** Required. The core body temperature in Celsius. Must be in the range `[0, 100]`. */
	temperatureCelsius?: number | null;
	/** Required. The time at which core body temperature was measured. */
	sampleTime?: FitbitObservationSampleTime | null;
};

/** Represents the result of the rollup of the core body temperature data type. */
export type FitbitCoreBodyTemperatureRollupValue = {
	/** Maximum core body temperature in Celsius. */
	temperatureCelsiusMax?: number | null;
	/** Minimum core body temperature in Celsius. */
	temperatureCelsiusMin?: number | null;
	/** Average core body temperature in Celsius. */
	temperatureCelsiusAvg?: number | null;
};

/** Represents the daily heart rate variability data type. At least one of the following fields must be set: - `average_heart_rate_variability_milliseconds` - `non_rem_heart_rate_beats_per_minute` - `entropy` - `deep_sleep_root_mean_square_of_successive_differences_milliseconds` */
export type FitbitDailyHeartRateVariability = {
	/** Optional. The Shanon entropy of heartbeat intervals. Entropy quantifies randomness or disorder in a system. High entropy indicates high HRV. Entropy is measured from the histogram of time interval between successive heart beats values measured during sleep. */
	entropy?: number | null;
	/** Optional. Non-REM heart rate */
	nonRemHeartRateBeatsPerMinute?: string | null;
	/** Required. Date (in the user's timezone) of heart rate variability measurement. */
	date?: FitbitDate | null;
	/** Optional. A user's average heart rate variability calculated using the root mean square of successive differences (RMSSD) in times between heartbeats. */
	averageHeartRateVariabilityMilliseconds?: number | null;
	/** Optional. The root mean square of successive differences (RMSSD) value during deep sleep. */
	deepSleepRootMeanSquareOfSuccessiveDifferencesMilliseconds?: number | null;
};

/** User's heart rate zone thresholds based on the Karvonen algorithm for a specific day. */
export type FitbitDailyHeartRateZones = {
	/** Required. The heart rate zones. */
	heartRateZones?: Array<FitbitHeartRateZone> | null;
	/** Required. Date (in user's timezone) of the heart rate zones record. */
	date?: FitbitDate | null;
};

/** A daily oxygen saturation (SpO2) record. Represents the user's daily oxygen saturation summary, typically calculated during sleep. */
export type FitbitDailyOxygenSaturation = {
	/** Optional. Standard deviation of the daily oxygen saturation averages from the past 7-30 days. */
	standardDeviationPercentage?: number | null;
	/** Required. Date (in user's timezone) of the daily oxygen saturation record. */
	date?: FitbitDate | null;
	/** Required. The lower bound of the confidence interval of oxygen saturation samples during sleep. Must be in the range `[0, 100]`. */
	lowerBoundPercentage?: number | null;
	/** Required. The upper bound of the confidence interval of oxygen saturation samples during sleep. Must be in the range `[0, 100]`. */
	upperBoundPercentage?: number | null;
	/** Required. The average value of the oxygen saturation samples during the sleep. Must be in the range `[0, 100]`. */
	averagePercentage?: number | null;
};

/** A daily average respiratory rate (breaths per minute) for a day of the year. One data point per day calculated for the main sleep. */
export type FitbitDailyRespiratoryRate = {
	/** Required. The average number of breaths taken per minute. */
	breathsPerMinute?: number | null;
	/** Required. The date on which the respiratory rate was measured. */
	date?: FitbitDate | null;
};

/** Measures the daily resting heart rate for a user, calculated using the all day heart rate measurements. */
export type FitbitDailyRestingHeartRate = {
	/** Optional. Metadata for the daily resting heart rate. */
	dailyRestingHeartRateMetadata?: FitbitDailyRestingHeartRateMetadata | null;
	/** Required. The resting heart rate value in beats per minute. */
	beatsPerMinute?: string | null;
	/** Required. Date (in the user's timezone) of the resting heart rate measurement. */
	date?: FitbitDate | null;
};

/** Metadata for the daily resting heart rate. */
export type FitbitDailyRestingHeartRateMetadata = {
	/** Required. The method used to calculate the resting heart rate. Values: `CALCULATION_METHOD_UNSPECIFIED`: The calculation method is unspecified.; `WITH_SLEEP`: The resting heart rate is calculated using the sleep data.; `ONLY_WITH_AWAKE_DATA`: The resting heart rate is calculated using only awake… */
	calculationMethod?: string | null;
};

/** Response containing the list of rolled up data points. */
export type FitbitDailyRollUpDataPointsResponse = {
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	/** Values for each aggregation time window. */
	rollupDataPoints?: Array<FitbitDailyRollupDataPoint> | null;
};

/** Value of a daily rollup for a single civil time interval (aggregation window) of reconciled data points from all data sources, excluding those data points that are identified as recorded by wearables in intervals when they were not actually worn. */
export type FitbitDailyRollupDataPoint = {
	/** Returned by default when rolling up data points from the `daily-resting-heart-rate` data type, or when requested explicitly using the `resting-heart-rate-personal-range` rollup type identifier. */
	restingHeartRatePersonalRange?: FitbitRestingHeartRatePersonalRangeRollupValue | null;
	/** Returned by default when rolling up data points from the `weight` data type, or when requested explicitly using the `weight` rollup type identifier. */
	weight?: FitbitWeightRollupValue | null;
	/** Start time of the window this value aggregates over */
	civilStartTime?: FitbitCivilDateTime | null;
	/** Returned by default when rolling up data points from the `altitude` data type, or when requested explicitly using the `altitude` rollup type identifier. */
	altitude?: FitbitAltitudeRollupValue | null;
	/** Returned by default when rolling up data points from the `time-in-heart-rate-zone` data type, or when requested explicitly using the `time-in-heart-rate-zone` rollup type identifier. */
	timeInHeartRateZone?: FitbitTimeInHeartRateZoneRollupValue | null;
	/** Returned by default when rolling up data points from the `swim-lengths-data` data type, or when requested explicitly using the `swim-lengths-data` rollup type identifier. */
	swimLengthsData?: FitbitSwimLengthsDataRollupValue | null;
	/** Returned by default when rolling up data points from the `body-fat` data type, or when requested explicitly using the `body-fat` rollup type identifier. */
	bodyFat?: FitbitBodyFatRollupValue | null;
	/** Returned by default when rolling up data points from the `activity-level` data type, or when requested explicitly using the `activity-level` rollup type identifier. */
	activityLevel?: FitbitActivityLevelRollupValue | null;
	/** Returned by default when rolling up data points from the `floors` data type, or when requested explicitly using the `floors` rollup type identifier. */
	floors?: FitbitFloorsRollupValue | null;
	/** Returned by default when rolling up data points from the `daily-heart-rate-variability` data type, or when requested explicitly using the `heart-rate-variability-personal-range` rollup type identifier. */
	heartRateVariabilityPersonalRange?: FitbitHeartRateVariabilityPersonalRangeRollupValue | null;
	/** Returned by default when rolling up data points from the `total-calories` data type, or when requested explicitly using the `total-calories` rollup type identifier. */
	totalCalories?: FitbitTotalCaloriesRollupValue | null;
	/** Returned by default when rolling up data points from the `calories-in-heart-rate-zone` data type, or when requested explicitly using the `calories-in-heart-rate-zone` rollup type identifier. */
	caloriesInHeartRateZone?: FitbitCaloriesInHeartRateZoneRollupValue | null;
	/** Returned by default when rolling up data points from the `active-zone-minutes` data type, or when requested explicitly using the `active-zone-minutes` rollup type identifier. */
	activeZoneMinutes?: FitbitActiveZoneMinutesRollupValue | null;
	/** Returned by default when rolling up data points from the `active-energy-burned` data type. */
	activeEnergyBurned?: FitbitActiveEnergyBurnedRollupValue | null;
	/** Returned by default when rolling up data points from the `active-minutes` data type, or when requested explicitly using the `active-minutes` rollup type identifier. */
	activeMinutes?: FitbitActiveMinutesRollupValue | null;
	/** Returned by default when rolling up data points from the `heart-rate` data type, or when requested explicitly using the `heart-rate` rollup type identifier. */
	heartRate?: FitbitHeartRateRollupValue | null;
	/** Returned by default when rolling up data points from the `distance` data type, or when requested explicitly using the `distance` rollup type identifier. */
	distance?: FitbitDistanceRollupValue | null;
	/** Returned by default when rolling up data points from the `blood-glucose` data type. */
	bloodGlucose?: FitbitBloodGlucoseRollupValue | null;
	/** Returned by default when rolling up data points from the `core-body-temperature` data type, or when requested explicitly using the `core-body-temperature` rollup type identifier. */
	coreBodyTemperature?: FitbitCoreBodyTemperatureRollupValue | null;
	/** Returned by default when rolling up data points from the `nutrition-log` data type, or when requested explicitly using the `nutrition-log` rollup type identifier. */
	nutritionLog?: FitbitNutritionLogRollupValue | null;
	/** End time of the window this value aggregates over */
	civilEndTime?: FitbitCivilDateTime | null;
	/** Returned by default when rolling up data points from the `steps` data type, or when requested explicitly using the `steps` rollup type identifier. */
	steps?: FitbitStepsRollupValue | null;
	/** Returned by default when rolling up data points from the `sedentary-period` data type, or when requested explicitly using the `sedentary-period` rollup type identifier. */
	sedentaryPeriod?: FitbitSedentaryPeriodRollupValue | null;
	/** Returned by default when rolling up data points from the `hydration-log` data type, or when requested explicitly using the `hydration-log` rollup type identifier. */
	hydrationLog?: FitbitHydrationLogRollupValue | null;
	/** Returned by default when rolling up data points from the `run-vo2-max` data type, or when requested explicitly using the `run-vo2-max` rollup type identifier. */
	runVo2Max?: FitbitRunVO2MaxRollupValue | null;
};

/** Provides derived sleep temperature values, calculated from skin or internal device temperature readings during sleep. */
export type FitbitDailySleepTemperatureDerivations = {
	/** Required. Date for which the sleep temperature derivations are calculated. */
	date?: FitbitDate | null;
	/** Optional. The user's baseline skin temperature. It is the median of the user's nightly skin temperature over the past 30 days. */
	baselineTemperatureCelsius?: number | null;
	/** Optional. The standard deviation of the user’s relative nightly skin temperature (temperature - baseline) over the past 30 days. */
	relativeNightlyStddev30dCelsius?: number | null;
	/** Required. The user's nightly skin temperature. It is the mean of skin temperature samples taken from the user’s sleep. */
	nightlyTemperatureCelsius?: number | null;
};

/** Contains a daily summary of the user's VO2 max (cardio fitness score), which is the maximum rate of oxygen the body can use during exercise. */
export type FitbitDailyVO2Max = {
	/** Optional. The covariance of the VO2 max value. */
	vo2MaxCovariance?: number | null;
	/** Required. The date for which the Daily VO2 max was measured. */
	date?: FitbitDate | null;
	/** Optional. An estimated field is added to indicate when the confidence has decreased sufficiently to consider the value an estimation. */
	estimated?: boolean | null;
	/** Required. Daily VO2 max value measured as in ml consumed oxygen / kg of body weight / min. Must be in the range `[0, 100]`. */
	vo2Max?: number | null;
	/** Optional. Represents the user's cardio fitness level based on their VO2 max. Values: `CARDIO_FITNESS_LEVEL_UNSPECIFIED`: Unspecified cardio fitness level.; `POOR`: Poor cardio fitness level.; `FAIR`: Fair cardio fitness level.; `AVERAGE`: Average cardio fitness level.; `GOOD`: Good cardio… */
	cardioFitnessLevel?: string | null;
};

/** A computed or recorded metric. */
export type FitbitDataPoint = {
	/** Optional. Data for points in the `steps` interval data type collection. */
	steps?: FitbitSteps | null;
	/** Optional. Data for points in the `daily-sleep-temperature-derivations` daily data type collection. */
	dailySleepTemperatureDerivations?: FitbitDailySleepTemperatureDerivations | null;
	/** Optional. Data for points in the `active-minutes` interval data type collection. */
	activeMinutes?: FitbitActiveMinutes | null;
	/** Optional. Data for points in the `menstrual-period` interval data type collection. */
	menstrualPeriod?: FitbitMenstrualPeriod | null;
	/** Optional. Data for points in the `distance` interval data type collection. */
	distance?: FitbitDistance | null;
	/** Optional. The food details. */
	food?: FitbitFood | null;
	/** Optional. Data for points in the `core-body-temperature` sample data type collection. */
	coreBodyTemperature?: FitbitCoreBodyTemperature | null;
	/** Optional. Data for points in the `daily-resting-heart-rate` daily data type collection. */
	dailyRestingHeartRate?: FitbitDailyRestingHeartRate | null;
	/** Optional. Data for points in the `floors` interval data type collection. */
	floors?: FitbitFloors | null;
	/** Optional. Data for points in the `daily-oxygen-saturation` daily data type collection. */
	dailyOxygenSaturation?: FitbitDailyOxygenSaturation | null;
	/** Optional. Data for points in the `heart-rate` sample data type collection. */
	heartRate?: FitbitHeartRate | null;
	/** Optional. Data for points in the `active-zone-minutes` interval data type collection, measured in minutes. */
	activeZoneMinutes?: FitbitActiveZoneMinutes | null;
	/** Optional. Data for points in the `body-fat` sample data type collection. */
	bodyFat?: FitbitBodyFat | null;
	/** Optional. Data for points in the `exercise` session data type collection. */
	exercise?: FitbitExercise | null;
	/** Optional. Data for points in the `oxygen-saturation` sample data type collection. */
	oxygenSaturation?: FitbitOxygenSaturation | null;
	/** Optional. Data for points in the `hydration-log` session data type collection. */
	hydrationLog?: FitbitHydrationLog | null;
	/** Optional. Data for points in the `daily-heart-rate-variability` daily data type collection. */
	dailyHeartRateVariability?: FitbitDailyHeartRateVariability | null;
	/** Optional. Data for points in the `swim-lengths-data` interval data type collection. */
	swimLengthsData?: FitbitSwimLengthsData | null;
	/** Optional. Data for points in the `moods` sample data type collection. */
	moods?: FitbitMoods | null;
	/** Optional. Data for points in the `weight` sample data type collection. */
	weight?: FitbitWeight | null;
	/** Optional. Data for points in the `nutrition-log` session data type collection. */
	nutritionLog?: FitbitNutritionLog | null;
	/** Optional. Data for points in the `ovulation-test` sample data type collection. */
	ovulationTest?: FitbitOvulationTest | null;
	/** Optional. Data for points in the `heart-rate-variability` sample data type collection. */
	heartRateVariability?: FitbitHeartRateVariability | null;
	/** Identifier. Data point name, only supported for the subset of identifiable data types. For the majority of the data types, individual data points do not need to be identified and this field would be empty. Format: `users/{user}/dataTypes/{data_type}/dataPoints/{data_point}` ## Examples: ##… */
	name?: string | null;
	/** Optional. Data for points in the `active-energy-burned` interval data type collection. */
	activeEnergyBurned?: FitbitActiveEnergyBurned | null;
	/** Optional. Data for points in the `daily-respiratory-rate` daily data type collection. */
	dailyRespiratoryRate?: FitbitDailyRespiratoryRate | null;
	/** Optional. Data for points in the `blood-glucose` sample data type collection. */
	bloodGlucose?: FitbitBloodGlucose | null;
	/** Optional. Data for points in the `daily-heart-rate-zones` daily data type collection. */
	dailyHeartRateZones?: FitbitDailyHeartRateZones | null;
	/** Optional. Data for points in the `run-vo2-max` sample data type collection. */
	runVo2Max?: FitbitRunVO2Max | null;
	/** Optional. Data for points in the `sleep` session data type collection. */
	sleep?: FitbitSleep | null;
	/** Optional. Data for points in the `vo2-max` sample data type collection. */
	vo2Max?: FitbitVO2Max | null;
	/** Optional. Data for points in the `height` sample data type collection. */
	height?: FitbitHeight | null;
	/** Optional. The food measurement unit details. */
	foodMeasurementUnit?: FitbitFoodMeasurementUnit | null;
	/** Optional. Data for points in the `daily-vo2-max` daily data type collection. */
	dailyVo2Max?: FitbitDailyVO2Max | null;
	/** Optional. Data for points in the `electrocardiogram` session data type collection. */
	electrocardiogram?: FitbitElectrocardiogram | null;
	/** Optional. Data for points in the `irregular-rhythm-notification` session data type collection. */
	irregularRhythmNotification?: FitbitIrregularRhythmNotification | null;
	/** Optional. Data for points in the `respiratory-rate-sleep-summary` sample data type collection. */
	respiratoryRateSleepSummary?: FitbitRespiratoryRateSleepSummary | null;
	/** Optional. Data for points in the `time-in-heart-rate-zone` interval data type collection. */
	timeInHeartRateZone?: FitbitTimeInHeartRateZone | null;
	/** Optional. Data for points in the `sedentary-period` interval data type collection. */
	sedentaryPeriod?: FitbitSedentaryPeriod | null;
	/** Optional. Data for points in the `basal-energy-burned` interval data type collection. */
	basalEnergyBurned?: FitbitBasalEnergyBurned | null;
	/** Optional. Data for points in the `activity-level` daily data type collection. */
	activityLevel?: FitbitActivityLevel | null;
	/** Optional. Data for points in the `altitude` interval data type collection. */
	altitude?: FitbitAltitude | null;
	/** Optional. Data for points in the `symptoms` sample data type collection. */
	symptoms?: FitbitSymptoms | null;
	/** Optional. Data source information for the metric */
	dataSource?: FitbitDataSource | null;
};

/** Data Source definition to track the origin of data. Each health data point, regardless of the complexity or data model (whether a simple step count or a detailed sleep session) must retain information about its source of origin (e.g. the device or app that collected it). */
export type FitbitDataSource = {
	/** Output only. Captures metadata for the application that provided this data. */
	application?: FitbitApplication | null;
	/** Optional. Captures metadata for raw data points originating from devices. We expect this data source to be used for data points written on device sync. */
	device?: FitbitDevice | null;
	/** Optional. Captures how the data was recorded. Values: `RECORDING_METHOD_UNSPECIFIED`: The recording method is unspecified.; `MANUAL`: The data was manually entered by the user.; `PASSIVELY_MEASURED`: The data was passively measured by a device.; `DERIVED`: The data was derived from other data,… */
	recordingMethod?: string | null;
	/** Output only. Captures the platform that uploaded the data. Values: `PLATFORM_UNSPECIFIED`: The platform is unspecified.; `FITBIT`: The data was uploaded from Fitbit.; `HEALTH_CONNECT`: The data was uploaded from Health Connect.; `HEALTH_KIT`: The data was uploaded from Health Kit.; `FIT`: The… */
	platform?: string | null;
};

/** Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. *… */
export type FitbitDate = {
	/** Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant. */
	day?: number | null;
	/** Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day. */
	month?: number | null;
	/** Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year. */
	year?: number | null;
};

/** Captures metadata about the device that recorded the measurement. */
export type FitbitDevice = {
	/** Optional. An optional name for the device. */
	displayName?: string | null;
	/** Optional. Captures the form factor of the device. Values: `FORM_FACTOR_UNSPECIFIED`: The form factor is unspecified.; `FITNESS_BAND`: The device is a fitness band.; `WATCH`: The device is a watch.; `PHONE`: The device is a phone.; `RING`: The device is a ring.; `CHEST_STRAP`: The device is a… */
	formFactor?: string | null;
	/** Optional. An optional manufacturer of the device. */
	manufacturer?: string | null;
};

/** Distance traveled over an interval of time. */
export type FitbitDistance = {
	/** Required. Distance in millimeters over the observed interval. Must be in the range `[0, 1000000000]`. */
	millimeters?: string | null;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeInterval | null;
};

/** Result of the rollup of the user's distance. */
export type FitbitDistanceRollupValue = {
	/** Sum of the distance in millimeters. */
	millimetersSum?: string | null;
};

/** Represents an Electrocardiogram (ECG) measurement session. This data type is based on SaMD feature and any changes to it may require additional review. */
export type FitbitElectrocardiogram = {
	/** Optional. The number of leads used for ECG reading. */
	leadNumber?: number | null;
	/** Optional. An array of voltage values representing lead I ECG values. Each sample represents voltage difference in ECG graph. The first value in array corresponds to the start of the reading. */
	waveformSamples?: Array<number> | null;
	/** Optional. Average heart rate recorded during ECG reading in beats per minute. */
	beatsPerMinuteAvg?: string | null;
	/** Required. Observed interval. NOTE: Historical ECG data lacks timezone offsets, so `start_utc_offset` and `end_utc_offset` will be missing or default to zero. As a result, the civil time fields within this interval will default to UTC. It is recommended to use physical time fields instead for… */
	interval?: FitbitSessionTimeInterval | null;
	/** Optional. The factor by which to divide waveform samples to get voltage in millivolts: millivolts = waveform_sample / millivolts_scaling_factor. */
	millivoltsScalingFactor?: number | null;
	/** Optional. The result classification of the ECG reading. Values: `RESULT_CLASSIFICATION_UNSPECIFIED`: Unspecified result classification.; `NORMAL_SINUS_RHYTHM`: Heart rhythm appears normal. Corresponds to result "Normal Sinus Rhythm".; `ATRIAL_FIBRILLATION`: Signs of Atrial Fibrillation detected.… */
	resultClassification?: string | null;
	/** Optional. The sampling frequency of waveform samples in hertz. */
	samplingFrequencyHertz?: number | null;
	/** Output only. The meta information for the compatible device used to conduct the measurement. ECG measurements typically populate `firmware_version`, `feature_version`, and `device_model`. */
	medicalDeviceInfo?: FitbitMedicalDeviceInfo | null;
};

/** Represents the energy quantity. */
export type FitbitEnergyQuantity = {
	/** Required. The energy value in kilocalories. Must be in the range `[0, 100000]`. */
	kcal?: number | null;
	/** Optional. Value representing the user provided unit. Values: `ENERGY_UNIT_UNSPECIFIED`: Unspecified energy unit.; `JOULE`: Value representing joule.; `KILOJOULE`: Value representing kilojoule.; `KILOCALORIE`: Value representing kilocalorie.; `SMALL_CALORIE`: Value representing small calorie.;… */
	userProvidedUnit?: string | null;
};

/** Rollup for the energy quantity. */
export type FitbitEnergyQuantityRollup = {
	/** Required. The sum of the energy in kilocalories. */
	kcalSum?: number | null;
	/** Optional. The user provided unit on the last element. Values: `ENERGY_UNIT_UNSPECIFIED`: Unspecified energy unit.; `JOULE`: Value representing joule.; `KILOJOULE`: Value representing kilojoule.; `KILOCALORIE`: Value representing kilocalorie.; `SMALL_CALORIE`: Value representing small calorie.;… */
	userProvidedUnitLast?: string | null;
};

/** An exercise that stores information about a physical activity. */
export type FitbitExercise = {
	/** Optional. Exercise events that happen during an exercise, such as pause & restarts. */
	exerciseEvents?: Array<FitbitExerciseEvent> | null;
	/** Required. The type of activity performed during an exercise. */
	exerciseType?: string | null;
	/** Required. Summary metrics for this exercise ( ) */
	metricsSummary?: FitbitMetricsSummary | null;
	/** Required. The localized, human-readable name of the exercise. For all exercise types other than `OTHER`, the system ignores client input and overrides this field with a generated name based on `exercise_type` (e.g., "Walking" for `WALKING`). If `exercise_type` is `OTHER`, this field can contain… */
	displayName?: string | null;
	/** Output only. Represents the timestamp of the creation of the exercise. */
	createTime?: string | null;
	/** Required. Observed exercise interval */
	interval?: FitbitSessionTimeInterval | null;
	/** Optional. Duration excluding pauses. */
	activeDuration?: string | null;
	/** Optional. Additional exercise metadata. */
	exerciseMetadata?: FitbitExerciseMetadata | null;
	/** Output only. This is the timestamp of the last update to the exercise. */
	updateTime?: string | null;
	/** Optional. Laps or splits recorded within an exercise. Laps could be split based on distance or other criteria (duration, etc.) Laps should not be overlapping with each other. */
	splitSummaries?: Array<FitbitSplitSummary> | null;
	/** Optional. Standard free-form notes captured at manual logging. */
	notes?: string | null;
	/** Optional. The default split is 1 km or 1 mile. - if the movement distance is less than the default, then there are no splits - if the movement distance is greater than or equal to the default, then we have splits */
	splits?: Array<FitbitSplitSummary> | null;
};

/** Represents instantaneous events that happen during an exercise, such as start, stop, pause, split. */
export type FitbitExerciseEvent = {
	/** Required. The type of the event, such as start, stop, pause, resume. Values: `EXERCISE_EVENT_TYPE_UNSPECIFIED`: Exercise event type is unspecified.; `START`: Exercise start event.; `STOP`: Exercise stop event.; `PAUSE`: Exercise pause event.; `RESUME`: Exercise resume event.; `AUTO_PAUSE`:… */
	exerciseEventType?: string | null;
	/** Required. Exercise event time offset from UTC */
	eventUtcOffset?: string | null;
	/** Required. Exercise event time */
	eventTime?: string | null;
};

/** Additional exercise metadata. */
export type FitbitExerciseMetadata = {
	/** Optional. Pool length in millimeters. Only present in the swimming exercises. */
	poolLengthMillimeters?: string | null;
	/** Optional. Whether the exercise had GPS tracking. */
	hasGps?: boolean | null;
};

/** Represents a Response for exporting exercise data in TCX format. */
export type FitbitExportExerciseTcxResponse = {
	/** Contains the exported TCX data. This field is intended for gRPC clients, as media download integration is not supported for gRPC. HTTP clients should instead use the `alt=media` query parameter to download the raw binary TCX file. */
	tcxData?: string | null;
};

/** Gained elevation measured in floors over the time interval */
export type FitbitFloors = {
	/** Required. Observed interval */
	interval?: FitbitObservationTimeInterval | null;
	/** Required. Number of floors in the recorded interval. Must be in the range `[0, 1000000]`. */
	count?: string | null;
};

/** Represents the result of the rollup of the user's floors. */
export type FitbitFloorsRollupValue = {
	/** Sum of the floors count. */
	countSum?: string | null;
};

/** Represents a food item. */
export type FitbitFood = {
	/** Required. The display name of the food. */
	displayName?: string | null;
	/** Optional. Value representing the energy from fat of the food for the default serving. */
	energyFromFat?: FitbitEnergyQuantity | null;
	/** Optional. Value representing the average energy of the food for the default serving. */
	energyAvg?: FitbitEnergyQuantity | null;
	/** Optional. Value representing the nutrients of the food for the default serving. */
	nutrients?: Array<FitbitNutrientQuantity> | null;
	/** Required. The access level of the food. Values: `FOOD_ACCESS_LEVEL_UNSPECIFIED`: Unspecified food access level.; `FOOD_ACCESS_LEVEL_PUBLIC`: Public food access level.; `FOOD_ACCESS_LEVEL_PRIVATE`: Private food access level.. */
	accessLevel?: string | null;
	/** Optional. Value representing the total carbohydrate of the food for the default serving. */
	totalCarbohydrate?: FitbitWeightQuantity | null;
	/** Optional. The serving of the food. */
	servings?: Array<FitbitFoodServing> | null;
	/** Optional. The language code where the food is available in format xx-XX. Supported values are defined in Settings.food_language_code. */
	languageCode?: string | null;
	/** Optional. Value representing the minimum energy of the food for the default serving. */
	energyMin?: FitbitEnergyQuantity | null;
	/** Optional. Value representing the total fat of the food for the default serving. */
	totalFat?: FitbitWeightQuantity | null;
	/** Optional. Value representing the maximum energy of the food for the default serving. */
	energyMax?: FitbitEnergyQuantity | null;
	/** Optional. The description of the food. */
	description?: string | null;
	/** Optional. The meal type associated with this food. Values: `MEAL_TYPE_UNSPECIFIED`: Unspecified meal type.; `BEFORE_BREAKFAST`: Value representing a meal before breakfast.; `BREAKFAST`: Value representing a breakfast.; `BEFORE_LUNCH`: Value representing a morning snack.; `LUNCH`: Value… */
	mealType?: string | null;
	/** Optional. The brand of the food. */
	brand?: string | null;
	/** Required. Value representing the default serving of the food. */
	defaultServing?: FitbitFoodServing | null;
};

/** Represents a food measurement unit. */
export type FitbitFoodMeasurementUnit = {
	/** Optional. The plural display name of the food measurement unit (e.g., "grams", "pieces"). */
	pluralDisplayName?: string | null;
	/** Required. The display name of the food measurement unit (e.g., "gram", "piece"). */
	displayName?: string | null;
};

/** Represents different properties and information about the serving of a specific food. */
export type FitbitFoodServing = {
	/** Required. Food measurement unit */
	foodMeasurementUnit?: string | null;
	/** Optional. Amount of food consumed, fractional values are supported. */
	amount?: number | null;
	/** Optional. Value representing the multiplier used to compute the energy when using this serving instead of the default serving. */
	multiplier?: number | null;
	/** Output only. Legacy measurement unit for serving size in singular form (e.g. "piece", "gram"). */
	foodMeasurementUnitDisplayName?: string | null;
	/** Output only. Legacy measurement unit for serving size in plural form (e.g. "pieces", "grams"). */
	foodMeasurementUnitDisplayNamePlural?: string | null;
};

/** A single heart beat measurement. */
export type FitbitHeartBeat = {
	/** Required. The time of the heart beat measurement. */
	physicalTime?: string | null;
	/** Required. The UTC offset of the user's timezone when the heart beat measurement occurred. */
	utcOffset?: string | null;
	/** Required. The beats-per-minute value extrapolated from the time before the following heart beat. This is calculated as 60000 / rr, where rr is the gap between heart beats in milliseconds (IBI - Interbeat Interval). */
	beatsPerMinute?: number | null;
	/** Output only. The civil time in the timezone the subject is in at the time of the observation. */
	civilTime?: FitbitCivilDateTime | null;
};

/** A heart rate measurement. */
export type FitbitHeartRate = {
	/** Optional. Metadata about the heart rate sample. */
	metadata?: FitbitHeartRateMetadata | null;
	/** Required. The heart rate value in beats per minute. Must be in the range `[1, 300]`. */
	beatsPerMinute?: string | null;
	/** Required. Observation time */
	sampleTime?: FitbitObservationSampleTime | null;
};

/** Heart rate metadata. */
export type FitbitHeartRateMetadata = {
	/** Optional. Indicates the user’s level of activity when the heart rate sample was measured Values: `MOTION_CONTEXT_UNSPECIFIED`: The default value when no data is available.; `ACTIVE`: The user is active.; `SEDENTARY`: The user is inactive.. */
	motionContext?: string | null;
	/** Optional. Indicates the location of the sensor that measured the heart rate. Values: `SENSOR_LOCATION_UNSPECIFIED`: The default value when no data is available.; `CHEST`: Chest sensor.; `WRIST`: Wrist sensor.; `FINGER`: Finger sensor.; `HAND`: Hand sensor.; `EAR_LOBE`: Ear lobe sensor.; `FOOT`:… */
	sensorLocation?: string | null;
};

/** Represents the result of the rollup of the heart rate data type. */
export type FitbitHeartRateRollupValue = {
	/** The average heart rate value in the interval. */
	beatsPerMinuteAvg?: number | null;
	/** The maximum heart rate value in the interval. */
	beatsPerMinuteMax?: number | null;
	/** The minimum heart rate value in the interval. */
	beatsPerMinuteMin?: number | null;
};

/** Captures user's heart rate variability (HRV) as measured by the root mean square of successive differences (RMSSD) between normal heartbeats or by standard deviation of the inter-beat intervals (SDNN). */
export type FitbitHeartRateVariability = {
	/** Optional. Additional information about the heart rate variability measurement. */
	metadata?: FitbitHeartRateVariabilityMetadata | null;
	/** Required. The time of the heart rate variability measurement. */
	sampleTime?: FitbitObservationSampleTime | null;
	/** Optional. The standard deviation of the heart rate variability measurement. */
	standardDeviationMilliseconds?: number | null;
	/** Optional. The root mean square of successive differences between normal heartbeats. This is a measure of heart rate variability used by Google Health. Must be in the range `[1, 200]`. */
	rootMeanSquareOfSuccessiveDifferencesMilliseconds?: number | null;
};

/** Metadata for HeartRateVariability. */
export type FitbitHeartRateVariabilityMetadata = {
	/** Optional. The power in interbeat interval fluctuations within the high frequency band (0.15 Hz - 0.4 Hz). */
	highFrequencyPower?: number | null;
	/** Optional. The power in interbeat interval fluctuations within the low frequency band (0.04 Hz - 0.15 Hz). */
	lowFrequencyPower?: number | null;
};

/** Represents the result of the rollup of the user's daily heart rate variability personal range. */
export type FitbitHeartRateVariabilityPersonalRangeRollupValue = {
	/** The upper bound of the user's average heart rate variability personal range. */
	averageHeartRateVariabilityMillisecondsMax?: number | null;
	/** The lower bound of the user's average heart rate variability personal range. */
	averageHeartRateVariabilityMillisecondsMin?: number | null;
};

/** The heart rate zone. */
export type FitbitHeartRateZone = {
	/** Required. The heart rate zone type. Values: `HEART_RATE_ZONE_TYPE_UNSPECIFIED`: Unspecified heart rate zone.; `LIGHT`: The light heart rate zone.; `MODERATE`: The moderate heart rate zone.; `VIGOROUS`: The vigorous heart rate zone.; `PEAK`: The peak heart rate zone.. */
	heartRateZoneType?: string | null;
	/** Required. Minimum heart rate for this zone in beats per minute. */
	minBeatsPerMinute?: string | null;
	/** Required. Maximum heart rate for this zone in beats per minute. */
	maxBeatsPerMinute?: string | null;
};

/** Body height measurement. */
export type FitbitHeight = {
	/** Required. The time at which the height was recorded. */
	sampleTime?: FitbitObservationSampleTime | null;
	/** Required. Height of the user in millimeters. Must be in the range `[0, 3000]`. */
	heightMillimeters?: string | null;
};

/** Holds information about a user logged hydration. */
export type FitbitHydrationLog = {
	/** Required. Observed interval. */
	interval?: FitbitSessionTimeInterval | null;
	/** Required. Amount of liquid (ex. water) consumed. */
	amountConsumed?: FitbitVolumeQuantity | null;
};

/** Represents the result of the rollup of the hydration log data type. */
export type FitbitHydrationLogRollupValue = {
	/** Rollup for amount consumed. */
	amountConsumed?: FitbitVolumeQuantityRollup | null;
};

/** Represents details about the Google user's identity. */
export type FitbitIdentity = {
	/** Identifier. The resource name of this Identity resource. Format: `users/me/identity` */
	name?: string | null;
	/** Output only. The legacy Fitbit User identifier. This is the Fitbit ID used in the legacy Fitbit APIs (v1-v3). It can be referenced by clients migrating from the legacy Fitbit APIs to map their existing identifiers to the new Google user ID. It must not be used for any other purpose. It is not of… */
	legacyUserId?: string | null;
	/** Output only. The Google User Identifier in the Google Health APIs. It matches the `{user}` resource ID segment in the resource name paths, e.g. `users/{user}/dataTypes/steps`. Valid values are strings of 1-63 characters, and valid characters are lowercase and uppercase letters, numbers, and hyphens. */
	healthUserId?: string | null;
};

/** Irregular Rhythm Notifications (IRN) Profile details. The Irregular Rhythm Notifications (IRN) feature checks for signs of atrial fibrillation (AFib). The IrnProfile details include information about the user's onboarding status, enrollment status, and the last update time of analyzable data for… */
export type FitbitIrnProfile = {
	/** Output only. The timestamp of the last piece of analyzable data synced by the user. */
	updateTime?: string | null;
	/** Required. Whether or not the user has onboarded onto the IRN feature. */
	onboardingStatus?: boolean | null;
	/** Required. Whether or not the user is currently enrolled in having their data processed for IRN alerts. */
	enrollmentStatus?: boolean | null;
	/** Identifier. The resource name of this IrnProfile resource. Format: `users/{user}/irnProfile` Example: `users/1234567890/irnProfile` or `users/me/irnProfile` The {user} ID is a system-generated Google Health API user ID, a string of 1-63 characters consisting of lowercase and uppercase letters,… */
	name?: string | null;
};

/** Represents an Irregular Rhythm Notification alert, indicating a potential sign of atrial fibrillation (AFib). This data type is based on SaMD feature and any changes to it may require additional review. */
export type FitbitIrregularRhythmNotification = {
	/** Required. Observed interval. */
	interval?: FitbitSessionTimeInterval | null;
	/** Optional. The overlapping analysis windows that were used to evaluate rhythm for potential AFib, containing specific information about the user's heart rhythm. */
	alertWindows?: Array<FitbitAlertWindow> | null;
	/** Output only. The meta information for the compatible device used to conduct the measurement. Irregular Rhythm Notification measurements typically populate `algorithm_version`, `service_version`, and `device_model`. */
	medicalDeviceInfo?: FitbitMedicalDeviceInfo | null;
};

/** Response containing raw data points matching the query */
export type FitbitListDataPointsResponse = {
	/** Next page token, empty if the response is complete */
	nextPageToken?: string | null;
	/** Data points matching the query */
	dataPoints?: Array<FitbitDataPoint> | null;
};

/** Response message for ListPairedDevices. */
export type FitbitListPairedDevicesResponse = {
	/** The paired devices of the user. */
	pairedDevices?: Array<FitbitPairedDevice> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
};

/** Software as Medical Device (SaMD) metadata. Used to construct the Unique Device Identifier (UDI). */
export type FitbitMedicalDeviceInfo = {
	/** Output only. The model name or device type of the compatible device used to collect the data. */
	deviceModel?: string | null;
	/** Output only. The algorithm version used by the feature. */
	algorithmVersion?: string | null;
	/** Output only. The firmware version running on the compatible device used to collect the data. */
	firmwareVersion?: string | null;
	/** Output only. The service version used by the feature. */
	serviceVersion?: string | null;
	/** Output only. The version of the feature/app running on the device. */
	featureVersion?: string | null;
};

/** Menstrual period record. */
export type FitbitMenstrualPeriod = {
	/** Optional. Standard free-form notes captured at manual logging. */
	notes?: string | null;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeInterval | null;
};

/** Summary metrics for an exercise. */
export type FitbitMetricsSummary = {
	/** Optional. Total elevation gain during the exercise. */
	elevationGainMillimeters?: number | null;
	/** Optional. Mobility workouts specific metrics. Only present in the advanced running exercises. */
	mobilityMetrics?: FitbitMobilityMetrics | null;
	/** Optional. Total active zone minutes for the exercise. */
	activeZoneMinutes?: string | null;
	/** Optional. Total steps taken during the exercise. */
	steps?: string | null;
	/** Optional. Average heart rate during the exercise. */
	averageHeartRateBeatsPerMinute?: string | null;
	/** Optional. Total calories burned by the user during the exercise. */
	caloriesKcal?: number | null;
	/** Optional. Time spent in each heart rate zone. */
	heartRateZoneDurations?: FitbitTimeInHeartRateZones | null;
	/** Optional. Average pace in seconds per meter. */
	averagePaceSecondsPerMeter?: number | null;
	/** Optional. Total distance covered by the user during the exercise. */
	distanceMillimeters?: number | null;
	/** Optional. Number of full pool lengths completed during the exercise. Only present in the swimming exercises at the top level as in the summary of the whole exercise. */
	totalSwimLengths?: number | null;
	/** Optional. Average speed in millimeters per second. */
	averageSpeedMillimetersPerSecond?: number | null;
	/** Optional. Run VO2 max value for the exercise. Only present in the running exercises at the top level as in the summary of the whole exercise. */
	runVo2Max?: number | null;
};

/** Mobility workouts specific metrics */
export type FitbitMobilityMetrics = {
	/** Optional. Cadence is a measure of the frequency of your foot strikes. Steps / min in real time during workout. */
	avgCadenceStepsPerMinute?: number | null;
	/** Optional. Distance off the ground your center of mass moves with each stride while running */
	avgVerticalOscillationMillimeters?: string | null;
	/** Optional. Stride length is a measure of the distance covered by a single stride */
	avgStrideLengthMillimeters?: string | null;
	/** Optional. The ground contact time for a particular stride is the amount of time for which the foot was in contact with the ground on that stride */
	avgGroundContactTimeDuration?: string | null;
	/** Optional. Vertical oscillation/stride length between [5.0, 11.0]. */
	avgVerticalRatio?: number | null;
};

/** Moods record. */
export type FitbitMoods = {
	/** Optional. The valences. */
	valences?: Array<string> | null;
	/** Required. The time at which moods were measured. */
	sampleTime?: FitbitObservationSampleTime | null;
	/** Required. The moods logged. */
	moods?: Array<string> | null;
};

/** Represents the quantity of a nutrient. */
export type FitbitNutrientQuantity = {
	/** Required. The nutrient type. */
	nutrient?: string | null;
	/** Required. The quantity of the nutrient, measured in grams. */
	quantity?: FitbitWeightQuantity | null;
};

/** Nutrient quantity rollup. */
export type FitbitNutrientQuantityRollup = {
	/** Required. Aggregated nutrient. */
	nutrient?: string | null;
	/** Required. Aggregated nutrient weight. */
	quantity?: FitbitWeightQuantityRollup | null;
};

/** Holds information about food logged by a user. There are two ways of creating a nutrition log based on the food type: 1. Identified food: Using the food field, which is a reference to a Food resource. In this case fields `nutrients`, `energy`, `energy_from_fat`, `total_carbohydrate`,… */
export type FitbitNutritionLog = {
	/** Optional. The resource name of the Food item. Required when creating a nutrition log from an identified food. For anonymous food logs, use the `food_display_name` field instead. */
	food?: string | null;
	/** Optional. The energy from fat, measured in kilocalories (`kcal`). */
	energyFromFat?: FitbitEnergyQuantity | null;
	/** Optional. The meal category. One of `BREAKFAST`, `LUNCH`, `DINNER`, or `SNACK`. Values: `MEAL_TYPE_UNSPECIFIED`: Unspecified meal type.; `BEFORE_BREAKFAST`: Value representing a meal before breakfast.; `BREAKFAST`: Value representing a breakfast.; `BEFORE_LUNCH`: Value representing a morning… */
	mealType?: string | null;
	/** Optional. The serving information for the logged food. */
	serving?: FitbitServing | null;
	/** Optional. An array of individual nutrient values for the nutrition log. */
	nutrients?: Array<FitbitNutrientQuantity> | null;
	/** Required. The time window when the food was logged. */
	interval?: FitbitSessionTimeInterval | null;
	/** Optional. The total fat content, measured in grams. */
	totalFat?: FitbitWeightQuantity | null;
	/** Optional. The total carbohydrate content, measured in grams. */
	totalCarbohydrate?: FitbitWeightQuantity | null;
	/** Optional. The total energy of the food, measured in kilocalories (`kcal`). */
	energy?: FitbitEnergyQuantity | null;
	/** The display name of the food. For identified food logs, this is populated automatically from the referenced food. */
	foodDisplayName?: string | null;
};

/** Represents the result of the rollup of the nutrition log data type. */
export type FitbitNutritionLogRollupValue = {
	/** Value Energy from fat rollup. */
	energyFromFat?: FitbitEnergyQuantityRollup | null;
	/** Total carbohydrate rollup. */
	totalCarbohydrate?: FitbitWeightQuantityRollup | null;
	/** Energy rollup. */
	energy?: FitbitEnergyQuantityRollup | null;
	/** Total fat rollup. */
	totalFat?: FitbitWeightQuantityRollup | null;
	/** List of the nutrient roll-ups by the nutrient type. */
	nutrients?: Array<FitbitNutrientQuantityRollup> | null;
};

/** Represents a sample time of an observed data point. */
export type FitbitObservationSampleTime = {
	/** Output only. The civil time in the timezone the subject is in at the time of the observation. */
	civilTime?: FitbitCivilDateTime | null;
	/** Required. The time of the observation. */
	physicalTime?: string | null;
	/** Required. The offset of the user's local time during the observation relative to the Coordinated Universal Time (UTC). */
	utcOffset?: string | null;
};

/** Represents a time interval of an observed data point. */
export type FitbitObservationTimeInterval = {
	/** Required. The offset of the user's local time at the start of the observation relative to the Coordinated Universal Time (UTC). */
	startUtcOffset?: string | null;
	/** Output only. Observed interval end time in civil time in the timezone the subject is in at the end of the observed interval */
	civilEndTime?: FitbitCivilDateTime | null;
	/** Required. Observed interval start time. */
	startTime?: string | null;
	/** Required. The offset of the user's local time at the end of the observation relative to the Coordinated Universal Time (UTC). */
	endUtcOffset?: string | null;
	/** Required. Observed interval end time. */
	endTime?: string | null;
	/** Output only. Observed interval start time in civil time in the timezone the subject is in at the start of the observed interval */
	civilStartTime?: FitbitCivilDateTime | null;
};

/** This resource represents a long-running operation that is the result of a network API call. */
export type FitbitOperation = {
	/** The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`. */
	name?: string | null;
	/** If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available. */
	done?: boolean | null;
	/** The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should… */
	response?: Record<string, FitbitJsonValue> | null;
	/** The error result of the operation in case of failure or cancellation. */
	error?: FitbitStatus | null;
	/** Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any. */
	metadata?: Record<string, FitbitJsonValue> | null;
};

/** A time interval to represent an out-of-bed segment. */
export type FitbitOutOfBedSegment = {
	/** Required. The offset of the user's local time at the end of the segment relative to the Coordinated Universal Time (UTC). */
	endUtcOffset?: string | null;
	/** Required. The offset of the user's local time at the start of the segment relative to the Coordinated Universal Time (UTC). */
	startUtcOffset?: string | null;
	/** Required. Segment end time. */
	endTime?: string | null;
	/** Required. Segment tart time. */
	startTime?: string | null;
};

/** Ovulation test record. */
export type FitbitOvulationTest = {
	/** Optional. The type of ovulation test. Values: `TEST_TYPE_UNSPECIFIED`: Unspecified test type.; `STRIP`: Test strip.; `DIGITAL`: Digital test.; `OWN_METHOD`: The user's own method, not a test kit.. */
	testType?: string | null;
	/** Required. The time at which ovulation test was measured. */
	sampleTime?: FitbitObservationSampleTime | null;
	/** Required. The result of the ovulation test. Values: `OVULATION_TEST_RESULT_UNSPECIFIED`: Unspecified result.; `NEGATIVE`: Negative result.; `LUTEINIZING_HORMONE_SURGE`: Luteinizing hormone surge.; `ESTROGEN_SURGE`: Estrogen surge.; `POSITIVE`: Positive result.; `INDETERMINATE`: Indeterminate… */
	result?: string | null;
};

/** Captures the user's instantaneous oxygen saturation percentage (SpO2). */
export type FitbitOxygenSaturation = {
	/** Required. The time at which oxygen saturation was measured. */
	sampleTime?: FitbitObservationSampleTime | null;
	/** Required. The oxygen saturation percentage. Must be in the range `[0, 100]`. */
	percentage?: number | null;
};

/** User's Paired 1P Device The PairedDevice details include information about the device type, battery status, battery level, last sync time, device version, mac address, and features. */
export type FitbitPairedDevice = {
	/** Output only. The time of last sync with the Fitbit mobile application. */
	lastSyncTime?: string | null;
	/** Output only. The battery status of the device. Supported: High | Medium | Low | Empty */
	batteryStatus?: string | null;
	/** Output only. Lists of unique features supported by the device. Comprehensive list of supported features: Fitness Tracking - `ACTIVE_MINUTES`: Legacy active minutes. - `AUTOSTRIDE`: Automatic stride length calculation. - `BIKE_ONBOARDING`: Cycling UI support. - `CALORIES`: Daily burned calories.… */
	features?: Array<string> | null;
	/** Identifier. The resource name of this Device resource. Format: `users/{user}/pairedDevices/{paired_device}` Example: `users/1234567890/pairedDevices/123` or `users/me/pairedDevices/123` */
	name?: string | null;
	/** Output only. Mac ID number of the device. */
	macAddress?: string | null;
	/** Output only. The product name of the device */
	deviceVersion?: string | null;
	/** Output only. The battery level of the device. */
	batteryLevel?: number | null;
	/** Output only. The device type. Supported: TRACKER | SCALE Values: `DEVICE_TYPE_UNSPECIFIED`: Device type is not specified.; `TRACKER`: Device type is tracker.; `SCALE`: Device type is scale.. */
	deviceType?: string | null;
};

/** Profile details. */
export type FitbitProfile = {
	/** Output only. The date the user created their account. Updates to this field are currently not supported. */
	membershipStartDate?: FitbitDate | null;
	/** Optional. The user's user configured running stride length, in millimeters. The user must consent to the following access scope to access this field: - `https://www.googleapis.com/auth/googlehealth.activity_and_fitness.readonly` */
	userConfiguredRunningStrideLengthMm?: number | null;
	/** Output only. The automatically calculated running stride length, in millimeters. The user must consent to the following access scope to access this field: - `https://www.googleapis.com/auth/googlehealth.activity_and_fitness.readonly` */
	autoRunningStrideLengthMm?: number | null;
	/** Optional. The age in years based on the user's birth date. Updates to this field are currently not supported. */
	age?: number | null;
	/** Identifier. The resource name of this Profile resource. Format: `users/{user}/profile` Example: `users/1234567890/profile` or `users/me/profile` The {user} ID is a system-generated Google Health API user ID, a string of 1-63 characters consisting of lowercase and uppercase letters, numbers, and… */
	name?: string | null;
	/** Optional. The user's user configured walking stride length, in millimeters. The user must consent to the following access scope to access this field: - `https://www.googleapis.com/auth/googlehealth.activity_and_fitness.readonly` */
	userConfiguredWalkingStrideLengthMm?: number | null;
	/** Output only. The automatically calculated walking stride length, in millimeters. The user must consent to the following access scope to access this field: - `https://www.googleapis.com/auth/googlehealth.activity_and_fitness.readonly` */
	autoWalkingStrideLengthMm?: number | null;
};

/** Response containing the list of reconciled DataPoints. */
export type FitbitReconcileDataPointsResponse = {
	/** Data points matching the query */
	dataPoints?: Array<FitbitReconciledDataPoint> | null;
	/** Next page token, empty if the response is complete */
	nextPageToken?: string | null;
};

/** A reconciled computed or recorded metric. */
export type FitbitReconciledDataPoint = {
	/** Data for points in the `active-zone-minutes` interval data type collection, measured in minutes. */
	activeZoneMinutes?: FitbitActiveZoneMinutes | null;
	/** Data for points in the `run-vo2-max` sample data type collection. */
	runVo2Max?: FitbitRunVO2Max | null;
	/** Data for points in the `daily-respiratory-rate` daily data type collection. */
	dailyRespiratoryRate?: FitbitDailyRespiratoryRate | null;
	/** Data for points in the `respiratory-rate-sleep-summary` sample data type collection. */
	respiratoryRateSleepSummary?: FitbitRespiratoryRateSleepSummary | null;
	/** Data for points in the `steps` interval data type collection. */
	steps?: FitbitSteps | null;
	/** Data for points in the `daily-heart-rate-zones` daily data type collection. */
	dailyHeartRateZones?: FitbitDailyHeartRateZones | null;
	/** Data for points in the `swim-lengths-data` interval data type collection. */
	swimLengthsData?: FitbitSwimLengthsData | null;
	/** Data for points in the `body-fat` sample data type collection. */
	bodyFat?: FitbitBodyFat | null;
	/** Data for points in the `height` sample data type collection. */
	height?: FitbitHeight | null;
	/** Data for points in the `vo2-max` sample data type collection. */
	vo2Max?: FitbitVO2Max | null;
	/** Data for points in the `heart-rate-variability` sample data type collection. */
	heartRateVariability?: FitbitHeartRateVariability | null;
	/** Data for points in the `daily-resting-heart-rate` daily data type collection. */
	dailyRestingHeartRate?: FitbitDailyRestingHeartRate | null;
	/** Data for points in the `heart-rate` sample data type collection. */
	heartRate?: FitbitHeartRate | null;
	/** Data for points in the `hydration-log` session data type collection. */
	hydrationLog?: FitbitHydrationLog | null;
	/** Data for points in the `core-body-temperature` sample data type collection. */
	coreBodyTemperature?: FitbitCoreBodyTemperature | null;
	/** Data for points in the `nutrition-log` session data type collection. */
	nutritionLog?: FitbitNutritionLog | null;
	/** Data for points in the `daily-oxygen-saturation` daily data type collection. */
	dailyOxygenSaturation?: FitbitDailyOxygenSaturation | null;
	/** Data for points in the `active-minutes` interval data type collection. */
	activeMinutes?: FitbitActiveMinutes | null;
	/** Data for points in the `daily-sleep-temperature-derivations` daily data type collection. */
	dailySleepTemperatureDerivations?: FitbitDailySleepTemperatureDerivations | null;
	/** Data for points in the `blood-glucose` sample data type collection. */
	bloodGlucose?: FitbitBloodGlucose | null;
	/** Data for points in the `altitude` interval data type collection. */
	altitude?: FitbitAltitude | null;
	/** Data for points in the `floors` interval data type collection. */
	floors?: FitbitFloors | null;
	/** Data for points in the `activity-level` daily data type collection. */
	activityLevel?: FitbitActivityLevel | null;
	/** Data for points in the `sedentary-period` interval data type collection. */
	sedentaryPeriod?: FitbitSedentaryPeriod | null;
	/** Data for points in the `sleep` session data type collection. */
	sleep?: FitbitSleep | null;
	/** Data for points in the `distance` interval data type collection. */
	distance?: FitbitDistance | null;
	/** Data for points in the `basal-energy-burned` interval data type collection. */
	basalEnergyBurned?: FitbitBasalEnergyBurned | null;
	/** Data for points in the `active-energy-burned` interval data type collection. */
	activeEnergyBurned?: FitbitActiveEnergyBurned | null;
	/** Data for points in the `daily-vo2-max` daily data type collection. */
	dailyVo2Max?: FitbitDailyVO2Max | null;
	/** Data for points in the `time-in-heart-rate-zone` interval data type collection. */
	timeInHeartRateZone?: FitbitTimeInHeartRateZone | null;
	/** Identifier. Data point name, only supported for the subset of identifiable data types. For the majority of the data types, individual data points do not need to be identified and this field would be empty. Format: `users/{user}/dataTypes/{data_type}/dataPoints/{data_point}` ## Examples: ##… */
	dataPointName?: string | null;
	/** Data for points in the `oxygen-saturation` sample data type collection. */
	oxygenSaturation?: FitbitOxygenSaturation | null;
	/** Data for points in the `exercise` session data type collection. */
	exercise?: FitbitExercise | null;
	/** Data for points in the `daily-heart-rate-variability` daily data type collection. */
	dailyHeartRateVariability?: FitbitDailyHeartRateVariability | null;
	/** Data for points in the `weight` sample data type collection. */
	weight?: FitbitWeight | null;
};

/** Records respiratory rate details during sleep. Can have multiple per day if the user sleeps multiple times. */
export type FitbitRespiratoryRateSleepSummary = {
	/** Optional. Respiratory rate statistics for deep sleep. */
	deepSleepStats?: FitbitRespiratoryRateSleepSummaryStatistics | null;
	/** Required. The time at which respiratory rate was measured. */
	sampleTime?: FitbitObservationSampleTime | null;
	/** Required. Full respiratory rate statistics. */
	fullSleepStats?: FitbitRespiratoryRateSleepSummaryStatistics | null;
	/** Optional. Respiratory rate statistics for REM sleep. */
	remSleepStats?: FitbitRespiratoryRateSleepSummaryStatistics | null;
	/** Optional. Respiratory rate statistics for light sleep. */
	lightSleepStats?: FitbitRespiratoryRateSleepSummaryStatistics | null;
};

/** Respiratory rate statistics for a given sleep stage. */
export type FitbitRespiratoryRateSleepSummaryStatistics = {
	/** Required. Average breaths per minute. */
	breathsPerMinute?: number | null;
	/** Optional. How trustworthy the data is for the computation. */
	signalToNoise?: number | null;
	/** Optional. Standard deviation of the respiratory rate during sleep. */
	standardDeviation?: number | null;
};

/** Represents the rollup value for the daily resting heart rate data type. */
export type FitbitRestingHeartRatePersonalRangeRollupValue = {
	/** The upper bound of the user's daily resting heart rate personal range. */
	beatsPerMinuteMax?: number | null;
	/** The lower bound of the user's daily resting heart rate personal range. */
	beatsPerMinuteMin?: number | null;
};

/** Response containing the list of rolled up data points. */
export type FitbitRollUpDataPointsResponse = {
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	/** Values for each aggregation time window. */
	rollupDataPoints?: Array<FitbitRollupDataPoint> | null;
};

/** Value of a rollup for a single physical time interval (aggregation window) of reconciled data points from all data sources, excluding those data points that are identified as recorded by wearables in intervals when they were not actually worn. */
export type FitbitRollupDataPoint = {
	/** Returned by default when rolling up data points from the `activity-level` data type, or when requested explicitly using the `activity-level` rollup type identifier. */
	activityLevel?: FitbitActivityLevelRollupValue | null;
	/** Returned by default when rolling up data points from the `run-vo2-max` data type, or when requested explicitly using the `run-vo2-max` rollup type identifier. */
	runVo2Max?: FitbitRunVO2MaxRollupValue | null;
	/** Returned by default when rolling up data points from the `distance` data type, or when requested explicitly using the `distance` rollup type identifier. */
	distance?: FitbitDistanceRollupValue | null;
	/** Returned by default when rolling up data points from the `weight` data type, or when requested explicitly using the `weight` rollup type identifier. */
	weight?: FitbitWeightRollupValue | null;
	/** Start time of the window this value aggregates over */
	startTime?: string | null;
	/** Returned by default when rolling up data points from the `swim-lengths-data` data type, or when requested explicitly using the `swim-lengths-data` rollup type identifier. */
	swimLengthsData?: FitbitSwimLengthsDataRollupValue | null;
	/** Returned by default when rolling up data points from the `core-body-temperature` data type, or when requested explicitly using the `core-body-temperature` rollup type identifier. */
	coreBodyTemperature?: FitbitCoreBodyTemperatureRollupValue | null;
	/** Returned by default when rolling up data points from the `sedentary-period` data type, or when requested explicitly using the `sedentary-period` rollup type identifier. */
	sedentaryPeriod?: FitbitSedentaryPeriodRollupValue | null;
	/** Returned by default when rolling up data points from the `total-calories` data type, or when requested explicitly using the `total-calories` rollup type identifier. */
	totalCalories?: FitbitTotalCaloriesRollupValue | null;
	/** Returned by default when rolling up data points from the `blood-glucose` data type. */
	bloodGlucose?: FitbitBloodGlucoseRollupValue | null;
	/** End time of the window this value aggregates over */
	endTime?: string | null;
	/** Returned by default when rolling up data points from the `heart-rate` data type, or when requested explicitly using the `heart-rate` rollup type identifier. */
	heartRate?: FitbitHeartRateRollupValue | null;
	/** Returned by default when rolling up data points from the `time-in-heart-rate-zone` data type, or when requested explicitly using the `time-in-heart-rate-zone` rollup type identifier. */
	timeInHeartRateZone?: FitbitTimeInHeartRateZoneRollupValue | null;
	/** Returned by default when rolling up data points from the `active-energy-burned` data type. */
	activeEnergyBurned?: FitbitActiveEnergyBurnedRollupValue | null;
	/** Returned by default when rolling up data points from the `active-minutes` data type, or when requested explicitly using the `active-minutes` rollup type identifier. */
	activeMinutes?: FitbitActiveMinutesRollupValue | null;
	/** Returned by default when rolling up data points from the `nutrition-log` data type, or when requested explicitly using the `nutrition-log` rollup type identifier. */
	nutritionLog?: FitbitNutritionLogRollupValue | null;
	/** Returned by default when rolling up data points from the `steps` data type, or when requested explicitly using the `steps` rollup type identifier. */
	steps?: FitbitStepsRollupValue | null;
	/** Returned by default when rolling up data points from the `calories-in-heart-rate-zone` data type, or when requested explicitly using the `calories-in-heart-rate-zone` rollup type identifier. */
	caloriesInHeartRateZone?: FitbitCaloriesInHeartRateZoneRollupValue | null;
	/** Returned by default when rolling up data points from the `active-zone-minutes` data type, or when requested explicitly using the `active-zone-minutes` rollup type identifier. */
	activeZoneMinutes?: FitbitActiveZoneMinutesRollupValue | null;
	/** Returned by default when rolling up data points from the `body-fat` data type, or when requested explicitly using the `body-fat` rollup type identifier. */
	bodyFat?: FitbitBodyFatRollupValue | null;
	/** Returned by default when rolling up data points from the `floors` data type, or when requested explicitly using the `floors` rollup type identifier. */
	floors?: FitbitFloorsRollupValue | null;
	/** Returned by default when rolling up data points from the `altitude` data type, or when requested explicitly using the `altitude` rollup type identifier. */
	altitude?: FitbitAltitudeRollupValue | null;
	/** Returned by default when rolling up data points from the `hydration-log` data type, or when requested explicitly using the `hydration-log` rollup type identifier. */
	hydrationLog?: FitbitHydrationLogRollupValue | null;
};

/** VO2 max value calculated based on the user's running activity. Value stored in ml/kg/min. */
export type FitbitRunVO2Max = {
	/** Required. The time at which the metric was measured. */
	sampleTime?: FitbitObservationSampleTime | null;
	/** Required. Run VO2 max value in ml/kg/min. Must be in the range `[0, 100]`. */
	runVo2Max?: number | null;
};

/** Represents the result of the rollup of the user's daily heart rate variability personal range. */
export type FitbitRunVO2MaxRollupValue = {
	/** Minimum value of run VO2 max in the interval.. */
	rateMin?: number | null;
	/** Maximum value of run VO2 max in the interval. */
	rateMax?: number | null;
	/** Average value of run VO2 max in the interval. */
	rateAvg?: number | null;
};

/** SedentaryPeriod SedentaryPeriod data represents the periods of time that the user was sedentary (i.e. not moving while wearing the device). */
export type FitbitSedentaryPeriod = {
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeInterval | null;
};

/** Represents the result of the rollup of the user's sedentary periods. */
export type FitbitSedentaryPeriodRollupValue = {
	/** The total time user spent sedentary during the interval. */
	durationSum?: string | null;
};

/** Represents different properties and information about the serving of a specific food. */
export type FitbitServing = {
	/** Required. Food measurement unit */
	foodMeasurementUnit?: string | null;
	/** Output only. Legacy measurement unit for serving size in singular form (e.g. "piece", "gram"). */
	foodMeasurementUnitDisplayName?: string | null;
	/** Optional. The number of servings. */
	amount?: number | null;
};

/** Represents a time interval of session data point, which bundles multiple observed metrics together. */
export type FitbitSessionTimeInterval = {
	/** Output only. Session start time in civil time in the timezone the subject is in at the start of the session. */
	civilStartTime?: FitbitCivilDateTime | null;
	/** Required. The start time of the observed session. */
	startTime?: string | null;
	/** Required. The offset of the user's local time at the end of the session relative to the Coordinated Universal Time (UTC). */
	endUtcOffset?: string | null;
	/** Required. The end time of the observed session. */
	endTime?: string | null;
	/** Output only. Session end time in civil time in the timezone the subject is in at the end of the session. */
	civilEndTime?: FitbitCivilDateTime | null;
	/** Required. The offset of the user's local time at the start of the session relative to the Coordinated Universal Time (UTC). */
	startUtcOffset?: string | null;
};

/** Settings details. */
export type FitbitSettings = {
	/** Optional. The timezone defined in the user's account settings. This follows the IANA [Time Zone Database](https://www.iana.org/time-zones). Updates to this field are currently not supported. */
	timeZone?: string | null;
	/** Optional. The measurement unit defined in the user's account settings. Values: `SWIM_UNIT_UNSPECIFIED`: Swim unit is not specified. Not supported when updating settings.; `SWIM_UNIT_METERS`: Swim unit is meters.; `SWIM_UNIT_YARDS`: Swim unit is yards.. */
	swimUnit?: string | null;
	/** Optional. The measurement unit defined in the user's account settings. Values: `GLUCOSE_UNIT_UNSPECIFIED`: Glucose unit is not specified. Not supported when updating settings.; `GLUCOSE_UNIT_MG_DL`: Glucose unit is mg/dL.; `GLUCOSE_UNIT_MMOL_L`: Glucose unit is mmol/l.. */
	glucoseUnit?: string | null;
	/** Optional. The stride length type defined in the user's account settings for running. Updates to this field are currently not supported. Values: `STRIDE_LENGTH_TYPE_UNSPECIFIED`: Stride length type is not specified.; `STRIDE_LENGTH_TYPE_DEFAULT`: Stride length type is computed based on the user's… */
	strideLengthRunningType?: string | null;
	/** Optional. True if the user's stride length is determined automatically. Updates to this field are currently not supported. */
	autoStrideEnabled?: boolean | null;
	/** Optional. The stride length type defined in the user's account settings for walking. Updates to this field are currently not supported. Values: `STRIDE_LENGTH_TYPE_UNSPECIFIED`: Stride length type is not specified.; `STRIDE_LENGTH_TYPE_DEFAULT`: Stride length type is computed based on the user's… */
	strideLengthWalkingType?: string | null;
	/** Optional. The measurement unit defined in the user's account settings. Values: `WEIGHT_UNIT_UNSPECIFIED`: Weight unit is not specified. Not supported when updating settings.; `WEIGHT_UNIT_POUNDS`: Weight unit is pounds.; `WEIGHT_UNIT_STONE`: Weight unit is stones.; `WEIGHT_UNIT_KILOGRAMS`:… */
	weightUnit?: string | null;
	/** Optional. The user's timezone offset relative to UTC. Updates to this field are currently not supported. */
	utcOffset?: string | null;
	/** Optional. The measurement unit defined in the user's account settings. Values: `HEIGHT_UNIT_UNSPECIFIED`: Height unit is not specified. Not supported when updating settings.; `HEIGHT_UNIT_INCHES`: Height unit is inches.; `HEIGHT_UNIT_CENTIMETERS`: Height unit is cm.. */
	heightUnit?: string | null;
	/** Optional. The measurement unit defined in the user's account settings. Values: `DISTANCE_UNIT_UNSPECIFIED`: Distance unit is not specified. Not supported when updating settings.; `DISTANCE_UNIT_MILES`: Distance unit is miles.; `DISTANCE_UNIT_KILOMETERS`: Distance unit is kilometers.. */
	distanceUnit?: string | null;
	/** Identifier. The resource name of this Settings resource. Format: `users/{user}/settings` Example: `users/1234567890/settings` or `users/me/settings` The {user} ID is a system-generated Google Health API user ID, a string of 1-63 characters consisting of lowercase and uppercase letters, numbers,… */
	name?: string | null;
	/** Optional. The measurement unit defined in the user's account settings. Values: `WATER_UNIT_UNSPECIFIED`: Water unit is not specified. Not supported when updating settings.; `WATER_UNIT_ML`: Water unit is milliliters.; `WATER_UNIT_FL_OZ`: Water unit is fluid ounces.; `WATER_UNIT_CUP`: Water unit… */
	waterUnit?: string | null;
	/** Optional. The locale defined in the user's account settings. Updates to this field are currently not supported. */
	languageLocale?: string | null;
	/** Optional. The measurement unit defined in the user's account settings. Values: `TEMPERATURE_UNIT_UNSPECIFIED`: Temperature unit is not specified. Not supported when updating settings.; `TEMPERATURE_UNIT_CELSIUS`: Temperature unit is Celsius.; `TEMPERATURE_UNIT_FAHRENHEIT`: Temperature unit is… */
	temperatureUnit?: string | null;
	/** Output only. The food language code derived from the user's food database. Possible values: `'en-US'`, `'en-GB'`, `'de-DE'`, `'es-ES'`, `'fr-FR'`, `'zh-CN'`, `'zh-TW'`, `'ja-JP'`, `'en-AU'`, `'en-CA'`, `'it-IT'`, `'ko-KR'`, `'es-MX'`, `'en-IN'`, `'en-SG'`, `'en-PH'`, `'en-IE'`, `'fr-CA'`.… */
	foodLanguageCode?: string | null;
};

/** A sleep session possibly including stages. */
export type FitbitSleep = {
	/** Output only. Creation time of this sleep observation. */
	createTime?: string | null;
	/** Optional. “Out of bed” segments that can overlap with sleep stages. */
	outOfBedSegments?: Array<FitbitOutOfBedSegment> | null;
	/** Output only. List of short awake segments (under a set threshold) that are part of the sleep session. These can overlap with sleep stages. */
	shortAwakenings?: Array<FitbitSleepStage> | null;
	/** Optional. Sleep metadata: `processed`, `main_sleep`, `manually_edited`, and `stages_status`. */
	metadata?: FitbitSleepMetadata | null;
	/** Optional. List of non-overlapping contiguous sleep stage segments that cover the sleep period. */
	stages?: Array<FitbitSleepStage> | null;
	/** Required. Observed sleep interval. */
	interval?: FitbitSessionTimeInterval | null;
	/** Output only. Sleep summary: metrics and stages summary. */
	summary?: FitbitSleepSummary | null;
	/** Optional. SleepType: classic or stages. Values: `SLEEP_TYPE_UNSPECIFIED`: Sleep type is unspecified.; `CLASSIC`: Classic sleep is a sleep with 3 stages types: AWAKE, RESTLESS and ASLEEP.; `STAGES`: On top of "classic" sleep stages an additional processing pass can calculate stages more… */
	type?: string | null;
	/** Output only. Last update time of this sleep observation. */
	updateTime?: string | null;
};

/** Additional information about how the sleep was processed. */
export type FitbitSleepMetadata = {
	/** Output only. Sleep and sleep stages algorithms finished processing. A `true` value indicates whether all data processing for the session is complete. A `false` value means sleep period is detected but sleep stages is still processing. */
	processed?: boolean | null;
	/** Output only. `main_sleep`: the longest sleep session with stages within one day. If no sleep session has stages, then the longest sleep is the `main_sleep`. If there are multiple days of sleep in the response, there is one `main_sleep` per day. */
	mainSleep?: boolean | null;
	/** Output only. Sleep stages algorithm processing status. Values: `STAGES_STATE_UNSPECIFIED`: Output only. Sleep stages status is unspecified.; `REJECTED_COVERAGE`: Output only. Sleep stages cannot be computed due to low RR coverage.; `REJECTED_MAX_GAP`: Output only. Sleep stages cannot be computed… */
	stagesStatus?: string | null;
	/** Optional. Sleep identifier relevant in the context of the data source. */
	externalId?: string | null;
	/** Output only. Some sleeps autodetected by algorithms can be manually edited by users. */
	manuallyEdited?: boolean | null;
	/** Output only. Naps are sleeps without stages and relatively short durations. */
	nap?: boolean | null;
};

/** Sleep stage segment. */
export type FitbitSleepStage = {
	/** Output only. Last update time of this sleep stages segment. */
	updateTime?: string | null;
	/** Output only. Creation time of this sleep stages segment. */
	createTime?: string | null;
	/** Required. Sleep stage type: AWAKE, DEEP, REM, LIGHT etc. Values: `SLEEP_STAGE_TYPE_UNSPECIFIED`: The default unset value.; `AWAKE`: Sleep stage AWAKE.; `LIGHT`: Sleep stage LIGHT.; `DEEP`: Sleep stage DEEP.; `REM`: Sleep stage REM.; `ASLEEP`: Sleep stage ASLEEP.; `RESTLESS`: Sleep stage RESTLESS.. */
	type?: string | null;
	/** Required. The offset of the user's local time at the start of the sleep stage relative to the Coordinated Universal Time (UTC). */
	startUtcOffset?: string | null;
	/** Required. Sleep stage end time. */
	endTime?: string | null;
	/** Required. The offset of the user's local time at the end of the sleep stage relative to the Coordinated Universal Time (UTC). */
	endUtcOffset?: string | null;
	/** Required. Sleep stage start time. */
	startTime?: string | null;
};

/** Sleep summary: metrics and stages summary. */
export type FitbitSleepSummary = {
	/** Output only. Minutes to fall asleep calculated by restlessness algorithm. */
	minutesToFallAsleep?: string | null;
	/** Output only. Total number of minutes awake. It is a sum of all AWAKE stages. */
	minutesAwake?: string | null;
	/** Output only. Delta between wake time and bedtime. It is the sum of all stages. */
	minutesInSleepPeriod?: string | null;
	/** Output only. List of summaries (total duration and segment count) per each sleep stage type. */
	stagesSummary?: Array<FitbitStageSummary> | null;
	/** Output only. Total number of minutes asleep. For classic sleep it is the sum of ASLEEP stages (excluding AWAKE and RESTLESS). For "stages" sleep it is the sum of LIGHT, REM and DEEP stages (excluding AWAKE). */
	minutesAsleep?: string | null;
	/** Output only. Minutes after wake up calculated by restlessness algorithm. */
	minutesAfterWakeUp?: string | null;
};

/** Represents splits or laps recorded within an exercise. Lap events partition a workout into segments based on criteria like distance, time, or calories. */
export type FitbitSplitSummary = {
	/** Required. Lap start time */
	startTime?: string | null;
	/** Required. Summary metrics for this split. */
	metricsSummary?: FitbitMetricsSummary | null;
	/** Required. Method used to split the exercise laps. Users may manually mark the lap as complete even if the tracking is automatic. Values: `SPLIT_TYPE_UNSPECIFIED`: Split type is unspecified.; `MANUAL`: Manual split.; `DURATION`: Split by duration.; `DISTANCE`: Split by distance.; `CALORIES`:… */
	splitType?: string | null;
	/** Output only. Lap time excluding the pauses. */
	activeDuration?: string | null;
	/** Required. Lap end time offset from UTC */
	endUtcOffset?: string | null;
	/** Required. Lap start time offset from UTC */
	startUtcOffset?: string | null;
	/** Required. Lap end time */
	endTime?: string | null;
};

/** Total duration and segment count for a stage. */
export type FitbitStageSummary = {
	/** Output only. Total duration in minutes of a sleep stage. */
	minutes?: string | null;
	/** Output only. Number of sleep stages segments. */
	count?: string | null;
	/** Output only. Sleep stage type: AWAKE, DEEP, REM, LIGHT etc. Values: `SLEEP_STAGE_TYPE_UNSPECIFIED`: The default unset value.; `AWAKE`: Sleep stage AWAKE.; `LIGHT`: Sleep stage LIGHT.; `DEEP`: Sleep stage DEEP.; `REM`: Sleep stage REM.; `ASLEEP`: Sleep stage ASLEEP.; `RESTLESS`: Sleep stage… */
	type?: string | null;
};

/** The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can… */
export type FitbitStatus = {
	/** The status code, which should be an enum value of google.rpc.Code. */
	code?: number | null;
	/** A list of messages that carry the error details. There is a common set of message types for APIs to use. */
	details?: Array<Record<string, FitbitJsonValue>> | null;
	/** A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client. */
	message?: string | null;
};

/** Step count over the time interval. */
export type FitbitSteps = {
	/** Required. Number of steps in the recorded interval. Must be in the range `[0, 1000000]`. */
	count?: string | null;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeInterval | null;
};

/** Represents the result of the rollup of the steps data type. */
export type FitbitStepsRollupValue = {
	/** Total number of steps in the interval. */
	countSum?: string | null;
};

/** Swim lengths data over the time interval. */
export type FitbitSwimLengthsData = {
	/** Required. Number of strokes in the lap. */
	strokeCount?: string | null;
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeInterval | null;
	/** Required. Swim stroke type. Values: `SWIM_STROKE_TYPE_UNSPECIFIED`: Swim stroke type is unspecified.; `FREESTYLE`: Freestyle swim stroke type.; `BACKSTROKE`: Backstroke swim stroke type.; `BREASTSTROKE`: Breaststroke swim stroke type.; `BUTTERFLY`: Butterfly swim stroke type.. */
	swimStrokeType?: string | null;
};

/** Represents the result of the rollup of the swim lengths data type. */
export type FitbitSwimLengthsDataRollupValue = {
	/** Total number of swim strokes in the interval. */
	strokeCountSum?: string | null;
};

/** Symptoms logged by the user. */
export type FitbitSymptoms = {
	/** Required. Time when the symptoms were logged. */
	sampleTime?: FitbitObservationSampleTime | null;
	/** Required. List of symptoms experienced. */
	symptoms?: Array<string> | null;
};

/** Time in heart rate zone record. It's an interval spent in specific heart rate zone. */
export type FitbitTimeInHeartRateZone = {
	/** Required. Observed interval. */
	interval?: FitbitObservationTimeInterval | null;
	/** Required. Heart rate zone type. Values: `HEART_RATE_ZONE_TYPE_UNSPECIFIED`: Unspecified heart rate zone.; `LIGHT`: The light heart rate zone.; `MODERATE`: The moderate heart rate zone.; `VIGOROUS`: The vigorous heart rate zone.; `PEAK`: The peak heart rate zone.. */
	heartRateZoneType?: string | null;
};

/** Represents the result of the rollup of the time in heart rate zone data type. */
export type FitbitTimeInHeartRateZoneRollupValue = {
	/** List of time spent in each heart rate zone. */
	timeInHeartRateZones?: Array<FitbitTimeInHeartRateZoneValue> | null;
};

/** Represents the total time spent in a specific heart rate zone. */
export type FitbitTimeInHeartRateZoneValue = {
	/** The heart rate zone. Values: `HEART_RATE_ZONE_TYPE_UNSPECIFIED`: Unspecified heart rate zone.; `LIGHT`: The light heart rate zone.; `MODERATE`: The moderate heart rate zone.; `VIGOROUS`: The vigorous heart rate zone.; `PEAK`: The peak heart rate zone.. */
	heartRateZone?: string | null;
	/** The total time spent in the specified heart rate zone. */
	duration?: string | null;
};

/** Time spent in each heart rate zone. */
export type FitbitTimeInHeartRateZones = {
	/** Optional. Time spent in light heart rate zone. */
	lightTime?: string | null;
	/** Optional. Time spent in vigorous heart rate zone. */
	vigorousTime?: string | null;
	/** Optional. Time spent in peak heart rate zone. */
	peakTime?: string | null;
	/** Optional. Time spent in moderate heart rate zone. */
	moderateTime?: string | null;
};

/** Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`. */
export type FitbitTimeOfDay = {
	/** Fractions of seconds, in nanoseconds. Must be greater than or equal to 0 and less than or equal to 999,999,999. */
	nanos?: number | null;
	/** Seconds of a minute. Must be greater than or equal to 0 and typically must be less than or equal to 59. An API may allow the value 60 if it allows leap-seconds. */
	seconds?: number | null;
	/** Minutes of an hour. Must be greater than or equal to 0 and less than or equal to 59. */
	minutes?: number | null;
	/** Hours of a day in 24 hour format. Must be greater than or equal to 0 and typically must be less than or equal to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time. */
	hours?: number | null;
};

/** Represents the result of the rollup of the user's total calories. Note: Queries for the `total-calories` data type must include a time interval filter (such as `total_calories.interval.start_time` or `total_calories.interval.civil_start_time`). The maximum range is 14 days. Example filter query:… */
export type FitbitTotalCaloriesRollupValue = {
	/** Sum of the total calories in kilocalories. */
	kcalSum?: number | null;
};

/** VO2 max measurement. */
export type FitbitVO2Max = {
	/** Optional. The method used to measure the VO2 max value. Values: `MEASUREMENT_METHOD_UNSPECIFIED`: Unspecified measurement method.; `FITBIT_RUN`: Fitbit specific, measures VO2 max rate during a run.; `GOOGLE_DEMOGRAPHIC`: Google specific, measures VO2 max rate for a user based on their… */
	measurementMethod?: string | null;
	/** Required. VO2 max value measured as in ml consumed oxygen / kg of body weight / min. Must be in the range `[0, 100]`. */
	vo2Max?: number | null;
	/** Required. The time at which VO2 max was measured. */
	sampleTime?: FitbitObservationSampleTime | null;
};

/** Represents the volume quantity. */
export type FitbitVolumeQuantity = {
	/** Required. Value representing the volume in milliliters. Must be in the range `[0, 100000]`. */
	milliliters?: number | null;
	/** Optional. Value representing the user provided unit, used only for user-facing input and display purposes. In the API format, all volume quantities are converted to milliliters. Values: `VOLUME_UNIT_UNSPECIFIED`: Unspecified volume unit.; `CUP_IMPERIAL`: Cup (imperial); `CUP_US`: Cup (US);… */
	userProvidedUnit?: string | null;
};

/** Rollup for volume quantity. */
export type FitbitVolumeQuantityRollup = {
	/** Optional. The user provided unit on the last element. Values: `VOLUME_UNIT_UNSPECIFIED`: Unspecified volume unit.; `CUP_IMPERIAL`: Cup (imperial); `CUP_US`: Cup (US); `FLUID_OUNCE_IMPERIAL`: Fluid ounce (imperial); `FLUID_OUNCE_US`: Fluid ounce (US); `LITER`: Liter; `MILLILITER`: Milliliter;… */
	userProvidedUnitLast?: string | null;
	/** Required. The sum of volume in milliliters. */
	millilitersSum?: number | null;
};

/** Body weight measurement. */
export type FitbitWeight = {
	/** Required. The time at which the weight was measured */
	sampleTime?: FitbitObservationSampleTime | null;
	/** Optional. Standard free-form notes captured at manual logging. */
	notes?: string | null;
	/** Required. Weight of a user in grams. Must be in the range `[0, 1000000]`. */
	weightGrams?: number | null;
};

/** Represents the weight quantity. */
export type FitbitWeightQuantity = {
	/** Required. The weight value in grams. Must be in the range `[0, 100000]`. */
	grams?: number | null;
	/** Optional. Value representing the user provided unit. Values: `WEIGHT_UNIT_UNSPECIFIED`: Unspecified weight unit.; `GRAM`: Value representing gram.; `KILOGRAM`: Value representing kilogram.; `OUNCE`: Value representing ounce.; `POUND`: Value representing pound.; `STONE`: Value representing… */
	userProvidedUnit?: string | null;
};

/** Rollup for the weight. */
export type FitbitWeightQuantityRollup = {
	/** Required. The sum of the weight in grams. */
	gramsSum?: number | null;
	/** Optional. The user provided unit on the last element. Values: `WEIGHT_UNIT_UNSPECIFIED`: Unspecified weight unit.; `GRAM`: Value representing gram.; `KILOGRAM`: Value representing kilogram.; `OUNCE`: Value representing ounce.; `POUND`: Value representing pound.; `STONE`: Value representing… */
	userProvidedUnitLast?: string | null;
};

/** Represents the result of the rollup of the weight data type. */
export type FitbitWeightRollupValue = {
	/** Average weight in grams. */
	weightGramsAvg?: number | null;
};

export type FitbitOperationInputs = {
	'settings.get': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
	};
	'settings.update': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
		/** Optional. The list of fields to be updated. */
		updateMask?: string;
		/** Optional. The timezone defined in the user's account settings. This follows the IANA [Time Zone Database](https://www.iana.org/time-zones). Updates to this field are currently not supported. */
		timeZone?: string;
		/** Optional. The measurement unit defined in the user's account settings. Values: `SWIM_UNIT_UNSPECIFIED`: Swim unit is not specified. Not supported when updating settings.; `SWIM_UNIT_METERS`: Swim unit is meters.; `SWIM_UNIT_YARDS`: Swim unit is yards.. */
		swimUnit?: 'SWIM_UNIT_UNSPECIFIED' | 'SWIM_UNIT_METERS' | 'SWIM_UNIT_YARDS';
		/** Optional. The measurement unit defined in the user's account settings. Values: `GLUCOSE_UNIT_UNSPECIFIED`: Glucose unit is not specified. Not supported when updating settings.; `GLUCOSE_UNIT_MG_DL`: Glucose unit is mg/dL.; `GLUCOSE_UNIT_MMOL_L`: Glucose unit is mmol/l.. */
		glucoseUnit?:
			| 'GLUCOSE_UNIT_UNSPECIFIED'
			| 'GLUCOSE_UNIT_MG_DL'
			| 'GLUCOSE_UNIT_MMOL_L';
		/** Optional. The stride length type defined in the user's account settings for running. Updates to this field are currently not supported. Values: `STRIDE_LENGTH_TYPE_UNSPECIFIED`: Stride length type is not specified.; `STRIDE_LENGTH_TYPE_DEFAULT`: Stride length type is computed based on the user's… */
		strideLengthRunningType?:
			| 'STRIDE_LENGTH_TYPE_UNSPECIFIED'
			| 'STRIDE_LENGTH_TYPE_DEFAULT'
			| 'STRIDE_LENGTH_TYPE_MANUAL'
			| 'STRIDE_LENGTH_TYPE_AUTO';
		/** Optional. True if the user's stride length is determined automatically. Updates to this field are currently not supported. */
		autoStrideEnabled?: boolean;
		/** Optional. The stride length type defined in the user's account settings for walking. Updates to this field are currently not supported. Values: `STRIDE_LENGTH_TYPE_UNSPECIFIED`: Stride length type is not specified.; `STRIDE_LENGTH_TYPE_DEFAULT`: Stride length type is computed based on the user's… */
		strideLengthWalkingType?:
			| 'STRIDE_LENGTH_TYPE_UNSPECIFIED'
			| 'STRIDE_LENGTH_TYPE_DEFAULT'
			| 'STRIDE_LENGTH_TYPE_MANUAL'
			| 'STRIDE_LENGTH_TYPE_AUTO';
		/** Optional. The measurement unit defined in the user's account settings. Values: `WEIGHT_UNIT_UNSPECIFIED`: Weight unit is not specified. Not supported when updating settings.; `WEIGHT_UNIT_POUNDS`: Weight unit is pounds.; `WEIGHT_UNIT_STONE`: Weight unit is stones.; `WEIGHT_UNIT_KILOGRAMS`:… */
		weightUnit?:
			| 'WEIGHT_UNIT_UNSPECIFIED'
			| 'WEIGHT_UNIT_POUNDS'
			| 'WEIGHT_UNIT_STONE'
			| 'WEIGHT_UNIT_KILOGRAMS';
		/** Optional. The user's timezone offset relative to UTC. Updates to this field are currently not supported. */
		utcOffset?: string;
		/** Optional. The measurement unit defined in the user's account settings. Values: `HEIGHT_UNIT_UNSPECIFIED`: Height unit is not specified. Not supported when updating settings.; `HEIGHT_UNIT_INCHES`: Height unit is inches.; `HEIGHT_UNIT_CENTIMETERS`: Height unit is cm.. */
		heightUnit?:
			| 'HEIGHT_UNIT_UNSPECIFIED'
			| 'HEIGHT_UNIT_INCHES'
			| 'HEIGHT_UNIT_CENTIMETERS';
		/** Optional. The measurement unit defined in the user's account settings. Values: `DISTANCE_UNIT_UNSPECIFIED`: Distance unit is not specified. Not supported when updating settings.; `DISTANCE_UNIT_MILES`: Distance unit is miles.; `DISTANCE_UNIT_KILOMETERS`: Distance unit is kilometers.. */
		distanceUnit?:
			| 'DISTANCE_UNIT_UNSPECIFIED'
			| 'DISTANCE_UNIT_MILES'
			| 'DISTANCE_UNIT_KILOMETERS';
		/** Identifier. The resource name of this Settings resource. Format: `users/{user}/settings` Example: `users/1234567890/settings` or `users/me/settings` The {user} ID is a system-generated Google Health API user ID, a string of 1-63 characters consisting of lowercase and uppercase letters, numbers,… */
		name?: string;
		/** Optional. The measurement unit defined in the user's account settings. Values: `WATER_UNIT_UNSPECIFIED`: Water unit is not specified. Not supported when updating settings.; `WATER_UNIT_ML`: Water unit is milliliters.; `WATER_UNIT_FL_OZ`: Water unit is fluid ounces.; `WATER_UNIT_CUP`: Water unit… */
		waterUnit?:
			| 'WATER_UNIT_UNSPECIFIED'
			| 'WATER_UNIT_ML'
			| 'WATER_UNIT_FL_OZ'
			| 'WATER_UNIT_CUP';
		/** Optional. The locale defined in the user's account settings. Updates to this field are currently not supported. */
		languageLocale?: string;
		/** Optional. The measurement unit defined in the user's account settings. Values: `TEMPERATURE_UNIT_UNSPECIFIED`: Temperature unit is not specified. Not supported when updating settings.; `TEMPERATURE_UNIT_CELSIUS`: Temperature unit is Celsius.; `TEMPERATURE_UNIT_FAHRENHEIT`: Temperature unit is… */
		temperatureUnit?:
			| 'TEMPERATURE_UNIT_UNSPECIFIED'
			| 'TEMPERATURE_UNIT_CELSIUS'
			| 'TEMPERATURE_UNIT_FAHRENHEIT';
	};
	'profile.get': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
	};
	'profile.update': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
		/** Optional. The list of fields to be updated. */
		updateMask?: string;
		/** Optional. The user's user configured running stride length, in millimeters. The user must consent to the following access scope to access this field: - `https://www.googleapis.com/auth/googlehealth.activity_and_fitness.readonly` */
		userConfiguredRunningStrideLengthMm?: number;
		/** Optional. The age in years based on the user's birth date. Updates to this field are currently not supported. */
		age?: number;
		/** Identifier. The resource name of this Profile resource. Format: `users/{user}/profile` Example: `users/1234567890/profile` or `users/me/profile` The {user} ID is a system-generated Google Health API user ID, a string of 1-63 characters consisting of lowercase and uppercase letters, numbers, and… */
		name?: string;
		/** Optional. The user's user configured walking stride length, in millimeters. The user must consent to the following access scope to access this field: - `https://www.googleapis.com/auth/googlehealth.activity_and_fitness.readonly` */
		userConfiguredWalkingStrideLengthMm?: number;
	};
	'irnProfile.get': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
	};
	'identity.get': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
	};
	'dataPoints.exportTcx': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
		/** The data type, in kebab case (`steps`, `heart-rate`, `body-fat`). Which operations a type supports is listed at https://developers.google.com/health/data-types: get, update and deleteMany need an identifiable type (one with records, such as `exercise`, `sleep`, `weight`, `body-fat`), and rollUp… */
		dataType:
			| 'active-energy-burned'
			| 'active-minutes'
			| 'active-zone-minutes'
			| 'activity-level'
			| 'altitude'
			| 'blood-glucose'
			| 'body-fat'
			| 'calories-in-heart-rate-zone'
			| 'core-body-temperature'
			| 'daily-heart-rate-variability'
			| 'daily-heart-rate-zones'
			| 'daily-oxygen-saturation'
			| 'daily-respiratory-rate'
			| 'daily-resting-heart-rate'
			| 'daily-sleep-temperature-derivations'
			| 'daily-vo2-max'
			| 'distance'
			| 'electrocardiogram'
			| 'exercise'
			| 'floors'
			| 'food'
			| 'food-measurement-unit'
			| 'heart-rate'
			| 'heart-rate-notification'
			| 'heart-rate-variability'
			| 'height'
			| 'hydration-log'
			| 'irregular-rhythm-notification'
			| 'menstrual-period'
			| 'mindfulness-session'
			| 'moods'
			| 'nutrition-log'
			| 'ovulation-test'
			| 'oxygen-saturation'
			| 'respiratory-rate-sleep-summary'
			| 'run-vo2-max'
			| 'running-vertical-oscillation'
			| 'sedentary-period'
			| 'skin-temperature-sensors'
			| 'sleep'
			| 'speed'
			| 'step-cadence'
			| 'steps'
			| 'stride-length'
			| 'swim-lengths-data'
			| 'symptoms'
			| 'time-in-heart-rate-zone'
			| 'total-calories'
			| 'vo2-max'
			| 'weight';
		/** The data point id (an exercise id for `exercise`), the last segment of the data point `name`. */
		dataPointId: string;
		/** Optional. Indicates whether to include the TCX data points when the GPS data is not available. If not specified, defaults to `false` and partial data will not be included. */
		partialData?: boolean;
	};
	'dataPoints.list': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
		/** The data type, in kebab case (`steps`, `heart-rate`, `body-fat`). Which operations a type supports is listed at https://developers.google.com/health/data-types: get, update and deleteMany need an identifiable type (one with records, such as `exercise`, `sleep`, `weight`, `body-fat`), and rollUp… */
		dataType:
			| 'active-energy-burned'
			| 'active-minutes'
			| 'active-zone-minutes'
			| 'activity-level'
			| 'altitude'
			| 'blood-glucose'
			| 'body-fat'
			| 'calories-in-heart-rate-zone'
			| 'core-body-temperature'
			| 'daily-heart-rate-variability'
			| 'daily-heart-rate-zones'
			| 'daily-oxygen-saturation'
			| 'daily-respiratory-rate'
			| 'daily-resting-heart-rate'
			| 'daily-sleep-temperature-derivations'
			| 'daily-vo2-max'
			| 'distance'
			| 'electrocardiogram'
			| 'exercise'
			| 'floors'
			| 'food'
			| 'food-measurement-unit'
			| 'heart-rate'
			| 'heart-rate-notification'
			| 'heart-rate-variability'
			| 'height'
			| 'hydration-log'
			| 'irregular-rhythm-notification'
			| 'menstrual-period'
			| 'mindfulness-session'
			| 'moods'
			| 'nutrition-log'
			| 'ovulation-test'
			| 'oxygen-saturation'
			| 'respiratory-rate-sleep-summary'
			| 'run-vo2-max'
			| 'running-vertical-oscillation'
			| 'sedentary-period'
			| 'skin-temperature-sensors'
			| 'sleep'
			| 'speed'
			| 'step-cadence'
			| 'steps'
			| 'stride-length'
			| 'swim-lengths-data'
			| 'symptoms'
			| 'time-in-heart-rate-zone'
			| 'total-calories'
			| 'vo2-max'
			| 'weight';
		/** Optional. The data source family name to filter by. If empty, data points from all available data sources will be returned. Format: `users/{user}/dataSourceFamilies/{data_source_family}` The `{user}` can be either the alias `me` or the authenticated user's numeric Health User ID, retrieved via… */
		dataSourceFamily?: string;
		/** Optional. Filter expression following https://google.aip.dev/160. A time range (either physical or civil) can be specified. The supported filter fields are: - Interval start time: - Pattern: `{interval_data_type}.interval.start_time` - Supported comparison operators: `>=`, `=… */
		filter?: string;
		/** Optional. The `next_page_token` from a previous request, if any. */
		pageToken?: string;
		/** Optional. The maximum number of data points to return. If unspecified, at most 1440 data points will be returned. The maximum page size is 10000; values above that will be truncated accordingly. For `exercise` and `sleep` the default page size is 25. The maximum page size for `exercise` and… */
		pageSize?: number;
	};
	'dataPoints.create': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
		/** The data type, in kebab case (`steps`, `heart-rate`, `body-fat`). Which operations a type supports is listed at https://developers.google.com/health/data-types: get, update and deleteMany need an identifiable type (one with records, such as `exercise`, `sleep`, `weight`, `body-fat`), and rollUp… */
		dataType:
			| 'active-energy-burned'
			| 'active-minutes'
			| 'active-zone-minutes'
			| 'activity-level'
			| 'altitude'
			| 'blood-glucose'
			| 'body-fat'
			| 'calories-in-heart-rate-zone'
			| 'core-body-temperature'
			| 'daily-heart-rate-variability'
			| 'daily-heart-rate-zones'
			| 'daily-oxygen-saturation'
			| 'daily-respiratory-rate'
			| 'daily-resting-heart-rate'
			| 'daily-sleep-temperature-derivations'
			| 'daily-vo2-max'
			| 'distance'
			| 'electrocardiogram'
			| 'exercise'
			| 'floors'
			| 'food'
			| 'food-measurement-unit'
			| 'heart-rate'
			| 'heart-rate-notification'
			| 'heart-rate-variability'
			| 'height'
			| 'hydration-log'
			| 'irregular-rhythm-notification'
			| 'menstrual-period'
			| 'mindfulness-session'
			| 'moods'
			| 'nutrition-log'
			| 'ovulation-test'
			| 'oxygen-saturation'
			| 'respiratory-rate-sleep-summary'
			| 'run-vo2-max'
			| 'running-vertical-oscillation'
			| 'sedentary-period'
			| 'skin-temperature-sensors'
			| 'sleep'
			| 'speed'
			| 'step-cadence'
			| 'steps'
			| 'stride-length'
			| 'swim-lengths-data'
			| 'symptoms'
			| 'time-in-heart-rate-zone'
			| 'total-calories'
			| 'vo2-max'
			| 'weight';
		/** Optional. Data for points in the `steps` interval data type collection. */
		steps?: FitbitStepsInput;
		/** Optional. Data for points in the `daily-sleep-temperature-derivations` daily data type collection. */
		dailySleepTemperatureDerivations?: FitbitDailySleepTemperatureDerivationsInput;
		/** Optional. Data for points in the `active-minutes` interval data type collection. */
		activeMinutes?: FitbitActiveMinutesInput;
		/** Optional. Data for points in the `menstrual-period` interval data type collection. */
		menstrualPeriod?: FitbitMenstrualPeriodInput;
		/** Optional. Data for points in the `distance` interval data type collection. */
		distance?: FitbitDistanceInput;
		/** Optional. The food details. */
		food?: FitbitFoodInput;
		/** Optional. Data for points in the `core-body-temperature` sample data type collection. */
		coreBodyTemperature?: FitbitCoreBodyTemperatureInput;
		/** Optional. Data for points in the `daily-resting-heart-rate` daily data type collection. */
		dailyRestingHeartRate?: FitbitDailyRestingHeartRateInput;
		/** Optional. Data for points in the `floors` interval data type collection. */
		floors?: FitbitFloorsInput;
		/** Optional. Data for points in the `daily-oxygen-saturation` daily data type collection. */
		dailyOxygenSaturation?: FitbitDailyOxygenSaturationInput;
		/** Optional. Data for points in the `heart-rate` sample data type collection. */
		heartRate?: FitbitHeartRateInput;
		/** Optional. Data for points in the `active-zone-minutes` interval data type collection, measured in minutes. */
		activeZoneMinutes?: FitbitActiveZoneMinutesInput;
		/** Optional. Data for points in the `body-fat` sample data type collection. */
		bodyFat?: FitbitBodyFatInput;
		/** Optional. Data for points in the `exercise` session data type collection. */
		exercise?: FitbitExerciseInput;
		/** Optional. Data for points in the `oxygen-saturation` sample data type collection. */
		oxygenSaturation?: FitbitOxygenSaturationInput;
		/** Optional. Data for points in the `hydration-log` session data type collection. */
		hydrationLog?: FitbitHydrationLogInput;
		/** Optional. Data for points in the `daily-heart-rate-variability` daily data type collection. */
		dailyHeartRateVariability?: FitbitDailyHeartRateVariabilityInput;
		/** Optional. Data for points in the `swim-lengths-data` interval data type collection. */
		swimLengthsData?: FitbitSwimLengthsDataInput;
		/** Optional. Data for points in the `moods` sample data type collection. */
		moods?: FitbitMoodsInput;
		/** Optional. Data for points in the `weight` sample data type collection. */
		weight?: FitbitWeightInput;
		/** Optional. Data for points in the `nutrition-log` session data type collection. */
		nutritionLog?: FitbitNutritionLogInput;
		/** Optional. Data for points in the `ovulation-test` sample data type collection. */
		ovulationTest?: FitbitOvulationTestInput;
		/** Optional. Data for points in the `heart-rate-variability` sample data type collection. */
		heartRateVariability?: FitbitHeartRateVariabilityInput;
		/** Identifier. Data point name, only supported for the subset of identifiable data types. For the majority of the data types, individual data points do not need to be identified and this field would be empty. Format: `users/{user}/dataTypes/{data_type}/dataPoints/{data_point}` ## Examples: ##… */
		name?: string;
		/** Optional. Data for points in the `active-energy-burned` interval data type collection. */
		activeEnergyBurned?: FitbitActiveEnergyBurnedInput;
		/** Optional. Data for points in the `daily-respiratory-rate` daily data type collection. */
		dailyRespiratoryRate?: FitbitDailyRespiratoryRateInput;
		/** Optional. Data for points in the `blood-glucose` sample data type collection. */
		bloodGlucose?: FitbitBloodGlucoseInput;
		/** Optional. Data for points in the `daily-heart-rate-zones` daily data type collection. */
		dailyHeartRateZones?: FitbitDailyHeartRateZonesInput;
		/** Optional. Data for points in the `run-vo2-max` sample data type collection. */
		runVo2Max?: FitbitRunVO2MaxInput;
		/** Optional. Data for points in the `sleep` session data type collection. */
		sleep?: FitbitSleepInput;
		/** Optional. Data for points in the `vo2-max` sample data type collection. */
		vo2Max?: FitbitVO2MaxInput;
		/** Optional. Data for points in the `height` sample data type collection. */
		height?: FitbitHeightInput;
		/** Optional. The food measurement unit details. */
		foodMeasurementUnit?: FitbitFoodMeasurementUnitInput;
		/** Optional. Data for points in the `daily-vo2-max` daily data type collection. */
		dailyVo2Max?: FitbitDailyVO2MaxInput;
		/** Optional. Data for points in the `electrocardiogram` session data type collection. */
		electrocardiogram?: FitbitElectrocardiogramInput;
		/** Optional. Data for points in the `irregular-rhythm-notification` session data type collection. */
		irregularRhythmNotification?: FitbitIrregularRhythmNotificationInput;
		/** Optional. Data for points in the `respiratory-rate-sleep-summary` sample data type collection. */
		respiratoryRateSleepSummary?: FitbitRespiratoryRateSleepSummaryInput;
		/** Optional. Data for points in the `time-in-heart-rate-zone` interval data type collection. */
		timeInHeartRateZone?: FitbitTimeInHeartRateZoneInput;
		/** Optional. Data for points in the `sedentary-period` interval data type collection. */
		sedentaryPeriod?: FitbitSedentaryPeriodInput;
		/** Optional. Data for points in the `basal-energy-burned` interval data type collection. */
		basalEnergyBurned?: FitbitBasalEnergyBurnedInput;
		/** Optional. Data for points in the `activity-level` daily data type collection. */
		activityLevel?: FitbitActivityLevelInput;
		/** Optional. Data for points in the `altitude` interval data type collection. */
		altitude?: FitbitAltitudeInput;
		/** Optional. Data for points in the `symptoms` sample data type collection. */
		symptoms?: FitbitSymptomsInput;
		/** Optional. Data source information for the metric */
		dataSource?: FitbitDataSourceInput;
	};
	'dataPoints.reconcile': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
		/** The data type, in kebab case (`steps`, `heart-rate`, `body-fat`). Which operations a type supports is listed at https://developers.google.com/health/data-types: get, update and deleteMany need an identifiable type (one with records, such as `exercise`, `sleep`, `weight`, `body-fat`), and rollUp… */
		dataType:
			| 'active-energy-burned'
			| 'active-minutes'
			| 'active-zone-minutes'
			| 'activity-level'
			| 'altitude'
			| 'blood-glucose'
			| 'body-fat'
			| 'calories-in-heart-rate-zone'
			| 'core-body-temperature'
			| 'daily-heart-rate-variability'
			| 'daily-heart-rate-zones'
			| 'daily-oxygen-saturation'
			| 'daily-respiratory-rate'
			| 'daily-resting-heart-rate'
			| 'daily-sleep-temperature-derivations'
			| 'daily-vo2-max'
			| 'distance'
			| 'electrocardiogram'
			| 'exercise'
			| 'floors'
			| 'food'
			| 'food-measurement-unit'
			| 'heart-rate'
			| 'heart-rate-notification'
			| 'heart-rate-variability'
			| 'height'
			| 'hydration-log'
			| 'irregular-rhythm-notification'
			| 'menstrual-period'
			| 'mindfulness-session'
			| 'moods'
			| 'nutrition-log'
			| 'ovulation-test'
			| 'oxygen-saturation'
			| 'respiratory-rate-sleep-summary'
			| 'run-vo2-max'
			| 'running-vertical-oscillation'
			| 'sedentary-period'
			| 'skin-temperature-sensors'
			| 'sleep'
			| 'speed'
			| 'step-cadence'
			| 'steps'
			| 'stride-length'
			| 'swim-lengths-data'
			| 'symptoms'
			| 'time-in-heart-rate-zone'
			| 'total-calories'
			| 'vo2-max'
			| 'weight';
		/** Optional. Filter expression based on https://aip.dev/160. A time range, either physical or civil, can be specified. See the ListDataPointsRequest.filter for the supported fields and syntax. */
		filter?: string;
		/** Optional. The data source family name to reconcile. If empty, data points from all data sources will be reconciled. Format: `users/{user}/dataSourceFamilies/{data_source_family}` The `{user}` can be either the alias `me` or the authenticated user's numeric Health User ID, retrieved via… */
		dataSourceFamily?: string;
		/** Optional. The `next_page_token` from a previous request, if any. */
		pageToken?: string;
		/** Optional. The maximum number of data points to return. If unspecified, at most 1440 data points will be returned. The maximum page size is 10000; values above that will be truncated accordingly. For `exercise` and `sleep` the default page size is 25. The maximum page size for `exercise` and… */
		pageSize?: number;
	};
	'dataPoints.dailyRollUp': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
		/** The data type, in kebab case (`steps`, `heart-rate`, `body-fat`). Which operations a type supports is listed at https://developers.google.com/health/data-types: get, update and deleteMany need an identifiable type (one with records, such as `exercise`, `sleep`, `weight`, `body-fat`), and rollUp… */
		dataType:
			| 'active-energy-burned'
			| 'active-minutes'
			| 'active-zone-minutes'
			| 'activity-level'
			| 'altitude'
			| 'blood-glucose'
			| 'body-fat'
			| 'calories-in-heart-rate-zone'
			| 'core-body-temperature'
			| 'daily-heart-rate-variability'
			| 'daily-heart-rate-zones'
			| 'daily-oxygen-saturation'
			| 'daily-respiratory-rate'
			| 'daily-resting-heart-rate'
			| 'daily-sleep-temperature-derivations'
			| 'daily-vo2-max'
			| 'distance'
			| 'electrocardiogram'
			| 'exercise'
			| 'floors'
			| 'food'
			| 'food-measurement-unit'
			| 'heart-rate'
			| 'heart-rate-notification'
			| 'heart-rate-variability'
			| 'height'
			| 'hydration-log'
			| 'irregular-rhythm-notification'
			| 'menstrual-period'
			| 'mindfulness-session'
			| 'moods'
			| 'nutrition-log'
			| 'ovulation-test'
			| 'oxygen-saturation'
			| 'respiratory-rate-sleep-summary'
			| 'run-vo2-max'
			| 'running-vertical-oscillation'
			| 'sedentary-period'
			| 'skin-temperature-sensors'
			| 'sleep'
			| 'speed'
			| 'step-cadence'
			| 'steps'
			| 'stride-length'
			| 'swim-lengths-data'
			| 'symptoms'
			| 'time-in-heart-rate-zone'
			| 'total-calories'
			| 'vo2-max'
			| 'weight';
		/** Optional. The next_page_token from a previous request, if any. All other request fields need to be the same as in the initial request when the page token is specified. */
		pageToken?: string;
		/** Optional. The data source family name to roll up. If empty, data points from all available data sources will be rolled up. Format: `users/{user}/dataSourceFamilies/{data_source_family}` The `{user}` can be either the alias `me` or the authenticated user's numeric Health User ID, retrieved via… */
		dataSourceFamily?: string;
		/** Optional. Aggregation window size, in number of days. Defaults to 1 if not specified. If the requested range is not an exact multiple of `window_size_days`, the final bucket chronologically will be truncated at the upper endpoint of the range and will cover a duration shorter than… */
		windowSizeDays?: number;
		/** Optional. The maximum number of data points to return. If unspecified, at most `90` data points will be returned. The maximum page size is `90`. For `calories-in-heart-rate-zone`, `heart-rate`, `active-minutes`, and `total-calories`, the default and maximum page size is `14`. */
		pageSize?: number;
		/** Required. Closed-open range of data points that will be rolled up. The start time must be aligned with the aggregation window. The maximum range for `calories-in-heart-rate-zone`, `heart-rate`, `active-minutes` and `total-calories` is 14 days. The maximum range for all other data types is 90 days. */
		range?: FitbitCivilTimeIntervalInput;
	};
	'dataPoints.rollUp': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
		/** The data type, in kebab case (`steps`, `heart-rate`, `body-fat`). Which operations a type supports is listed at https://developers.google.com/health/data-types: get, update and deleteMany need an identifiable type (one with records, such as `exercise`, `sleep`, `weight`, `body-fat`), and rollUp… */
		dataType:
			| 'active-energy-burned'
			| 'active-minutes'
			| 'active-zone-minutes'
			| 'activity-level'
			| 'altitude'
			| 'blood-glucose'
			| 'body-fat'
			| 'calories-in-heart-rate-zone'
			| 'core-body-temperature'
			| 'daily-heart-rate-variability'
			| 'daily-heart-rate-zones'
			| 'daily-oxygen-saturation'
			| 'daily-respiratory-rate'
			| 'daily-resting-heart-rate'
			| 'daily-sleep-temperature-derivations'
			| 'daily-vo2-max'
			| 'distance'
			| 'electrocardiogram'
			| 'exercise'
			| 'floors'
			| 'food'
			| 'food-measurement-unit'
			| 'heart-rate'
			| 'heart-rate-notification'
			| 'heart-rate-variability'
			| 'height'
			| 'hydration-log'
			| 'irregular-rhythm-notification'
			| 'menstrual-period'
			| 'mindfulness-session'
			| 'moods'
			| 'nutrition-log'
			| 'ovulation-test'
			| 'oxygen-saturation'
			| 'respiratory-rate-sleep-summary'
			| 'run-vo2-max'
			| 'running-vertical-oscillation'
			| 'sedentary-period'
			| 'skin-temperature-sensors'
			| 'sleep'
			| 'speed'
			| 'step-cadence'
			| 'steps'
			| 'stride-length'
			| 'swim-lengths-data'
			| 'symptoms'
			| 'time-in-heart-rate-zone'
			| 'total-calories'
			| 'vo2-max'
			| 'weight';
		/** Optional. The data source family name to roll up. If empty, data points from all available data sources will be rolled up. Format: `users/{user}/dataSourceFamilies/{data_source_family}` The `{user}` can be either the alias `me` or the authenticated user's numeric Health User ID, retrieved via… */
		dataSourceFamily?: string;
		/** Optional. The next_page_token from a previous request, if any. All other request fields need to be the same as in the initial request when the page token is specified. */
		pageToken?: string;
		/** Optional. The maximum number of data points to return. If unspecified, at most 1440 data points will be returned. The maximum page size is 10000; values above that will be truncated accordingly. */
		pageSize?: number;
		/** Required. Closed-open range of data points that will be rolled up. The maximum range for `calories-in-heart-rate-zone`, `heart-rate`, `active-minutes` and `total-calories` is 14 days. The maximum range for all other data types is 90 days. */
		range?: FitbitIntervalInput;
		/** Required. The size of the time window to group data points into before applying the aggregation functions. Must be at least 1 second. If the requested range is not an exact multiple of `window_size`, the final bucket chronologically will be truncated at the upper endpoint of the range and will… */
		windowSize?: string;
	};
	'dataPoints.get': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
		/** The data type, in kebab case (`steps`, `heart-rate`, `body-fat`). Which operations a type supports is listed at https://developers.google.com/health/data-types: get, update and deleteMany need an identifiable type (one with records, such as `exercise`, `sleep`, `weight`, `body-fat`), and rollUp… */
		dataType:
			| 'active-energy-burned'
			| 'active-minutes'
			| 'active-zone-minutes'
			| 'activity-level'
			| 'altitude'
			| 'blood-glucose'
			| 'body-fat'
			| 'calories-in-heart-rate-zone'
			| 'core-body-temperature'
			| 'daily-heart-rate-variability'
			| 'daily-heart-rate-zones'
			| 'daily-oxygen-saturation'
			| 'daily-respiratory-rate'
			| 'daily-resting-heart-rate'
			| 'daily-sleep-temperature-derivations'
			| 'daily-vo2-max'
			| 'distance'
			| 'electrocardiogram'
			| 'exercise'
			| 'floors'
			| 'food'
			| 'food-measurement-unit'
			| 'heart-rate'
			| 'heart-rate-notification'
			| 'heart-rate-variability'
			| 'height'
			| 'hydration-log'
			| 'irregular-rhythm-notification'
			| 'menstrual-period'
			| 'mindfulness-session'
			| 'moods'
			| 'nutrition-log'
			| 'ovulation-test'
			| 'oxygen-saturation'
			| 'respiratory-rate-sleep-summary'
			| 'run-vo2-max'
			| 'running-vertical-oscillation'
			| 'sedentary-period'
			| 'skin-temperature-sensors'
			| 'sleep'
			| 'speed'
			| 'step-cadence'
			| 'steps'
			| 'stride-length'
			| 'swim-lengths-data'
			| 'symptoms'
			| 'time-in-heart-rate-zone'
			| 'total-calories'
			| 'vo2-max'
			| 'weight';
		/** The data point id (an exercise id for `exercise`), the last segment of the data point `name`. */
		dataPointId: string;
	};
	'dataPoints.update': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
		/** The data type, in kebab case (`steps`, `heart-rate`, `body-fat`). Which operations a type supports is listed at https://developers.google.com/health/data-types: get, update and deleteMany need an identifiable type (one with records, such as `exercise`, `sleep`, `weight`, `body-fat`), and rollUp… */
		dataType:
			| 'active-energy-burned'
			| 'active-minutes'
			| 'active-zone-minutes'
			| 'activity-level'
			| 'altitude'
			| 'blood-glucose'
			| 'body-fat'
			| 'calories-in-heart-rate-zone'
			| 'core-body-temperature'
			| 'daily-heart-rate-variability'
			| 'daily-heart-rate-zones'
			| 'daily-oxygen-saturation'
			| 'daily-respiratory-rate'
			| 'daily-resting-heart-rate'
			| 'daily-sleep-temperature-derivations'
			| 'daily-vo2-max'
			| 'distance'
			| 'electrocardiogram'
			| 'exercise'
			| 'floors'
			| 'food'
			| 'food-measurement-unit'
			| 'heart-rate'
			| 'heart-rate-notification'
			| 'heart-rate-variability'
			| 'height'
			| 'hydration-log'
			| 'irregular-rhythm-notification'
			| 'menstrual-period'
			| 'mindfulness-session'
			| 'moods'
			| 'nutrition-log'
			| 'ovulation-test'
			| 'oxygen-saturation'
			| 'respiratory-rate-sleep-summary'
			| 'run-vo2-max'
			| 'running-vertical-oscillation'
			| 'sedentary-period'
			| 'skin-temperature-sensors'
			| 'sleep'
			| 'speed'
			| 'step-cadence'
			| 'steps'
			| 'stride-length'
			| 'swim-lengths-data'
			| 'symptoms'
			| 'time-in-heart-rate-zone'
			| 'total-calories'
			| 'vo2-max'
			| 'weight';
		/** The data point id (an exercise id for `exercise`), the last segment of the data point `name`. */
		dataPointId: string;
		/** Optional. Data for points in the `steps` interval data type collection. */
		steps?: FitbitStepsInput;
		/** Optional. Data for points in the `daily-sleep-temperature-derivations` daily data type collection. */
		dailySleepTemperatureDerivations?: FitbitDailySleepTemperatureDerivationsInput;
		/** Optional. Data for points in the `active-minutes` interval data type collection. */
		activeMinutes?: FitbitActiveMinutesInput;
		/** Optional. Data for points in the `menstrual-period` interval data type collection. */
		menstrualPeriod?: FitbitMenstrualPeriodInput;
		/** Optional. Data for points in the `distance` interval data type collection. */
		distance?: FitbitDistanceInput;
		/** Optional. The food details. */
		food?: FitbitFoodInput;
		/** Optional. Data for points in the `core-body-temperature` sample data type collection. */
		coreBodyTemperature?: FitbitCoreBodyTemperatureInput;
		/** Optional. Data for points in the `daily-resting-heart-rate` daily data type collection. */
		dailyRestingHeartRate?: FitbitDailyRestingHeartRateInput;
		/** Optional. Data for points in the `floors` interval data type collection. */
		floors?: FitbitFloorsInput;
		/** Optional. Data for points in the `daily-oxygen-saturation` daily data type collection. */
		dailyOxygenSaturation?: FitbitDailyOxygenSaturationInput;
		/** Optional. Data for points in the `heart-rate` sample data type collection. */
		heartRate?: FitbitHeartRateInput;
		/** Optional. Data for points in the `active-zone-minutes` interval data type collection, measured in minutes. */
		activeZoneMinutes?: FitbitActiveZoneMinutesInput;
		/** Optional. Data for points in the `body-fat` sample data type collection. */
		bodyFat?: FitbitBodyFatInput;
		/** Optional. Data for points in the `exercise` session data type collection. */
		exercise?: FitbitExerciseInput;
		/** Optional. Data for points in the `oxygen-saturation` sample data type collection. */
		oxygenSaturation?: FitbitOxygenSaturationInput;
		/** Optional. Data for points in the `hydration-log` session data type collection. */
		hydrationLog?: FitbitHydrationLogInput;
		/** Optional. Data for points in the `daily-heart-rate-variability` daily data type collection. */
		dailyHeartRateVariability?: FitbitDailyHeartRateVariabilityInput;
		/** Optional. Data for points in the `swim-lengths-data` interval data type collection. */
		swimLengthsData?: FitbitSwimLengthsDataInput;
		/** Optional. Data for points in the `moods` sample data type collection. */
		moods?: FitbitMoodsInput;
		/** Optional. Data for points in the `weight` sample data type collection. */
		weight?: FitbitWeightInput;
		/** Optional. Data for points in the `nutrition-log` session data type collection. */
		nutritionLog?: FitbitNutritionLogInput;
		/** Optional. Data for points in the `ovulation-test` sample data type collection. */
		ovulationTest?: FitbitOvulationTestInput;
		/** Optional. Data for points in the `heart-rate-variability` sample data type collection. */
		heartRateVariability?: FitbitHeartRateVariabilityInput;
		/** Identifier. Data point name, only supported for the subset of identifiable data types. For the majority of the data types, individual data points do not need to be identified and this field would be empty. Format: `users/{user}/dataTypes/{data_type}/dataPoints/{data_point}` ## Examples: ##… */
		name?: string;
		/** Optional. Data for points in the `active-energy-burned` interval data type collection. */
		activeEnergyBurned?: FitbitActiveEnergyBurnedInput;
		/** Optional. Data for points in the `daily-respiratory-rate` daily data type collection. */
		dailyRespiratoryRate?: FitbitDailyRespiratoryRateInput;
		/** Optional. Data for points in the `blood-glucose` sample data type collection. */
		bloodGlucose?: FitbitBloodGlucoseInput;
		/** Optional. Data for points in the `daily-heart-rate-zones` daily data type collection. */
		dailyHeartRateZones?: FitbitDailyHeartRateZonesInput;
		/** Optional. Data for points in the `run-vo2-max` sample data type collection. */
		runVo2Max?: FitbitRunVO2MaxInput;
		/** Optional. Data for points in the `sleep` session data type collection. */
		sleep?: FitbitSleepInput;
		/** Optional. Data for points in the `vo2-max` sample data type collection. */
		vo2Max?: FitbitVO2MaxInput;
		/** Optional. Data for points in the `height` sample data type collection. */
		height?: FitbitHeightInput;
		/** Optional. The food measurement unit details. */
		foodMeasurementUnit?: FitbitFoodMeasurementUnitInput;
		/** Optional. Data for points in the `daily-vo2-max` daily data type collection. */
		dailyVo2Max?: FitbitDailyVO2MaxInput;
		/** Optional. Data for points in the `electrocardiogram` session data type collection. */
		electrocardiogram?: FitbitElectrocardiogramInput;
		/** Optional. Data for points in the `irregular-rhythm-notification` session data type collection. */
		irregularRhythmNotification?: FitbitIrregularRhythmNotificationInput;
		/** Optional. Data for points in the `respiratory-rate-sleep-summary` sample data type collection. */
		respiratoryRateSleepSummary?: FitbitRespiratoryRateSleepSummaryInput;
		/** Optional. Data for points in the `time-in-heart-rate-zone` interval data type collection. */
		timeInHeartRateZone?: FitbitTimeInHeartRateZoneInput;
		/** Optional. Data for points in the `sedentary-period` interval data type collection. */
		sedentaryPeriod?: FitbitSedentaryPeriodInput;
		/** Optional. Data for points in the `basal-energy-burned` interval data type collection. */
		basalEnergyBurned?: FitbitBasalEnergyBurnedInput;
		/** Optional. Data for points in the `activity-level` daily data type collection. */
		activityLevel?: FitbitActivityLevelInput;
		/** Optional. Data for points in the `altitude` interval data type collection. */
		altitude?: FitbitAltitudeInput;
		/** Optional. Data for points in the `symptoms` sample data type collection. */
		symptoms?: FitbitSymptomsInput;
		/** Optional. Data source information for the metric */
		dataSource?: FitbitDataSourceInput;
	};
	'dataPoints.deleteMany': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
		/** The data type, in kebab case (`steps`, `heart-rate`, `body-fat`). Which operations a type supports is listed at https://developers.google.com/health/data-types: get, update and deleteMany need an identifiable type (one with records, such as `exercise`, `sleep`, `weight`, `body-fat`), and rollUp… */
		dataType:
			| 'active-energy-burned'
			| 'active-minutes'
			| 'active-zone-minutes'
			| 'activity-level'
			| 'altitude'
			| 'blood-glucose'
			| 'body-fat'
			| 'calories-in-heart-rate-zone'
			| 'core-body-temperature'
			| 'daily-heart-rate-variability'
			| 'daily-heart-rate-zones'
			| 'daily-oxygen-saturation'
			| 'daily-respiratory-rate'
			| 'daily-resting-heart-rate'
			| 'daily-sleep-temperature-derivations'
			| 'daily-vo2-max'
			| 'distance'
			| 'electrocardiogram'
			| 'exercise'
			| 'floors'
			| 'food'
			| 'food-measurement-unit'
			| 'heart-rate'
			| 'heart-rate-notification'
			| 'heart-rate-variability'
			| 'height'
			| 'hydration-log'
			| 'irregular-rhythm-notification'
			| 'menstrual-period'
			| 'mindfulness-session'
			| 'moods'
			| 'nutrition-log'
			| 'ovulation-test'
			| 'oxygen-saturation'
			| 'respiratory-rate-sleep-summary'
			| 'run-vo2-max'
			| 'running-vertical-oscillation'
			| 'sedentary-period'
			| 'skin-temperature-sensors'
			| 'sleep'
			| 'speed'
			| 'step-cadence'
			| 'steps'
			| 'stride-length'
			| 'swim-lengths-data'
			| 'symptoms'
			| 'time-in-heart-rate-zone'
			| 'total-calories'
			| 'vo2-max'
			| 'weight';
		/** Required. The names of the DataPoints to delete. A maximum of 10000 data points can be deleted in a single request. */
		names: Array<string>;
	};
	'pairedDevices.get': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
		/** The paired device id, the last segment of its `name` (`users/me/pairedDevices/123456`). */
		deviceId: string;
	};
	'pairedDevices.list': {
		/** `me` for the signed-in user, or their numeric Health User ID from `identity.get`. */
		user: string;
		/** Optional. The maximum number of devices to return. The service may return fewer than this value. If unspecified, at most 5 devices will be returned. The maximum value is 100. values above 100 will be coerced to 100. */
		pageSize?: number;
		/** Optional. A page token, received from a previous `ListPairedDevices` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListPairedDevices` must match the call that provided the page token. */
		pageToken?: string;
	};
};

export type FitbitOperationOutputs = {
	'settings.get': FitbitOrNoData<FitbitSettings>;
	'settings.update': FitbitOrNoData<FitbitSettings> | FitbitLandedWrite;
	'profile.get': FitbitOrNoData<FitbitProfile>;
	'profile.update': FitbitOrNoData<FitbitProfile> | FitbitLandedWrite;
	'irnProfile.get': FitbitOrNoData<FitbitIrnProfile>;
	'identity.get': FitbitOrNoData<FitbitIdentity>;
	'dataPoints.exportTcx': FitbitOrNoData<FitbitExportExerciseTcxResponse>;
	'dataPoints.list': FitbitOrNoData<FitbitListDataPointsResponse>;
	'dataPoints.create': FitbitOrNoData<FitbitOperation> | FitbitLandedWrite;
	'dataPoints.reconcile': FitbitOrNoData<FitbitReconcileDataPointsResponse>;
	'dataPoints.dailyRollUp': FitbitOrNoData<FitbitDailyRollUpDataPointsResponse>;
	'dataPoints.rollUp': FitbitOrNoData<FitbitRollUpDataPointsResponse>;
	'dataPoints.get': FitbitOrNoData<FitbitDataPoint>;
	'dataPoints.update': FitbitOrNoData<FitbitOperation> | FitbitLandedWrite;
	'dataPoints.deleteMany': FitbitOrNoData<FitbitOperation> | FitbitLandedWrite;
	'pairedDevices.get': FitbitOrNoData<FitbitPairedDevice>;
	'pairedDevices.list': FitbitOrNoData<FitbitListPairedDevicesResponse>;
};
