// Generated from AmazingMarvin's OpenAPI spec (https://help.amazingmarvin.com/amazing-marvin/api-endpoints,
// fetched 2026-12-11); amazingmarvin-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type AmazingMarvinJsonValue =
	| null
	| boolean
	| number
	| string
	| AmazingMarvinJsonValue[]
	| { [key: string]: AmazingMarvinJsonValue | undefined };

export const AMAZINGMARVIN_OPERATION_IDS = [
	'account.get',
	'account.testKey',
	'attachments.getDownloadLink',
	'categories.list',
	'documents.create',
	'documents.delete',
	'documents.get',
	'documents.update',
	'events.create',
	'goals.list',
	'habits.get',
	'habits.list',
	'habits.update',
	'items.listChildren',
	'items.listCompleted',
	'items.listDue',
	'items.listScheduled',
	'labels.list',
	'notebooks.get',
	'notebooks.list',
	'projects.create',
	'reminders.delete',
	'reminders.deleteAll',
	'reminders.list',
	'reminders.set',
	'rewards.claim',
	'rewards.getKudos',
	'rewards.reset',
	'rewards.spend',
	'rewards.unclaim',
	'tasks.complete',
	'tasks.create',
	'timeBlocks.list',
	'tracking.getCurrent',
	'tracking.list',
	'tracking.set',
] as const;

export type AmazingMarvinOperationId =
	(typeof AMAZINGMARVIN_OPERATION_IDS)[number];

export type AmazingMarvinReminderInput = {
	/** Unix timestamp for the reminder. The reminder/set example uses milliseconds. */
	time?: number;
	/** Minutes ahead of time to remind (-1 = use default) */
	offset?: number;
	/** Unique ID (either taskId or randId) */
	reminderId?: string;
	/** T=task, M=manual, DT=due task, DP=due project, t=test */
	type?: 'T' | 'M' | 'DT' | 'DP' | 't';
	title?: string;
	/** Snooze duration in minutes */
	snooze?: number;
	autoSnooze?: boolean;
	canTrack?: boolean;
};

export type AmazingMarvinCategory = AmazingMarvinProject & {
	type?: string | null;
};

export type AmazingMarvinGoal = {
	_id?: string | null;
	title?: string | null;
	note?: string | null;
	hideInDayView?: boolean | null;
	parentId?: string | null;
	isStarred?: number | null;
	labelIds?: Array<string> | null;
	importance?: number | null;
	difficulty?: number | null;
	motivations?: Array<string> | null;
	committed?: boolean | null;
	expectedTasks?: number | null;
	expectedDuration?: number | null;
	expectedHabits?: string | null;
	checkIn?: boolean | null;
	checkIns?: Array<number> | null;
	lastCheckIn?: string | null;
	checkInWeeks?: number | null;
	checkInStart?: string | null;
	status?: string | null;
	startedAt?: number | null;
	color?: string | null;
	dueDate?: string | null;
	hasEnd?: boolean | null;
	sections?: Array<{
		_id?: string | null;
		title?: string | null;
		note?: string | null;
	}> | null;
	taskProgress?: boolean | null;
};

export type AmazingMarvinHabit = {
	_id?: string | null;
	db?: string | null;
	title?: string | null;
	note?: string | null;
	color?: string | null;
	parentId?: string | null;
	labelIds?: Array<string> | null;
	isStarred?: number | null;
	isFrogged?: number | null;
	timeEstimate?: number | null;
	startDate?: string | null;
	endDate?: string | null;
	units?: string | null;
	period?: string | null;
	target?: number | null;
	isPositive?: boolean | null;
	recordType?: string | null;
	showInDayView?: boolean | null;
	showInCalendar?: boolean | null;
	askOn?: Array<number> | null;
	startTime?: string | null;
	endTime?: string | null;
	time?: string | null;
	showAfterSuccess?: boolean | null;
	showAfterRecord?: boolean | null;
	done?: boolean | null;
	/** Array of [time1, val1, time2, val2, ...] */
	history?: Array<number> | null;
	dismissed?: string | null;
};

export type AmazingMarvinLabel = {
	_id?: string | null;
	title?: string | null;
	groupId?: string | null;
	createdAt?: number | null;
	/** Hex color like */
	color?: string | null;
	icon?: string | null;
	showAs?: string | null;
	isAction?: boolean | null;
	isHidden?: boolean | null;
};

