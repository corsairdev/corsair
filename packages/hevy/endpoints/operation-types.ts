// Generated from Hevy's OpenAPI spec (https://developers.hevy.com/openapi.json,
// fetched 2026-12-12); hevy-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type HevyJsonValue =
	| null
	| boolean
	| number
	| string
	| HevyJsonValue[]
	| { [key: string]: HevyJsonValue | undefined };

export const HEVY_OPERATION_IDS = [
	'bodyMeasurements.create',
	'bodyMeasurements.get',
	'bodyMeasurements.list',
	'bodyMeasurements.replaceImage',
	'bodyMeasurements.update',
	'exerciseHistory.list',
	'exerciseTemplates.create',
	'exerciseTemplates.get',
	'exerciseTemplates.list',
	'pinnedNotes.create',
	'pinnedNotes.delete',
	'pinnedNotes.list',
	'pinnedNotes.update',
	'routineFolders.create',
	'routineFolders.get',
	'routineFolders.list',
	'routines.create',
	'routines.get',
	'routines.list',
	'routines.update',
	'user.get',
	'workouts.count',
	'workouts.create',
	'workouts.get',
	'workouts.list',
	'workouts.listEvents',
	'workouts.update',
	'workouts.uploadImage',
] as const;

export type HevyOperationId = (typeof HEVY_OPERATION_IDS)[number];

export type HevyCustomExerciseTypeInput =
	| 'weight_reps'
	| 'reps_only'
	| 'bodyweight_reps'
	| 'bodyweight_assisted_reps'
	| 'duration'
	| 'weight_duration'
	| 'distance_duration'
	| 'short_distance_weight';

export type HevyEquipmentCategoryInput =
	| 'none'
	| 'barbell'
	| 'dumbbell'
	| 'kettlebell'
	| 'machine'
	| 'plate'
	| 'resistance_band'
	| 'suspension'
	| 'other';

export type HevyExerciseNoteInputInput = {
	content: string;
};

export type HevyMuscleGroupInput =
	| 'abdominals'
	| 'shoulders'
	| 'biceps'
	| 'triceps'
	| 'forearms'
	| 'quadriceps'
	| 'hamstrings'
	| 'calves'
	| 'glutes'
	| 'abductors'
	| 'adductors'
	| 'lats'
	| 'upper_back'
	| 'traps'
	| 'lower_back'
	| 'chest'
	| 'cardio'
	| 'neck'
	| 'full_body'
	| 'other';

export type HevyPostRoutinesRequestExerciseInput = {
	/** The ID of the exercise template. */
	exercise_template_id?: string;
	/** The ID of the superset. */
	superset_id?: number | null;
	/** The rest time in seconds. */
	rest_seconds?: number | null;
	/** Saved as a single note on the exercise. Ignored when pinned_notes is sent. Use pinned_notes instead. */
	notes?: string | null;
	/** The notes pinned to this exercise in this routine, in order. */
	pinned_notes?: Array<HevyExerciseNoteInputInput>;
	sets?: Array<HevyPostRoutinesRequestSetInput>;
};

export type HevyPostRoutinesRequestSetInput = {
	/** The type of the set. */
	type?: 'warmup' | 'normal' | 'failure' | 'dropset';
	/** The weight in kilograms. */
	weight_kg?: number | null;
	/** The number of repetitions. */
	reps?: number | null;
	/** The distance in meters. */
	distance_meters?: number | null;
	/** The duration in seconds. */
	duration_seconds?: number | null;
	/** A custom metric for the set. Currently used for steps and floors. */
	custom_metric?: number | null;
	/** Range of reps for the set, if applicable */
	rep_range?: {
		/** Starting rep count for the range */
		start?: number;
		/** Ending rep count for the range */
		end?: number;
	} | null;
};

export type HevyPostWorkoutsRequestExerciseInput = {
	/** The ID of the exercise template. */
	exercise_template_id?: string;
	/** The ID of the superset. */
	superset_id?: number | null;
	/** Saved as a single note on the exercise. Ignored when pinned_notes is sent. Use pinned_notes instead. */
	notes?: string | null;
	/** The notes on this exercise in this workout, in order. Replaces all of the exercise's notes; an empty array removes them. */
	pinned_notes?: Array<HevyExerciseNoteInputInput>;
	sets?: Array<HevyPostWorkoutsRequestSetInput>;
};

