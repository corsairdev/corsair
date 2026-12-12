// Generated from Coros's OpenAPI spec (https://github.com/coroslab/coros-open-api/blob/6b1ee121e6c08fb21088c8379af39c016ac44514/api-reference.md,
// fetched 2026-12-12); coros-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type CorosJsonValue =
	| null
	| boolean
	| number
	| string
	| CorosJsonValue[]
	| { [key: string]: CorosJsonValue | undefined };

export const COROS_OPERATION_IDS = [
	'account.getBinding',
	'account.getProfile',
	'daily.list',
	'routes.upload',
	'training.deleteScheduleWorkouts',
	'training.pushSchedule',
	'training.pushWorkout',
	'workouts.getUpload',
	'workouts.list',
	'workouts.startUpload',
	'workouts.upload',
] as const;

export type CorosOperationId = (typeof COROS_OPERATION_IDS)[number];

export type CorosTrainingStepInput = {
	IntensityClass?: string;
	Name?: string;
	Description?: string;
	Ftp?: number;
	ThresholdHr?: number;
	ThresholdSpeed?: number;
	Length?: {
		Unit: string;
		Value: number;
	};
	Rest?: {
		Unit: string;
		Value: number;
	};
	Type?: string;
	IntensityTarget?:
		| {
				Unit: string;
				MinValue?: number;
				MaxValue?: number;
		  }
		| Array<{
				Unit?: string;
				MinValue?: number;
				MaxValue?: number;
		  }>;
	ExerciseId?: string | number;
	ExerciseName?: string;
	Side?: string;
	MuscleGroups?: Array<string>;
	Weight?: number;
	Steps?: Array<CorosTrainingStepInput>;
	Repetition?: Array<CorosTrainingStepInput>;
};

export type CorosOperationInputs = {
	'account.getBinding': Record<string, never>;
	'account.getProfile': Record<string, never>;
	'daily.list': {
		startDate: string;
		endDate: string;
	};
	'routes.upload': {
		openUserId: string;
		routeId: string | number;
		routeFile: FileInput;
		routeFileType: 0 | 1;
		type: 1 | 2;
		name: string;
		distance: number;
		timestamp: string | number;
		language: string;
		duration?: number;
		elevationGain?: number;
		imageUrl?: string;
	};
	'training.deleteScheduleWorkouts': {
		workoutIds: Array<string | number>;
	};
	'training.pushSchedule': {
		data: {
			AthleteId: string | number;
			StartDate: string;
			EndDate: string;
			Workouts: Array<{
				Description?: string;
				LastModifiedDate: string;
				Title: string;
				TotalTime?: number | string;
				Id: string | number;
				WorkoutType: string;
				Structure: Array<CorosTrainingStepInput>;
				WorkoutDay: string;
				StartTime?: string;
			}>;
		};
	};
	'training.pushWorkout': {
		data: {
			Description?: string;
			LastModifiedDate: string;
			Title: string;
			TotalTime?: number | string;
			Id: string | number;
			WorkoutType: string;
			Structure: Array<CorosTrainingStepInput>;
		};
	};
	'workouts.getUpload': {
		uploadId: string | number;
	};
	'workouts.list': {
		startDate: string;
		endDate: string;
	};
	'workouts.startUpload': {
		fileType: 4;
		sportFile: FileInput;
		name?: string;
		language?: string;
	};
	'workouts.upload': {
		fileType: 4;
		sportFile: FileInput;
		name?: string;
		language?: string;
	};
};

export type CorosOperationOutputs = {
	'account.getBinding':
		| {
				data?: {
					bindState?: number | null;
				} | null;
				message?: string | null;
				result?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'account.getProfile':
		| {
				data?: {
					nick?: string | null;
					openId?: string | null;
					profilePhoto?: string | null;
					runCalorie?: string | null;
					runDistance?: string | null;
					runTotalTime?: string | null;
					isGray?: boolean | null;
				} | null;
				message?: string | null;
				result?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'daily.list':
		| {
				data?: {
					dailyList?: Array<{
						happenDay?: number | null;
						sleepStartTime?: string | null;
						sleepEndTime?: string | null;
						calorie?: number | null;
						step?: number | null;
						rhr?: number | null;
						hrvList?: Array<{
							hrv?: number | null;
							hr?: number | null;
							timestamp?: number | null;
						}> | null;
						ppgHrv?: number | null;
						sleepAvgHr?: number | null;
						sleepDuration?: number | null;
						mainSleep?: {
							startTime?: string | null;
							endTime?: string | null;
							sleepDuration?: number | null;
							awakeTime?: number | null;
							deepTime?: number | null;
							lightTime?: number | null;
							remTime?: number | null;
							awakeRatio?: number | null;
							deepRatio?: number | null;
							lightRatio?: number | null;
							remRatio?: number | null;
							stages?: Array<{
								startTimestamp?: number | null;
								duration?: number | null;
								type?: number | null;
							}> | null;
						} | null;
						napList?: Array<{
							startTime?: string | null;
							endTime?: string | null;
							sleepDuration?: number | null;
							awakeTime?: number | null;
							deepTime?: number | null;
							lightTime?: number | null;
							remTime?: number | null;
							awakeRatio?: number | null;
							deepRatio?: number | null;
							lightRatio?: number | null;
							remRatio?: number | null;
							stages?: Array<{
								startTimestamp?: number | null;
								duration?: number | null;
								type?: number | null;
							}> | null;
						}> | null;
					}> | null;
				} | null;
				message?: string | null;
				result?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'routes.upload':
		| {
				message?: string | null;
				result?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'training.deleteScheduleWorkouts':
		| {
				data?: {
					failIdList?: Array<number> | null;
					successIdList?: Array<number> | null;
				} | null;
				message?: string | null;
				result?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'training.pushSchedule':
		| {
				message?: string | null;
				result?: string | null;
				data?: {
					startDate?: number | null;
					endDate?: number | null;
					deletedIds?: Array<number> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'training.pushWorkout':
		| {
				message?: string | null;
				result?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workouts.getUpload':
		| {
				data?: {
					status?: number | null;
					uploadId?: (string | number) | null;
				} | null;
				message?: string | null;
				result?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workouts.list':
		| {
				data?: Array<{
					mode?: number | null;
					avgFrequency?: number | null;
					avgSpeed?: number | null;
					calorie?: number | null;
					deviceName?: string | null;
					distance?: number | null;
					duration?: number | null;
					endTime?: number | null;
					labelId?: string | null;
					subMode?: number | null;
					startTime?: number | null;
					step?: number | null;
					startTimezone?: number | null;
					endTimezone?: number | null;
				}> | null;
				message?: string | null;
				result?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workouts.startUpload':
		| {
				data?: Array<{
					uploadId?: (string | number) | null;
				}> | null;
				message?: string | null;
				result?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workouts.upload':
		| {
				data?: Array<{
					labelId?: (string | number) | null;
				}> | null;
				message?: string | null;
				result?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