export type AmazingMarvinProfile = {
	userId?: string | null;
	email?: string | null;
	parentEmail?: string | null;
	emailConfirmed?: boolean | null;
	billingPeriod?: string | null;
	paidThrough?: string | null;
	iosSub?: boolean | null;
	marvinPoints?: number | null;
	nextMultiplier?: number | null;
	rewardPointsEarned?: number | null;
	rewardPointsSpent?: number | null;
	rewardPointsEarnedToday?: number | null;
	rewardPointsSpentToday?: number | null;
	rewardPointsLastDate?: string | null;
	tomatoes?: number | null;
	tomatoesToday?: number | null;
	tomatoTime?: number | null;
	tomatoTimeToday?: number | null;
	tomatoDate?: string | null;
	defaultSnooze?: number | null;
	defaultAutoSnooze?: boolean | null;
	defaultOffset?: number | null;
	tracking?: string | null;
	trackingSince?: number | null;
	currentVersion?: string | null;
	signupAppVersion?: string | null;
};

export type AmazingMarvinProject = {
	_id?: string | null;
	_rev?: string | null;
	db?: string | null;
	type?: string | null;
	title?: string | null;
	updatedAt?: number | null;
	workedOnAt?: number | null;
	parentId?: string | null;
	rank?: number | null;
	dayRank?: number | null;
	day?: string | null;
	firstScheduled?: string | null;
	dueDate?: string | null;
	labelIds?: Array<string> | null;
	timeEstimate?: number | null;
	startDate?: string | null;
	endDate?: string | null;
	plannedWeek?: string | null;
	plannedMonth?: string | null;
	sprintId?: string | null;
	done?: boolean | null;
	doneDate?: string | null;
	priority?: string | null;
	/** Hex color like */
	color?: string | null;
	icon?: string | null;
	note?: string | null;
	recurring?: boolean | null;
	recurringTaskId?: string | null;
	echo?: boolean | null;
	isFrogged?: number | null;
	reviewDate?: string | null;
	marvinPoints?: number | null;
	mpNotes?: Array<string> | null;
};

export type AmazingMarvinReminder = {
	/** Unix timestamp for the reminder. The reminder/set example uses milliseconds. */
	time?: number | null;
	/** Minutes ahead of time to remind (-1 = use default) */
	offset?: number | null;
	/** Unique ID (either taskId or randId) */
	reminderId?: string | null;
	/** T=task, M=manual, DT=due task, DP=due project, t=test */
	type?: string | null;
	title?: string | null;
	/** Snooze duration in minutes */
	snooze?: number | null;
	autoSnooze?: boolean | null;
	canTrack?: boolean | null;
};

export type AmazingMarvinSubtask = {
	_id?: string | null;
	title?: string | null;
	done?: boolean | null;
	rank?: number | null;
	timeEstimate?: number | null;
};

export type AmazingMarvinTask = {
	/** Unique task ID */
	_id?: string | null;
	_rev?: string | null;
	db?: string | null;
	createdAt?: number | null;
	updatedAt?: number | null;
	workedOnAt?: number | null;
	title?: string | null;
	parentId?: string | null;
	dueDate?: string | null;
	startDate?: string | null;
	endDate?: string | null;
	/** YYYY-MM-DD or "unassigned" */
	day?: string | null;
	firstScheduled?: string | null;
	plannedWeek?: string | null;
	plannedMonth?: string | null;
	sprintId?: string | null;
	rank?: number | null;
	masterRank?: number | null;
	done?: boolean | null;
	completedAt?: number | null;
	duration?: number | null;
	times?: Array<number> | null;
	firstTracked?: number | null;
	doneAt?: number | null;
	isReward?: boolean | null;
	isStarred?: number | null;
	isFrogged?: number | null;
	isPinned?: boolean | null;
	pinId?: string | null;
	recurring?: boolean | null;
	recurringTaskId?: string | null;
	echo?: boolean | null;
	echoId?: string | null;
	link?: string | null;
	subtasks?: Record<string, AmazingMarvinSubtask> | null;
	labelIds?: Array<string> | null;
	timeEstimate?: number | null;
	note?: string | null;
	email?: string | null;
	dailySection?: string | null;
	bonusSection?: string | null;
	customSection?: string | null;
	timeBlockSection?: string | null;
	dependsOn?: Record<string, boolean> | null;
	backburner?: boolean | null;
	reviewDate?: string | null;
	itemSnoozeTime?: number | null;
	permaSnoozeTime?: string | null;
	marvinPoints?: number | null;
	mpNotes?: Array<string> | null;
	rewardPoints?: number | null;
	rewardId?: string | null;
};

export type AmazingMarvinTimeBlock = {
	_id?: string | null;
	db?: string | null;
	title?: string | null;
	date?: string | null;
	/** Start time in HH:mm format */
	time?: string | null;
	/** Duration in minutes */
	duration?: number | null;
	isSection?: boolean | null;
	note?: string | null;
};