export type HevyPostWorkoutsRequestSetInput = {
	/** The type of the set. */
	type?: 'warmup' | 'normal' | 'failure' | 'dropset';
	/** The weight in kilograms. */
	weight_kg?: number | null;
	/** The number of repetitions. */
	reps?: number | null;
	/** The distance in meters. */
	distance_meters?: number | null;
	/** The duration in seconds. */
	duration_seconds?: number | null;
	/** A custom metric for the set. Currently used for steps and floors. */
	custom_metric?: number | null;
	/** The Rating of Perceived Exertion (RPE). */
	rpe?: 6 | 7 | 7.5 | 8 | 8.5 | 9 | 9.5 | 10 | null;
};

export type HevyPutRoutinesRequestExerciseInput = {
	/** The ID of the exercise template. */
	exercise_template_id?: string;
	/** The ID of the superset. */
	superset_id?: number | null;
	/** The rest time in seconds. */
	rest_seconds?: number | null;
	/** Saved as a single note on the exercise. Ignored when pinned_notes is sent. Use pinned_notes instead. */
	notes?: string | null;
	/** The notes pinned to this exercise in this routine, in order. Replaces all of the exercise's notes; an empty array removes them. */
	pinned_notes?: Array<HevyExerciseNoteInputInput>;
	sets?: Array<HevyPutRoutinesRequestSetInput>;
};

export type HevyPutRoutinesRequestSetInput = {
	/** The type of the set. */
	type?: 'warmup' | 'normal' | 'failure' | 'dropset';
	/** The weight in kilograms. */
	weight_kg?: number | null;
	/** The number of repetitions. */
	reps?: number | null;
	/** The distance in meters. */
	distance_meters?: number | null;
	/** The duration in seconds. */
	duration_seconds?: number | null;
	/** A custom metric for the set. Currently used for steps and floors. */
	custom_metric?: number | null;
	/** Range of reps for the set, if applicable */
	rep_range?: {
		/** Starting rep count for the range */
		start?: number | null;
		/** Ending rep count for the range */
		end?: number | null;
	} | null;
};

export type HevyBodyMeasurement = {
	date?: string | null;
	weight_kg?: number | null;
	lean_mass_kg?: number | null;
	fat_percent?: number | null;
	neck_cm?: number | null;
	shoulder_cm?: number | null;
	chest_cm?: number | null;
	left_bicep_cm?: number | null;
	right_bicep_cm?: number | null;
	left_forearm_cm?: number | null;
	right_forearm_cm?: number | null;
	abdomen?: number | null;
	waist?: number | null;
	hips?: number | null;
	left_thigh?: number | null;
	right_thigh?: number | null;
	left_calf?: number | null;
	right_calf?: number | null;
	/** URL of the progress picture. Upload one with PUT /v1/body_measurements/{date}/image. */
	picture_url?: string | null;
};

export type HevyDeletedWorkout = {
	/** Indicates the type of the event (deleted) */
	type?: string | null;
	/** The unique identifier of the deleted workout */
	id?: string | null;
	/** A date string indicating when the workout was deleted */
	deleted_at?: string | null;
};

export type HevyEquipmentCategory = string;

export type HevyExerciseHistoryEntry = {
	/** The workout ID */
	workout_id?: string | null;
	/** The workout title */
	workout_title?: string | null;
	/** ISO 8601 timestamp of when the workout was recorded to have started. */
	workout_start_time?: string | null;
	/** ISO 8601 timestamp of when the workout was recorded to have ended. */
	workout_end_time?: string | null;
	/** The exercise template ID */
	exercise_template_id?: string | null;
	/** The weight in kilograms */
	weight_kg?: number | null;
	/** The number of repetitions */
	reps?: number | null;
	/** The distance in meters */
	distance_meters?: number | null;
	/** The duration in seconds */
	duration_seconds?: number | null;
	/** The Rating of Perceived Exertion */
	rpe?: number | null;
	/** A custom metric for the set */
	custom_metric?: number | null;
	/** The type of set (warmup, normal, failure, dropset) */
	set_type?: string | null;
};

