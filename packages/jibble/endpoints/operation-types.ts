// Generated from Jibble's OpenAPI spec (https://docs.api.jibble.io/,
// fetched 2026-12-11); jibble-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type JibbleJsonValue =
	| null
	| boolean
	| number
	| string
	| JibbleJsonValue[]
	| { [key: string]: JibbleJsonValue | undefined };

export const JIBBLE_OPERATION_IDS = [
	'activities.create',
	'activities.list',
	'activities.update',
	'calendars.list',
	'clients.create',
	'clients.list',
	'groups.create',
	'groups.list',
	'groups.update',
	'holidays.create',
	'holidays.delete',
	'holidays.list',
	'hourEntries.list',
	'kiosks.create',
	'kiosks.get',
	'leaveBalances.list',
	'locations.create',
	'locations.delete',
	'locations.list',
	'locations.update',
	'members.archive',
	'members.create',
	'members.delete',
	'members.list',
	'members.update',
	'members.updatePosition',
	'members.updateRole',
	'organizations.list',
	'organizations.update',
	'payPeriodDefinitions.list',
	'payPeriods.get',
	'payPeriods.list',
	'payPeriods.updateStatus',
	'positions.create',
	'positions.list',
	'positions.update',
	'projects.clearClient',
	'projects.create',
	'projects.list',
	'projects.updatePeople',
	'reports.getTrackedTime',
	'roles.list',
	'schedules.create',
	'schedules.list',
	'schedules.update',
	'timeEntries.archive',
	'timeEntries.clockIn',
	'timeEntries.clockOut',
	'timeEntries.getLatest',
	'timeEntries.list',
	'timeEntries.update',
	'timeOff.create',
	'timeOff.list',
	'timeOff.update',
	'timeOff.updateStatus',
	'timeOffPolicies.list',
	'timeTracking.getTotals',
	'timeTracking.listPeople',
	'timeTracking.listRecentActivities',
	'timeTracking.listRecentProjects',
	'timesheets.getSummary',
	'timesheets.list',
] as const;

export type JibbleOperationId = (typeof JIBBLE_OPERATION_IDS)[number];

export type JibbleOperationInputs = {
	'activities.create': {
		name: string;
	};
	'activities.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'activities.update': {
		activityId: string;
		name: string;
	};
	'calendars.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'clients.create': {
		name: string;
		id: string;
	};
	'clients.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'groups.create': {
		name: string;
		id: string;
	};
	'groups.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'groups.update': {
		groupId: string;
		name: string;
	};
	'holidays.create': {
		name: string;
		date: string;
		calendarId: string;
	};
	'holidays.delete': {
		holidayId: string;
	};
	'holidays.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'hourEntries.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'kiosks.create': {
		locationId: string;
		name: string;
		masterPinCode: string;
		people?: Array<{
			personId?: string;
		}>;
	};
	'kiosks.get': {
		kioskId: string;
		expand?: string;
	};
	'leaveBalances.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
		requestDate?: string;
	};
	'locations.create': {
		name: string;
		address?: string;
		geoFence?: {
			radius?: number;
			units?: string;
		};
		coordinates?: {
			latitude?: number;
			longitude?: number;
		};
	};
	'locations.delete': {
		locationId: string;
	};
	'locations.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'locations.update': {
		locationId: string;
		name?: string;
		address?: string;
		status?: string;
		geoFence?: {
			radius?: number;
			units?: string;
		};
		coordinates?: {
			latitude?: number;
			longitude?: number;
		};
	};
	'members.archive': {
		personId: string;
		status: 'Removed';
	};
	'members.create': {
		id: string;
		email: string;
		fullName: string;
		'IPersonSetting/SendInviteEmail'?: boolean;
		code?: string;
	};
	'members.delete': {
		personId: string;
	};
	'members.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'members.update': {
		personId: string;
		fullName?: string;
		preferredName?: string;
		email?: string;
		phoneNumber?: string;
		countryCode?: string;
		groupId?: string;
		scheduleId?: string;
		locations?: Array<{
			locationId?: string;
		}>;
	};
	'members.updatePosition': {
		personId: string;
		positionId: string;
	};
	'members.updateRole': {
		personId: string;
		userRoles: Array<{
			userId?: string;
			roleId?: string;
		}>;
	};
	'organizations.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'organizations.update': {
		organizationId: string;
		'IOrganizationProfileSettings/CountryCode'?: string;
	};
	'payPeriodDefinitions.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'payPeriods.get': {
		payPeriodId: string;
		select?: string;
	};
	'payPeriods.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'payPeriods.updateStatus': {
		payPeriodId: string;
		newStatus: 'Approved' | 'Reopened' | 'Rejected';
	};
	'positions.create': {
		name: string;
	};
	'positions.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'positions.update': {
		positionId: string;
		name: string;
	};
	'projects.clearClient': {
		projectId: string;
		clientId: null;
	};
	'projects.create': {
		name: string;
		clientId?: string;
		locationId?: string;
		id: string;
	};
	'projects.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'projects.updatePeople': {
		projectId: string;
		units: Array<{
			unitId?: string;
			projectId?: string;
		}>;
	};
	'reports.getTrackedTime': {
		from: string;
		to: string;
		groupBy?: string;
		subGroupBy?: string;
		expand?: string;
		personids?: Array<string>;
		personIds?: Array<string>;
		projectids?: Array<string>;
		activityIds?: Array<string>;
		clientIds?: Array<string>;
		groupIds?: Array<string>;
		locationIds?: Array<string>;
		scheduleIds?: Array<string>;
	};
	'roles.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'schedules.create': {
		name: string;
		workArrangement: 'Fixed' | 'Flexible';
		daySchedules: Array<{
			day:
				| 'Monday'
				| 'Tuesday'
				| 'Wednesday'
				| 'Thursday'
				| 'Friday'
				| 'Saturday'
				| 'Sunday';
			from?: string;
			to?: string;
			duration?: string;
		}>;
		breaksType?: 'Paid' | 'Unpaid';
		breaks?: Array<{
			id: string;
			name?: string;
			duration?: string;
			allowToBeTakenFromTo?: boolean;
			from?: string;
			to?: string;
		}>;
	};
	'schedules.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'schedules.update': {
		scheduleId: string;
		name?: string;
	};
	'timeEntries.archive': {
		timeEntryId: string;
		status: 'Archived';
	};
	'timeEntries.clockIn': {
		id: string;
		personId: string;
		activityId?: string;
		projectId?: string;
		clientType: string;
		platform?: {
			clientVersion?: string;
			os?: string;
			deviceModel?: string;
			deviceName?: string;
		};
		coordinates?: {
			latitude?: number;
			longitude?: number;
		};
		locationId?: string;
		autoClockOutTime?: string;
	};
	'timeEntries.clockOut': {
		id: string;
		personId: string;
		clientType: string;
		platform?: {
			clientVersion?: string;
			os?: string;
			deviceModel?: string;
			deviceName?: string;
		};
	};
	'timeEntries.getLatest': {
		personId: string;
	};
	'timeEntries.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'timeEntries.update': {
		timeEntryId: string;
		activityId?: string;
		note?: string;
	};
	'timeOff.create': {
		startDate: string;
		endDate?: string;
		startTime?: string;
		endTime?: string;
		note?: string;
		personId: string;
		policyId: string;
	};
	'timeOff.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'timeOff.update': {
		requestId: string;
		startDate?: string;
		endDate?: string;
		note?: string;
	};
	'timeOff.updateStatus': {
		requestId: string;
		status: 'Approved' | 'Rejected' | 'Cancelled' | 'Pending';
	};
	'timeOffPolicies.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'timeTracking.getTotals': Record<string, never>;
	'timeTracking.listPeople': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
	};
	'timeTracking.listRecentActivities': {
		personId: string;
		count: number;
	};
	'timeTracking.listRecentProjects': {
		personId: string;
		count: number;
	};
	'timesheets.getSummary': {
		period: 'Day' | 'Week' | 'Month' | 'Custom';
		date: string;
		endDate?: string;
		personIds?: Array<string>;
	};
	'timesheets.list': {
		select?: string;
		expand?: string;
		filter?: string;
		count?: boolean;
		skip?: number;
		top?: number;
		orderby?: string;
		date: string;
		period: 'Day' | 'Week' | 'Month' | 'Custom';
	};
};