export type AmazingMarvinOperationInputs = {
	'account.get': Record<string, never>;
	'account.testKey': Record<string, never>;
	'attachments.getDownloadLink': {
		itemId: string;
		uid: string;
		fileName: string;
	};
	'categories.list': Record<string, never>;
	'documents.create': {
		document: {
			_id?: string;
			db: string;
			[field: string]: AmazingMarvinJsonValue | undefined;
		};
	};
	'documents.delete': {
		/** Document ID to delete */
		itemId: string;
	};
	'documents.get': {
		/** Document ID to retrieve */
		id: string;
	};
	'documents.update': {
		/** Document ID to update */
		itemId: string;
		setters: Array<{
			key: string;
			/** Value to set */
			val: AmazingMarvinJsonValue;
		}>;
	};
	'events.create': {
		/** Event title */
		title: string;
		/** Event note (markdown) */
		note?: string;
		/** Event length in milliseconds */
		length: number;
		/** ISO formatted start time */
		start: string;
	};
	'goals.list': Record<string, never>;
	'habits.get': {
		/** Habit ID */
		id: string;
	};
	'habits.list': {
		/** Set to 1 to return full habit objects (requires full access token) */
		raw?: 0 | 1;
	};
	'habits.update': {
		habitId: string;
		/** Timestamp for recording */
		time?: number;
		/** Value to record */
		value?: number;
		/** Set to true to undo last recording */
		undo?: boolean;
		/** Array to rewrite habit history */
		history?: Array<number>;
		/** Set to true to update the Habit in cloudant */
		updateDB?: boolean;
	};
	'items.listChildren': {
		parentId: string;
	};
	'items.listCompleted': {
		date?: string;
	};
	'items.listDue': {
		/** Date in YYYY-MM-DD format (default is today) */
		by?: string;
	};
	'items.listScheduled': {
		/** Date in YYYY-MM-DD format */
		date?: string;
	};
	'labels.list': Record<string, never>;
	'notebooks.get': {
		id?: string;
		parentId?: string;
	};
	'notebooks.list': Record<string, never>;
	'projects.create': {
		/** Project title */
		title?: string;
		done?: boolean;
		/** Schedule date or null */
		day?: string | null;
		parentId?: string;
		labelIds?: Array<string>;
		firstScheduled?: string;
		rank?: number;
		dailySection?: string;
		bonusSection?: string;
		customSection?: string;
		timeBlockSection?: string;
		note?: string;
		dueDate?: string;
		timeEstimate?: number;
		isReward?: boolean;
		priority?: 'low' | 'mid' | 'high';
		isFrogged?: number;
		plannedWeek?: string;
		plannedMonth?: string;
		rewardPoints?: number;
		rewardId?: string;
		backburner?: boolean;
		reviewDate?: string;
		itemSnoozeTime?: number;
		permaSnoozeTime?: string;
		timeZoneOffset?: number;
	};
	'reminders.delete': {
		reminderIds: Array<string>;
	};
	'reminders.deleteAll': Record<string, never>;
	'reminders.list': Record<string, never>;
	'reminders.set': {
		reminders: Array<AmazingMarvinReminderInput>;
	};
	'rewards.claim': {
		/** Number of reward points */
		points: number;
		/** Task ID or "MANUAL" for manual point reward */
		itemId: string;
		/** Date in YYYY-MM-DD format */
		date: string;
		op: 'CLAIM';
	};
	'rewards.getKudos': Record<string, never>;
	'rewards.reset': Record<string, never>;
	'rewards.spend': {
		points: number;
		date: string;
		op: 'SPEND';
	};
	'rewards.unclaim': {
		/** Which itemId to undo */
		itemId: string;
		date: string;
		op: 'UNCLAIM';
	};
	'tasks.complete': {
		/** ID of the task to mark done */
		itemId: string;
		/** Timezone offset in minutes */
		timeZoneOffset: number;
	};
	'tasks.create': {
		/** Set to false to disable autocompletion */
		autoComplete?: boolean;
		/** Task title (supports autocompletion like +today, */
		title?: string;
		done?: boolean;
		/** Schedule date in YYYY-MM-DD format */
		day?: string | null;
		/** ID of parent category/project */
		parentId?: string;
		/** Array of label IDs */
		labelIds?: Array<string>;
		firstScheduled?: string;
		rank?: number;
		dailySection?: 'Morning' | 'Afternoon' | 'Evening';
		bonusSection?: 'Essential' | 'Bonus';
		/** ID of custom section */
		customSection?: string;
		/** ID of time block */
		timeBlockSection?: string;
		note?: string;
		dueDate?: string;
		/** Duration estimate in milliseconds */
		timeEstimate?: number;
		isReward?: boolean;
		/** Priority level (3=red, 2=orange, 1=yellow) */
		isStarred?: number;
		/** Frog status (1=normal, 2=baby, 3=monster) */
		isFrogged?: number;
		/** Monday of the week (YYYY-MM-DD) */
		plannedWeek?: string;
		/** Month in YYYY-MM format */
		plannedMonth?: string;
		rewardPoints?: number;
		backburner?: boolean;
		reviewDate?: string;
		/** Time in HH:mm format */
		permaSnoozeTime?: string;
		/** Time offset in minutes */
		timeZoneOffset?: number;
		startDate?: string;
		endDate?: string;
		noAutoOrbit?: boolean;
	};
	'timeBlocks.list': {
		/** Date in YYYY-MM-DD format */
		date?: string;
	};
	'tracking.getCurrent': Record<string, never>;
	'tracking.list': {
		taskIds?: Array<string>;
		date?: string;
		timeZone?: number;
	};
	'tracking.set': {
		/** Task ID to track */
		taskId: string;
		/** Action to perform */
		action: 'START' | 'STOP';
	};
};