/** A note on an exercise in a workout or routine. Notes are recreated with new IDs whenever their workout or routine is updated. */
export type HevyExerciseNote = {
	id?: string | null;
	content?: string | null;
	/** ISO 8601 timestamp of when the note was created. */
	created_at?: string | null;
};

export type HevyExerciseTemplate = {
	/** The exercise template ID. */
	id?: string | null;
	/** The exercise title. */
	title?: string | null;
	/** The exercise type. */
	type?: string | null;
	/** The primary muscle group of the exercise. */
	primary_muscle_group?: string | null;
	/** The secondary muscle groups of the exercise. */
	secondary_muscle_groups?: Array<string> | null;
	equipment?: HevyEquipmentCategory | null;
	/** A boolean indicating whether the exercise is a custom exercise. */
	is_custom?: boolean | null;
	/** URL of the exercise's thumbnail image, or null if the exercise has none. */
	thumbnail_url?: string | null;
};

export type HevyPaginatedWorkoutEvents = {
	/** The current page number */
	page?: number | null;
	/** The total number of pages available */
	page_count?: number | null;
	/** An array of workout events (either updated or deleted) */
	events?: Array<HevyUpdatedWorkout | HevyDeletedWorkout> | null;
};

/** A note pinned to an exercise template. Hevy shows it on that exercise in workouts, routines and the exercise details. */
export type HevyPinnedNote = {
	/** The pinned note ID. */
	id?: string | null;
	/** The ID of the exercise template the note is pinned to. */
	exercise_template_id?: string | null;
	/** The text of the note. */
	content?: string | null;
	/** ISO 8601 timestamp of when the note was created. */
	created_at?: string | null;
};

export type HevyRoutine = {
	/** The routine ID. */
	id?: string | null;
	/** The routine title. */
	title?: string | null;
	/** The routine folder ID. */
	folder_id?: number | null;
	/** ISO 8601 timestamp of when the routine was last updated. */
	updated_at?: string | null;
	/** ISO 8601 timestamp of when the routine was created. */
	created_at?: string | null;
	exercises?: Array<{
		/** Index indicating the order of the exercise in the routine. */
		index?: number | null;
		/** Title of the exercise */
		title?: string | null;
		/** The rest time in seconds between sets of the exercise */
		rest_seconds?: number | null;
		/** All of the exercise's pinned_notes joined into one string, oldest first. Kept for older integrations; use pinned_notes instead. */
		notes?: string | null;
		/** The notes pinned to this exercise in this routine, oldest first. Their IDs change every time the routine is updated. */
		pinned_notes?: Array<HevyExerciseNote> | null;
		/** The id of the exercise template. This can be used to fetch the exercise template. */
		exercise_template_id?: string | null;
		/** The id of the superset that the exercise belongs to. A value of null indicates the exercise is not part of a superset. */
		superset_id?: number | null;
		sets?: Array<{
			/** Index indicating the order of the set in the routine. */
			index?: number | null;
			/** The type of set. This can be one of 'normal', 'warmup', 'dropset', 'failure' */
			type?: string | null;
			/** Weight lifted in kilograms. */
			weight_kg?: number | null;
			/** Number of reps logged for the set */
			reps?: number | null;
			/** Range of reps for the set, if applicable */
			rep_range?: {
				/** Starting rep count for the range */
				start?: number | null;
				/** Ending rep count for the range */
				end?: number | null;
			} | null;
			/** Number of meters logged for the set */
			distance_meters?: number | null;
			/** Number of seconds logged for the set */
			duration_seconds?: number | null;
			/** Custom metric logged for the set (Currently only used to log floors or steps for stair machine exercises) */
			custom_metric?: number | null;
		}> | null;
	}> | null;
};

export type HevyRoutineFolder = {
	/** The routine folder ID. */
	id?: number | null;
	/** The routine folder index. Describes the order of the folder in the list. */
	index?: number | null;
	/** The routine folder title. */
	title?: string | null;
	/** ISO 8601 timestamp of when the folder was last updated. */
	updated_at?: string | null;
	/** ISO 8601 timestamp of when the folder was created. */
	created_at?: string | null;
};

export type HevyUpdatedWorkout = {
	/** Indicates the type of the event (updated) */
	type?: string | null;
	workout?: HevyWorkout | null;
};