export type JibbleOperationOutputs = {
	'activities.create':
		| Record<string, JibbleJsonValue>
		| { ok: true; status: number; body?: unknown };
	'activities.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'activities.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'calendars.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'clients.create':
		| Record<string, JibbleJsonValue>
		| { ok: true; status: number; body?: unknown };
	'clients.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.create':
		| Record<string, JibbleJsonValue>
		| { ok: true; status: number; body?: unknown };
	'groups.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'holidays.create':
		| Record<string, JibbleJsonValue>
		| { ok: true; status: number; body?: unknown };
	'holidays.delete':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: JibbleJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'holidays.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'hourEntries.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'kiosks.create':
		| Record<string, JibbleJsonValue>
		| { ok: true; status: number; body?: unknown };
	'kiosks.get':
		| Record<string, JibbleJsonValue>
		| { ok: true; status: number; body?: unknown };
	'leaveBalances.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locations.create':
		| Record<string, JibbleJsonValue>
		| { ok: true; status: number; body?: unknown };
	'locations.delete':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: JibbleJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locations.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locations.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'members.archive':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'members.create':
		| Record<string, JibbleJsonValue>
		| { ok: true; status: number; body?: unknown };
	'members.delete':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: JibbleJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'members.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'members.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'members.updatePosition':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'members.updateRole':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'organizations.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'organizations.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'payPeriodDefinitions.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payPeriods.get':
		| Record<string, JibbleJsonValue>
		| { ok: true; status: number; body?: unknown };
	'payPeriods.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payPeriods.updateStatus':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'positions.create':
		| Record<string, JibbleJsonValue>
		| { ok: true; status: number; body?: unknown };
	'positions.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'positions.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'projects.clearClient':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'projects.create':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'projects.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projects.updatePeople':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'reports.getTrackedTime':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'roles.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'schedules.create':
		| Record<string, JibbleJsonValue>
		| { ok: true; status: number; body?: unknown };
	'schedules.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'schedules.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'timeEntries.archive':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'timeEntries.clockIn':
		| {
				ok?: boolean | null;
				status?: number | null;
				body?: JibbleJsonValue | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeEntries.clockOut':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'timeEntries.getLatest':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeEntries.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeEntries.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'timeOff.create':
		| Record<string, JibbleJsonValue>
		| { ok: true; status: number; body?: unknown };
	'timeOff.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeOff.update':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'timeOff.updateStatus':
		| (
				| {
						ok?: boolean | null;
						status?: number | null;
						body?: JibbleJsonValue | null;
				  }
				| { ok: true; status: number; body?: unknown }
		  )
		| {
				/** Jibble accepted the call; it answered with no body. */ success: true;
		  };
	'timeOffPolicies.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeTracking.getTotals':
		| Record<string, JibbleJsonValue>
		| { ok: true; status: number; body?: unknown };
	'timeTracking.listPeople':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeTracking.listRecentActivities':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeTracking.listRecentProjects':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.getSummary':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.list':
		| {
				value?: Array<Record<string, JibbleJsonValue>> | null;
				'@odata.count'?: number | null;
				'@odata.nextLink'?: string | null;
				'@odata.context'?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