type AmazingMarvinUnrecognizedCreation = {
	success: true;
	status: number;
	responseUnrecognized: true;
};

export type AmazingMarvinOperationOutputs = {
	'account.get': AmazingMarvinProfile;
	'account.testKey': {
		/** The response body as text. */
		text: string;
		/** The content type AmazingMarvin answered with. */
		contentType: string | null;
	};
	'attachments.getDownloadLink': {
		/** The response body as text. */
		text: string;
		/** The content type AmazingMarvin answered with. */
		contentType: string | null;
	};
	'categories.list': Array<AmazingMarvinCategory>;
	'documents.create': Record<string, AmazingMarvinJsonValue>;
	'documents.delete': {
		/** AmazingMarvin accepted the call; it answered with no body. */
		success: true;
	};
	'documents.get': Record<string, AmazingMarvinJsonValue>;
	'documents.update': Record<string, AmazingMarvinJsonValue>;
	'events.create':
		| AmazingMarvinUnrecognizedCreation
		| string
		| {
				_id?: string | null;
				_rev?: string | null;
				id?: string | null;
		  };
	'goals.list': Array<AmazingMarvinGoal>;
	'habits.get': {
		habitId?: string | null;
		history?: Array<number> | null;
	};
	'habits.list': Array<
		| {
				habitId?: string | null;
				history?: Array<number> | null;
		  }
		| AmazingMarvinHabit
	>;
	'habits.update':
		| (
				| {
						habitId?: string | null;
						history?: Array<number> | null;
				  }
				| AmazingMarvinHabit
				| number
		  )
		| null;
	'items.listChildren': Array<AmazingMarvinTask | AmazingMarvinProject>;
	'items.listCompleted': Array<Record<string, AmazingMarvinJsonValue>>;
	'items.listDue': Array<AmazingMarvinTask | AmazingMarvinProject>;
	'items.listScheduled': Array<AmazingMarvinTask | AmazingMarvinProject>;
	'labels.list': Array<AmazingMarvinLabel>;
	'notebooks.get': {
		notebook?: Record<string, AmazingMarvinJsonValue> | null;
		pages?: Array<Record<string, AmazingMarvinJsonValue>> | null;
	};
	'notebooks.list': Array<Record<string, AmazingMarvinJsonValue>>;
	'projects.create':
		| AmazingMarvinUnrecognizedCreation
		| string
		| {
				_id?: string | null;
				_rev?: string | null;
				id?: string | null;
		  };
	'reminders.delete': {
		/** The response body as text. */
		text: string;
		/** The content type AmazingMarvin answered with. */
		contentType: string | null;
	};
	'reminders.deleteAll': {
		/** The response body as text. */
		text: string;
		/** The content type AmazingMarvin answered with. */
		contentType: string | null;
	};
	'reminders.list': Array<AmazingMarvinReminder>;
	'reminders.set': {
		/** The response body as text. */
		text: string;
		/** The content type AmazingMarvin answered with. */
		contentType: string | null;
	};
	'rewards.claim': AmazingMarvinProfile;
	'rewards.getKudos': {
		kudos?: number | null;
		level?: number | null;
		kudosRemaining?: number | null;
	};
	'rewards.reset':
		| AmazingMarvinProfile
		| {
				/** AmazingMarvin accepted the call; it answered with no body. */ success: true;
		  };
	'rewards.spend': AmazingMarvinProfile;
	'rewards.unclaim': AmazingMarvinProfile;
	'tasks.complete': {
		/** AmazingMarvin accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.create':
		| AmazingMarvinUnrecognizedCreation
		| string
		| {
				_id?: string | null;
				_rev?: string | null;
				id?: string | null;
		  };
	'timeBlocks.list': Array<AmazingMarvinTimeBlock>;
	'tracking.getCurrent': Record<string, AmazingMarvinJsonValue> | null;
	'tracking.list': Array<{
		taskId?: string | null;
		times?: Array<number> | null;
	}>;
	'tracking.set': {
		startId?: string | null;
		startTimes?: Array<number> | null;
		stopId?: string | null;
		stopTimes?: Array<number> | null;
		issues?: Array<string> | null;
	};
};