export type HevyUserInfo = {
	/** The user ID. */
	id?: string | null;
	/** The user's username. */
	username?: string | null;
	/** The user's display name. */
	name?: string | null;
	/** The user's public profile URL. */
	url?: string | null;
	/** The user's preferred weight unit. Defaults to kg if unset. */
	weight_unit?: string | null;
	/** The user's preferred distance unit. Defaults to kilometers if unset. */
	distance_unit?: string | null;
	/** Whether the user has an active Hevy Pro subscription. */
	is_pro?: boolean | null;
};

export type HevyUserInfoResponse = {
	data?: HevyUserInfo | null;
};

export type HevyWorkout = {
	/** The workout ID. */
	id?: string | null;
	/** The workout title. */
	title?: string | null;
	/** The ID of the routine that this workout belongs to. */
	routine_id?: string | null;
	/** The workout description. */
	description?: string | null;
	/** ISO 8601 timestamp of when the workout was recorded to have started. */
	start_time?: string | null;
	/** ISO 8601 timestamp of when the workout was recorded to have ended. */
	end_time?: string | null;
	/** ISO 8601 timestamp of when the workout was last updated. */
	updated_at?: string | null;
	/** ISO 8601 timestamp of when the workout was created. */
	created_at?: string | null;
	/** Images and videos attached to the workout, in display order. */
	media?: Array<HevyWorkoutMedia> | null;
	exercises?: Array<{
		/** Index indicating the order of the exercise in the workout. */
		index?: number | null;
		/** Title of the exercise */
		title?: string | null;
		/** All of the exercise's pinned_notes joined into one string, oldest first. Kept for older integrations; use pinned_notes instead. */
		notes?: string | null;
		/** The notes on this exercise in this workout, oldest first. Their IDs change every time the workout is updated. */
		pinned_notes?: Array<HevyExerciseNote> | null;
		/** The id of the exercise template. This can be used to fetch the exercise template. */
		exercise_template_id?: string | null;
		/** The id of the superset that the exercise belongs to. A value of null indicates the exercise is not part of a superset. */
		superset_id?: number | null;
		sets?: Array<{
			/** Index indicating the order of the set in the workout. */
			index?: number | null;
			/** The type of set. This can be one of 'normal', 'warmup', 'dropset', 'failure' */
			type?: string | null;
			/** Weight lifted in kilograms. */
			weight_kg?: number | null;
			/** Number of reps logged for the set */
			reps?: number | null;
			/** Number of meters logged for the set */
			distance_meters?: number | null;
			/** Number of seconds logged for the set */
			duration_seconds?: number | null;
			/** RPE (Relative perceived exertion) value logged for the set */
			rpe?: number | null;
			/** Custom metric logged for the set (Currently only used to log floors or steps for stair machine exercises) */
			custom_metric?: number | null;
		}> | null;
	}> | null;
};

export type HevyWorkoutMedia = {
	type?: string | null;
	/** URL of the image or video. */
	url?: string | null;
	/** URL of the video thumbnail. Only present for videos. */
	thumbnail_url?: string | null;
};

