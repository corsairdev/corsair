// Generated from Litmos's OpenAPI spec (https://support.litmos.com/s/article/overview-of-developer-api,
// fetched 2026-12-12); litmos-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type LitmosJsonValue =
	| null
	| boolean
	| number
	| string
	| LitmosJsonValue[]
	| { [key: string]: LitmosJsonValue | undefined };

export const LITMOS_OPERATION_IDS = [
	'courseUsers.list',
	'courses.delete',
	'courses.get',
	'courses.getDetails',
	'courses.list',
	'instructors.list',
	'instructors.listSessions',
	'learningPathCourses.list',
	'learningPathUsers.list',
	'learningPaths.delete',
	'learningPaths.get',
	'learningPaths.list',
	'modules.list',
	'modules.listInstructorLed',
	'results.list',
	'sessionUsers.listAttendance',
	'sessionUsers.register',
	'sessionUsers.unregister',
	'sessions.get',
	'sessions.listFuture',
	'sessions.listPast',
	'teamCourses.list',
	'teamLearningPaths.list',
	'teamUsers.add',
	'teamUsers.list',
	'teamUsers.remove',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.listChildren',
	'teams.update',
	'users.create',
	'users.get',
	'users.list',
	'users.listDetails',
	'users.listPage',
	'users.update',
] as const;

export type LitmosOperationId = (typeof LITMOS_OPERATION_IDS)[number];

export type LitmosOperationInputs = {
	'courseUsers.list': {
		courseId: string;
		start?: number;
		limit?: number;
		search?: string;
	};
	'courses.delete': {
		courseId: string;
	};
	'courses.get': {
		courseId: string;
	};
	'courses.getDetails': {
		courseId: string;
	};
	'courses.list': {
		start?: number;
		limit?: number;
		search?: string;
	};
	'instructors.list': {
		start?: number;
		limit?: number;
		search?: string;
	};
	'instructors.listSessions': {
		instructorId: string;
		since?: string;
		to?: string;
	};
	'learningPathCourses.list': {
		learningPathId: string;
		start?: number;
		limit?: number;
		search?: string;
	};
	'learningPathUsers.list': {
		learningPathId: string;
		start?: number;
		limit?: number;
		search?: string;
	};
	'learningPaths.delete': {
		learningPathId: string;
	};
	'learningPaths.get': {
		learningPathId: string;
	};
	'learningPaths.list': {
		start?: number;
		limit?: number;
		search?: string;
	};
	'modules.list': {
		courseId: string;
		start?: number;
		limit?: number;
		search?: string;
	};
	'modules.listInstructorLed': {
		courseId: string;
	};
	'results.list': {
		since: string;
		to: string;
		start?: number;
		limit?: number;
	};
	'sessionUsers.listAttendance': {
		courseId: string;
		moduleId: string;
		sessionId: string;
		showInactive?: boolean;
	};
	'sessionUsers.register': {
		courseId: string;
		moduleId: string;
		sessionId: string;
		userId: string;
		/** Allow registration beyond the session capacity. */
		allowOverBooking?: boolean;
	};
	'sessionUsers.unregister': {
		courseId: string;
		moduleId: string;
		sessionId: string;
		userId: string;
	};
	'sessions.get': {
		courseId: string;
		moduleId: string;
		sessionId: string;
	};
	'sessions.listFuture': {
		since?: string;
		to?: string;
	};
	'sessions.listPast': {
		since?: string;
		to?: string;
	};
	'teamCourses.list': {
		teamId: string;
		start?: number;
		limit?: number;
		search?: string;
	};
	'teamLearningPaths.list': {
		teamId: string;
		start?: number;
		limit?: number;
		search?: string;
	};
	'teamUsers.add': {
		teamId: string;
		users: Array<{
			Id: string;
		}>;
	};
	'teamUsers.list': {
		teamId: string;
		start?: number;
		limit?: number;
		search?: string;
	};
	'teamUsers.remove': {
		teamId: string;
		userId: string;
	};
	'teams.create': {
		Name: string;
		Description?: string;
		ParentTeamId?: string;
		TeamCodeForBulkImport?: string;
		CopyParentCourses?: boolean;
		CopyParentCourseLibraries?: boolean;
		CopyParentLearningpathLibraries?: boolean;
	};
	'teams.delete': {
		teamId: string;
	};
	'teams.get': {
		teamId: string;
	};
	'teams.list': {
		start?: number;
		limit?: number;
		search?: string;
	};
	'teams.listChildren': {
		teamId: string;
		start?: number;
		limit?: number;
		search?: string;
	};
	'teams.update': {
		teamId: string;
		Name: string;
		Description?: string;
		ParentTeamId?: string;
		TeamCodeForBulkImport?: string;
		RemoveFromParent?: boolean;
	};
	'users.create': {
		UserName: string;
		FirstName: string;
		LastName: string;
		FullName?: string;
		Email?: string;
		AccessLevel: string;
		DisableMessages?: boolean;
		Active?: boolean;
		IsCustomUserName?: boolean;
		SkipFirstLogin?: boolean;
		TimeZone?: string;
		CompanyName?: string;
		Title?: string;
		ExternalEmployeeId?: string;
		ManagerId?: string;
	};
	'users.get': {
		userId: string;
	};
	'users.list': {
		start?: number;
		limit?: number;
		search?: string;
		showInactive?: boolean;
	};
	'users.listDetails': {
		start?: number;
		limit?: number;
		search?: string;
		since?: string;
	};
	'users.listPage': {
		start?: number;
		limit?: number;
		search?: string;
		showInactive?: boolean;
	};
	'users.update': {
		userId: string;
		UserName: string;
		FirstName: string;
		LastName: string;
		FullName?: string;
		Email: string;
		AccessLevel: string;
		DisableMessages?: boolean;
		Active?: boolean;
		IsCustomUserName?: boolean;
		SkipFirstLogin?: boolean;
		TimeZone?: string;
		CompanyName?: string;
		Title?: string;
		ExternalEmployeeId?: string;
		ManagerId?: string;
	};
};