export type HevyOperationInputs = {
	'bodyMeasurements.create': {
		date: string;
		weight_kg?: number | null;
		lean_mass_kg?: number | null;
		fat_percent?: number | null;
		neck_cm?: number | null;
		shoulder_cm?: number | null;
		chest_cm?: number | null;
		left_bicep_cm?: number | null;
		right_bicep_cm?: number | null;
		left_forearm_cm?: number | null;
		right_forearm_cm?: number | null;
		abdomen?: number | null;
		waist?: number | null;
		hips?: number | null;
		left_thigh?: number | null;
		right_thigh?: number | null;
		left_calf?: number | null;
		right_calf?: number | null;
	};
	'bodyMeasurements.get': {
		/** The date of the body measurement (YYYY-MM-DD) */
		date: string;
	};
	'bodyMeasurements.list': {
		/** Page number (Must be 1 or greater) */
		page?: number;
		/** Number of items per page (Max 10) */
		pageSize?: number;
	};
	'bodyMeasurements.replaceImage': {
		/** The date of the body measurement (YYYY-MM-DD) */
		date: string;
		/** The image file as the raw request body, up to 10 MB and 50 megapixels. It is converted to JPEG and resized to fit within 900x1200 pixels. */
		file: FileInput;
	};
	'bodyMeasurements.update': {
		/** The date of the measurement to update (YYYY-MM-DD) */
		date: string;
		weight_kg?: number | null;
		lean_mass_kg?: number | null;
		fat_percent?: number | null;
		neck_cm?: number | null;
		shoulder_cm?: number | null;
		chest_cm?: number | null;
		left_bicep_cm?: number | null;
		right_bicep_cm?: number | null;
		left_forearm_cm?: number | null;
		right_forearm_cm?: number | null;
		abdomen?: number | null;
		waist?: number | null;
		hips?: number | null;
		left_thigh?: number | null;
		right_thigh?: number | null;
		left_calf?: number | null;
		right_calf?: number | null;
	};
	'exerciseHistory.list': {
		/** The id of the exercise template */
		exerciseTemplateId: string;
		/** Optional start date for filtering exercise history (ISO 8601 format) */
		start_date?: string;
		/** Optional end date for filtering exercise history (ISO 8601 format) */
		end_date?: string;
	};
	'exerciseTemplates.create': {
		exercise: {
			/** The title of the exercise template. */
			title?: string;
			exercise_type?: HevyCustomExerciseTypeInput;
			/** The equipment category of the exercise template. */
			equipment_category?: HevyEquipmentCategoryInput;
			/** The muscle group of the exercise template. */
			muscle_group?: HevyMuscleGroupInput;
			/** The other muscles of the exercise template. */
			other_muscles?: Array<HevyMuscleGroupInput>;
		};
	};
	'exerciseTemplates.get': {
		/** The id of the exercise template */
		exerciseTemplateId: string;
	};
	'exerciseTemplates.list': {
		/** Page number (Must be 1 or greater) */
		page?: number;
		/** Number of items on the requested page (Max 100) */
		pageSize?: number;
	};
	'pinnedNotes.create': {
		pinned_note: {
			/** The ID of a Hevy or custom exercise template on the account. */
			exercise_template_id: string;
			content: string;
		};
	};
	'pinnedNotes.delete': {
		/** The id of the pinned note */
		noteId: string;
	};
	'pinnedNotes.list': {
		/** Page number (Must be 1 or greater) */
		page?: number;
		/** Number of items on the requested page (Max 100) */
		pageSize?: number;
		/** Only return the pinned notes of this exercise template */
		exercise_template_id?: string;
	};
	'pinnedNotes.update': {
		/** The id of the pinned note */
		noteId: string;
		pinned_note: {
			content: string;
		};
	};
	'routineFolders.create': {
		routine_folder?: {
			/** The title of the routine folder. */
			title?: string;
		};
	};
	'routineFolders.get': {
		/** The id of the routine folder */
		folderId: number;
	};
	'routineFolders.list': {
		/** Page number (Must be 1 or greater) */
		page?: number;
		/** Number of items on the requested page (Max 10) */
		pageSize?: number;
	};
	'routines.create': {
		routine?: {
			/** The title of the routine. */
			title?: string;
			/** The folder id the routine should be added to. Pass null to insert the routine into default "My Routines" folder */
			folder_id?: number | null;
			/** Additional notes for the routine. */
			notes?: string;
			exercises?: Array<HevyPostRoutinesRequestExerciseInput>;
		};
	};
	'routines.get': {
		/** The id of the routine */
		routineId: string;
	};
	'routines.list': {
		/** Page number (Must be 1 or greater) */
		page?: number;
		/** Number of items on the requested page (Max 10) */
		pageSize?: number;
	};
	'routines.update': {
		/** The id of the routine */
		routineId: string;
		routine?: {
			/** The title of the routine. */
			title?: string;
			/** The folder id the routine should be added to. Pass null to insert the routine into default "My Routines" folder */
			folder_id?: number | null;
			/** Additional notes for the routine. */
			notes?: string | null;
			exercises?: Array<HevyPutRoutinesRequestExerciseInput>;
		};
	};
	'user.get': Record<string, never>;
	'workouts.count': Record<string, never>;
	'workouts.create': {
		workout: {
			/** The title of the workout. */
			title: string;
			/** A description for the workout workout. */
			description?: string | null;
			/** The time the workout started. */
			start_time: string;
			/** The time the workout ended. */
			end_time: string;
			/** A boolean indicating if the workout is private. Optional - defaults to false when omitted. */
			is_private?: boolean;
			exercises: Array<HevyPostWorkoutsRequestExerciseInput>;
		};
	};
	'workouts.get': {
		/** The id of the workout */
		workoutId: string;
	};
	'workouts.list': {
		/** Page number (Must be 1 or greater) */
		page?: number;
		/** Number of items on the requested page (Max 10) */
		pageSize?: number;
	};
	'workouts.listEvents': {
		/** Page number (Must be 1 or greater) */
		page?: number;
		/** Number of items on the requested page (Max 10) */
		pageSize?: number;
		since?: string;
	};
	'workouts.update': {
		/** The id of the workout */
		workoutId: string;
		workout: {
			/** The title of the workout. */
			title: string;
			/** A description for the workout workout. */
			description?: string | null;
			/** The time the workout started. */
			start_time: string;
			/** The time the workout ended. */
			end_time: string;
			/** A boolean indicating if the workout is private. Optional - defaults to false when omitted. */
			is_private?: boolean;
			exercises: Array<HevyPostWorkoutsRequestExerciseInput>;
		};
	};
	'workouts.uploadImage': {
		/** The id of the workout */
		workoutId: string;
		/** The image file as the raw request body, up to 10 MB and 50 megapixels. It is converted to JPEG and resized to fit within 800x800 pixels. */
		file: FileInput;
	};
};

export type HevyOperationOutputs = {
	'bodyMeasurements.create': {
		/** Hevy accepted the call; it answered with no body. */
		success: true;
	};
	'bodyMeasurements.get': HevyBodyMeasurement;
	'bodyMeasurements.list': {
		page?: number | null;
		page_count?: number | null;
		body_measurements?: Array<HevyBodyMeasurement> | null;
	};
	'bodyMeasurements.replaceImage': HevyBodyMeasurement;
	'bodyMeasurements.update': {
		/** Hevy accepted the call; it answered with no body. */
		success: true;
	};
	'exerciseHistory.list': {
		exercise_history?: Array<HevyExerciseHistoryEntry> | null;
	};
	'exerciseTemplates.create': {
		/** The ID of the exercise template */
		id?: number | null;
	};
	'exerciseTemplates.get': HevyExerciseTemplate;
	'exerciseTemplates.list': {
		/** Current page number */
		page?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		exercise_templates?: Array<HevyExerciseTemplate> | null;
	};
	'pinnedNotes.create': HevyPinnedNote;
	'pinnedNotes.delete': {
		/** Hevy accepted the call; it answered with no body. */
		success: true;
	};
	'pinnedNotes.list': {
		/** Current page number */
		page?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		pinned_notes?: Array<HevyPinnedNote> | null;
	};
	'pinnedNotes.update': HevyPinnedNote;
	'routineFolders.create': HevyRoutineFolder;
	'routineFolders.get': HevyRoutineFolder;
	'routineFolders.list': {
		/** Current page number */
		page?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		routine_folders?: Array<HevyRoutineFolder> | null;
	};
	'routines.create': {
		routine?: HevyRoutine | null;
	};
	'routines.get': {
		routine?: HevyRoutine | null;
	};
	'routines.list': {
		/** Current page number */
		page?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		routines?: Array<HevyRoutine> | null;
	};
	'routines.update': {
		routine?: HevyRoutine | null;
	};
	'user.get': HevyUserInfoResponse;
	'workouts.count': {
		/** The total number of workouts */
		workout_count?: number | null;
	};
	'workouts.create': {
		/** The created workout, returned as a single-element array. */
		workout?: Array<HevyWorkout> | null;
	};
	'workouts.get': HevyWorkout;
	'workouts.list': {
		/** Current page number */
		page?: number | null;
		/** Total number of pages */
		page_count?: number | null;
		workouts?: Array<HevyWorkout> | null;
	};
	'workouts.listEvents': HevyPaginatedWorkoutEvents;
	'workouts.update': HevyWorkout;
	'workouts.uploadImage': HevyWorkout;
};