export type LitmosOperationOutputs = {
	'courseUsers.list': Array<{
		Id?: string | null;
		UserName?: string | null;
		FirstName?: string | null;
		LastName?: string | null;
		FullName?: string | null;
		Email?: string | null;
		AccessLevel?: string | null;
		DisableMessages?: boolean | null;
		Active?: boolean | null;
		LastLogin?: string | null;
		IsCustomUserName?: boolean | null;
		SkipFirstLogin?: boolean | null;
		TimeZone?: string | null;
		CompanyName?: string | null;
		Title?: string | null;
		ExternalEmployeeId?: string | null;
		ManagerId?: string | null;
		OriginalId?: number | null;
	}>;
	'courses.delete':
		| Record<string, LitmosJsonValue>
		| {
				/** Litmos accepted the call; it answered with no body. */ success: true;
		  };
	'courses.get': {
		Id?: string | null;
		Code?: string | null;
		Name?: string | null;
		Description?: string | null;
		Active?: boolean | null;
		OriginalId?: number | null;
		CourseTeamLibrary?: boolean | null;
	};
	'courses.getDetails': {
		Id?: string | null;
		Code?: string | null;
		Name?: string | null;
		Description?: string | null;
		Active?: boolean | null;
		OriginalId?: number | null;
		CourseTeamLibrary?: boolean | null;
	};
	'courses.list': Array<{
		Id?: string | null;
		Code?: string | null;
		Name?: string | null;
		Description?: string | null;
		Active?: boolean | null;
		OriginalId?: number | null;
		CourseTeamLibrary?: boolean | null;
	}>;
	'instructors.list': Array<{
		Id?: string | null;
		UserName?: string | null;
		FirstName?: string | null;
		LastName?: string | null;
		FullName?: string | null;
		Email?: string | null;
		AccessLevel?: string | null;
		DisableMessages?: boolean | null;
		Active?: boolean | null;
		LastLogin?: string | null;
		IsCustomUserName?: boolean | null;
		SkipFirstLogin?: boolean | null;
		TimeZone?: string | null;
		CompanyName?: string | null;
		Title?: string | null;
		ExternalEmployeeId?: string | null;
		ManagerId?: string | null;
		OriginalId?: number | null;
	}>;
	'instructors.listSessions': Array<{
		Id?: string | null;
		Name?: string | null;
		Description?: string | null;
		CourseName?: string | null;
		ModuleName?: string | null;
	}>;
	'learningPathCourses.list': Array<{
		Id?: string | null;
		Code?: string | null;
		Name?: string | null;
		Description?: string | null;
		Active?: boolean | null;
		OriginalId?: number | null;
		CourseTeamLibrary?: boolean | null;
	}>;
	'learningPathUsers.list': Array<{
		Id?: string | null;
		UserName?: string | null;
		FirstName?: string | null;
		LastName?: string | null;
		FullName?: string | null;
		Email?: string | null;
		AccessLevel?: string | null;
		DisableMessages?: boolean | null;
		Active?: boolean | null;
		LastLogin?: string | null;
		IsCustomUserName?: boolean | null;
		SkipFirstLogin?: boolean | null;
		TimeZone?: string | null;
		CompanyName?: string | null;
		Title?: string | null;
		ExternalEmployeeId?: string | null;
		ManagerId?: string | null;
		OriginalId?: number | null;
	}>;
	'learningPaths.delete':
		| Record<string, LitmosJsonValue>
		| {
				/** Litmos accepted the call; it answered with no body. */ success: true;
		  };
	'learningPaths.get': {
		Id?: string | null;
		Name?: string | null;
		Description?: string | null;
		Duration?: number | null;
		Active?: boolean | null;
		OriginalId?: number | null;
	};
	'learningPaths.list': Array<{
		Id?: string | null;
		Name?: string | null;
		Description?: string | null;
		Duration?: number | null;
		Active?: boolean | null;
		OriginalId?: number | null;
	}>;
	'modules.list': Array<{
		Id?: string | null;
		Name?: string | null;
		Description?: string | null;
		Type?: string | null;
		Active?: boolean | null;
	}>;
	'modules.listInstructorLed': Array<{
		Id?: string | null;
		Name?: string | null;
		Description?: string | null;
		Type?: string | null;
		Active?: boolean | null;
	}>;
	'results.list': Array<{
		Id?: string | null;
		UserId?: string | null;
		CourseId?: string | null;
		Completed?: boolean | null;
		Result?: string | null;
		Percentage?: number | null;
	}>;
	'sessionUsers.listAttendance': Array<{
		Id?: string | null;
		UserName?: string | null;
		FirstName?: string | null;
		LastName?: string | null;
		FullName?: string | null;
		Email?: string | null;
		AccessLevel?: string | null;
		DisableMessages?: boolean | null;
		Active?: boolean | null;
		LastLogin?: string | null;
		IsCustomUserName?: boolean | null;
		SkipFirstLogin?: boolean | null;
		TimeZone?: string | null;
		CompanyName?: string | null;
		Title?: string | null;
		ExternalEmployeeId?: string | null;
		ManagerId?: string | null;
		OriginalId?: number | null;
	}>;
	'sessionUsers.register':
		| Record<string, LitmosJsonValue>
		| {
				/** Litmos accepted the call; it answered with no body. */ success: true;
		  };
	'sessionUsers.unregister':
		| Record<string, LitmosJsonValue>
		| {
				/** Litmos accepted the call; it answered with no body. */ success: true;
		  };
	'sessions.get': {
		Id?: string | null;
		Name?: string | null;
		Description?: string | null;
		CourseName?: string | null;
		ModuleName?: string | null;
	};
	'sessions.listFuture': Array<{
		Id?: string | null;
		Name?: string | null;
		Description?: string | null;
		CourseName?: string | null;
		ModuleName?: string | null;
	}>;
	'sessions.listPast': Array<{
		Id?: string | null;
		Name?: string | null;
		Description?: string | null;
		CourseName?: string | null;
		ModuleName?: string | null;
	}>;
	'teamCourses.list': Array<{
		Id?: string | null;
		Code?: string | null;
		Name?: string | null;
		Description?: string | null;
		Active?: boolean | null;
		OriginalId?: number | null;
		CourseTeamLibrary?: boolean | null;
	}>;
	'teamLearningPaths.list': Array<{
		Id?: string | null;
		Name?: string | null;
		Description?: string | null;
		Duration?: number | null;
		Active?: boolean | null;
		OriginalId?: number | null;
	}>;
	'teamUsers.add':
		| Record<string, LitmosJsonValue>
		| {
				/** Litmos accepted the call; it answered with no body. */ success: true;
		  };
	'teamUsers.list': Array<{
		Id?: string | null;
		UserName?: string | null;
		FirstName?: string | null;
		LastName?: string | null;
		FullName?: string | null;
		Email?: string | null;
		AccessLevel?: string | null;
		DisableMessages?: boolean | null;
		Active?: boolean | null;
		LastLogin?: string | null;
		IsCustomUserName?: boolean | null;
		SkipFirstLogin?: boolean | null;
		TimeZone?: string | null;
		CompanyName?: string | null;
		Title?: string | null;
		ExternalEmployeeId?: string | null;
		ManagerId?: string | null;
		OriginalId?: number | null;
	}>;
	'teamUsers.remove':
		| Record<string, LitmosJsonValue>
		| {
				/** Litmos accepted the call; it answered with no body. */ success: true;
		  };
	'teams.create': {
		Id?: string | null;
		Name?: string | null;
		Description?: string | null;
		ParentTeamId?: string | null;
		TeamCodeForBulkImport?: string | null;
	};
	'teams.delete':
		| Record<string, LitmosJsonValue>
		| {
				/** Litmos accepted the call; it answered with no body. */ success: true;
		  };
	'teams.get': {
		Id?: string | null;
		Name?: string | null;
		Description?: string | null;
		ParentTeamId?: string | null;
		TeamCodeForBulkImport?: string | null;
	};
	'teams.list': Array<{
		Id?: string | null;
		Name?: string | null;
		Description?: string | null;
		ParentTeamId?: string | null;
		TeamCodeForBulkImport?: string | null;
	}>;
	'teams.listChildren': Array<{
		Id?: string | null;
		Name?: string | null;
		Description?: string | null;
		ParentTeamId?: string | null;
		TeamCodeForBulkImport?: string | null;
	}>;
	'teams.update':
		| Record<string, LitmosJsonValue>
		| {
				/** Litmos accepted the call; it answered with no body. */ success: true;
		  };
	'users.create': {
		Id?: string | null;
		UserName?: string | null;
		FirstName?: string | null;
		LastName?: string | null;
		FullName?: string | null;
		Email?: string | null;
		AccessLevel?: string | null;
		DisableMessages?: boolean | null;
		Active?: boolean | null;
		LastLogin?: string | null;
		IsCustomUserName?: boolean | null;
		SkipFirstLogin?: boolean | null;
		TimeZone?: string | null;
		CompanyName?: string | null;
		Title?: string | null;
		ExternalEmployeeId?: string | null;
		ManagerId?: string | null;
		OriginalId?: number | null;
	};
	'users.get': {
		Id?: string | null;
		UserName?: string | null;
		FirstName?: string | null;
		LastName?: string | null;
		FullName?: string | null;
		Email?: string | null;
		AccessLevel?: string | null;
		DisableMessages?: boolean | null;
		Active?: boolean | null;
		LastLogin?: string | null;
		IsCustomUserName?: boolean | null;
		SkipFirstLogin?: boolean | null;
		TimeZone?: string | null;
		CompanyName?: string | null;
		Title?: string | null;
		ExternalEmployeeId?: string | null;
		ManagerId?: string | null;
		OriginalId?: number | null;
	};
	'users.list': Array<{
		Id?: string | null;
		UserName?: string | null;
		FirstName?: string | null;
		LastName?: string | null;
		FullName?: string | null;
		Email?: string | null;
		AccessLevel?: string | null;
		DisableMessages?: boolean | null;
		Active?: boolean | null;
		LastLogin?: string | null;
		IsCustomUserName?: boolean | null;
		SkipFirstLogin?: boolean | null;
		TimeZone?: string | null;
		CompanyName?: string | null;
		Title?: string | null;
		ExternalEmployeeId?: string | null;
		ManagerId?: string | null;
		OriginalId?: number | null;
	}>;
	'users.listDetails': Array<{
		Id?: string | null;
		UserName?: string | null;
		FirstName?: string | null;
		LastName?: string | null;
		FullName?: string | null;
		Email?: string | null;
		AccessLevel?: string | null;
		DisableMessages?: boolean | null;
		Active?: boolean | null;
		LastLogin?: string | null;
		IsCustomUserName?: boolean | null;
		SkipFirstLogin?: boolean | null;
		TimeZone?: string | null;
		CompanyName?: string | null;
		Title?: string | null;
		ExternalEmployeeId?: string | null;
		ManagerId?: string | null;
		OriginalId?: number | null;
	}>;
	'users.listPage': {
		Pagination?: {
			BatchParam?: string | null;
			BatchSize?: number | null;
			Start?: number | null;
			TotalCount?: number | null;
		} | null;
		Items?: Array<{
			Id?: string | null;
			UserName?: string | null;
			FirstName?: string | null;
			LastName?: string | null;
			FullName?: string | null;
			Email?: string | null;
			AccessLevel?: string | null;
			DisableMessages?: boolean | null;
			Active?: boolean | null;
			LastLogin?: string | null;
			IsCustomUserName?: boolean | null;
			SkipFirstLogin?: boolean | null;
			TimeZone?: string | null;
			CompanyName?: string | null;
			Title?: string | null;
			ExternalEmployeeId?: string | null;
			ManagerId?: string | null;
			OriginalId?: number | null;
		}> | null;
	};
	'users.update':
		| Record<string, LitmosJsonValue>
		| {
				/** Litmos accepted the call; it answered with no body. */ success: true;
		  };
};
