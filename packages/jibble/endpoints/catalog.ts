// Generated with endpoints/operation-types.ts from Jibble's OpenAPI spec:
// one entry per operation in jibble-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { jibbleSchemaEntry } from './openapi-schema';
import { createJibbleOperation as op } from './operations';

export const jibbleEndpointsNested = {
	activities: {
		create: op('activities.create'),
		list: op('activities.list'),
		update: op('activities.update'),
	},
	calendars: {
		list: op('calendars.list'),
	},
	clients: {
		create: op('clients.create'),
		list: op('clients.list'),
	},
	groups: {
		create: op('groups.create'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	holidays: {
		create: op('holidays.create'),
		delete: op('holidays.delete'),
		list: op('holidays.list'),
	},
	hourEntries: {
		list: op('hourEntries.list'),
	},
	kiosks: {
		create: op('kiosks.create'),
		get: op('kiosks.get'),
	},
	leaveBalances: {
		list: op('leaveBalances.list'),
	},
	locations: {
		create: op('locations.create'),
		delete: op('locations.delete'),
		list: op('locations.list'),
		update: op('locations.update'),
	},
	members: {
		archive: op('members.archive'),
		create: op('members.create'),
		delete: op('members.delete'),
		list: op('members.list'),
		update: op('members.update'),
		updatePosition: op('members.updatePosition'),
		updateRole: op('members.updateRole'),
	},
	organizations: {
		list: op('organizations.list'),
		update: op('organizations.update'),
	},
	payPeriodDefinitions: {
		list: op('payPeriodDefinitions.list'),
	},
	payPeriods: {
		get: op('payPeriods.get'),
		list: op('payPeriods.list'),
		updateStatus: op('payPeriods.updateStatus'),
	},
	positions: {
		create: op('positions.create'),
		list: op('positions.list'),
		update: op('positions.update'),
	},
	projects: {
		clearClient: op('projects.clearClient'),
		create: op('projects.create'),
		list: op('projects.list'),
		updatePeople: op('projects.updatePeople'),
	},
	reports: {
		getTrackedTime: op('reports.getTrackedTime'),
	},
	roles: {
		list: op('roles.list'),
	},
	schedules: {
		create: op('schedules.create'),
		list: op('schedules.list'),
		update: op('schedules.update'),
	},
	timeEntries: {
		archive: op('timeEntries.archive'),
		clockIn: op('timeEntries.clockIn'),
		clockOut: op('timeEntries.clockOut'),
		getLatest: op('timeEntries.getLatest'),
		list: op('timeEntries.list'),
		update: op('timeEntries.update'),
	},
	timeOff: {
		create: op('timeOff.create'),
		list: op('timeOff.list'),
		update: op('timeOff.update'),
		updateStatus: op('timeOff.updateStatus'),
	},
	timeOffPolicies: {
		list: op('timeOffPolicies.list'),
	},
	timeTracking: {
		getTotals: op('timeTracking.getTotals'),
		listPeople: op('timeTracking.listPeople'),
		listRecentActivities: op('timeTracking.listRecentActivities'),
		listRecentProjects: op('timeTracking.listRecentProjects'),
	},
	timesheets: {
		getSummary: op('timesheets.getSummary'),
		list: op('timesheets.list'),
	},
} as const;

export const jibbleEndpointSchemas = {
	'activities.create': jibbleSchemaEntry('activities.create'),
	'activities.list': jibbleSchemaEntry('activities.list'),
	'activities.update': jibbleSchemaEntry('activities.update'),
	'calendars.list': jibbleSchemaEntry('calendars.list'),
	'clients.create': jibbleSchemaEntry('clients.create'),
	'clients.list': jibbleSchemaEntry('clients.list'),
	'groups.create': jibbleSchemaEntry('groups.create'),
	'groups.list': jibbleSchemaEntry('groups.list'),
	'groups.update': jibbleSchemaEntry('groups.update'),
	'holidays.create': jibbleSchemaEntry('holidays.create'),
	'holidays.delete': jibbleSchemaEntry('holidays.delete'),
	'holidays.list': jibbleSchemaEntry('holidays.list'),
	'hourEntries.list': jibbleSchemaEntry('hourEntries.list'),
	'kiosks.create': jibbleSchemaEntry('kiosks.create'),
	'kiosks.get': jibbleSchemaEntry('kiosks.get'),
	'leaveBalances.list': jibbleSchemaEntry('leaveBalances.list'),
	'locations.create': jibbleSchemaEntry('locations.create'),
	'locations.delete': jibbleSchemaEntry('locations.delete'),
	'locations.list': jibbleSchemaEntry('locations.list'),
	'locations.update': jibbleSchemaEntry('locations.update'),
	'members.archive': jibbleSchemaEntry('members.archive'),
	'members.create': jibbleSchemaEntry('members.create'),
	'members.delete': jibbleSchemaEntry('members.delete'),
	'members.list': jibbleSchemaEntry('members.list'),
	'members.update': jibbleSchemaEntry('members.update'),
	'members.updatePosition': jibbleSchemaEntry('members.updatePosition'),
	'members.updateRole': jibbleSchemaEntry('members.updateRole'),
	'organizations.list': jibbleSchemaEntry('organizations.list'),
	'organizations.update': jibbleSchemaEntry('organizations.update'),
	'payPeriodDefinitions.list': jibbleSchemaEntry('payPeriodDefinitions.list'),
	'payPeriods.get': jibbleSchemaEntry('payPeriods.get'),
	'payPeriods.list': jibbleSchemaEntry('payPeriods.list'),
	'payPeriods.updateStatus': jibbleSchemaEntry('payPeriods.updateStatus'),
	'positions.create': jibbleSchemaEntry('positions.create'),
	'positions.list': jibbleSchemaEntry('positions.list'),
	'positions.update': jibbleSchemaEntry('positions.update'),
	'projects.clearClient': jibbleSchemaEntry('projects.clearClient'),
	'projects.create': jibbleSchemaEntry('projects.create'),
	'projects.list': jibbleSchemaEntry('projects.list'),
	'projects.updatePeople': jibbleSchemaEntry('projects.updatePeople'),
	'reports.getTrackedTime': jibbleSchemaEntry('reports.getTrackedTime'),
	'roles.list': jibbleSchemaEntry('roles.list'),
	'schedules.create': jibbleSchemaEntry('schedules.create'),
	'schedules.list': jibbleSchemaEntry('schedules.list'),
	'schedules.update': jibbleSchemaEntry('schedules.update'),
	'timeEntries.archive': jibbleSchemaEntry('timeEntries.archive'),
	'timeEntries.clockIn': jibbleSchemaEntry('timeEntries.clockIn'),
	'timeEntries.clockOut': jibbleSchemaEntry('timeEntries.clockOut'),
	'timeEntries.getLatest': jibbleSchemaEntry('timeEntries.getLatest'),
	'timeEntries.list': jibbleSchemaEntry('timeEntries.list'),
	'timeEntries.update': jibbleSchemaEntry('timeEntries.update'),
	'timeOff.create': jibbleSchemaEntry('timeOff.create'),
	'timeOff.list': jibbleSchemaEntry('timeOff.list'),
	'timeOff.update': jibbleSchemaEntry('timeOff.update'),
	'timeOff.updateStatus': jibbleSchemaEntry('timeOff.updateStatus'),
	'timeOffPolicies.list': jibbleSchemaEntry('timeOffPolicies.list'),
	'timeTracking.getTotals': jibbleSchemaEntry('timeTracking.getTotals'),
	'timeTracking.listPeople': jibbleSchemaEntry('timeTracking.listPeople'),
	'timeTracking.listRecentActivities': jibbleSchemaEntry(
		'timeTracking.listRecentActivities',
	),
	'timeTracking.listRecentProjects': jibbleSchemaEntry(
		'timeTracking.listRecentProjects',
	),
	'timesheets.getSummary': jibbleSchemaEntry('timesheets.getSummary'),
	'timesheets.list': jibbleSchemaEntry('timesheets.list'),
} satisfies RequiredPluginEndpointSchemas<typeof jibbleEndpointsNested>;

export const jibbleEndpointMeta = {
	'activities.create': {
		riskLevel: 'write',
		description: '<p>Create new <code>Activity</code> object.</p>.',
	},
	'activities.list': {
		riskLevel: 'read',
		description:
			'<p>Retrieve all <code>Activity</code> object from organization.</p>.',
	},
	'activities.update': {
		riskLevel: 'write',
		description: '<p>Create new <code>Activity</code> object.</p>.',
	},
	'calendars.list': {
		riskLevel: 'read',
		description: '<p>Lists all availabel calendars.</p>.',
	},
	'clients.create': {
		riskLevel: 'write',
		description: '<p>Add <code>Client</code> to the organization.</p>.',
	},
	'clients.list': {
		riskLevel: 'read',
		description: '<p>Get all <code>Clients</code> from the organization.</p>.',
	},
	'groups.create': {
		riskLevel: 'write',
		description: '<p>Add new <code>Group</code> object.</p>.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'<p>Get all <code>Groups</code> on the organization that the current <code>Person Access Token</code> is allowed to access.</p>.',
	},
	'groups.update': {
		riskLevel: 'write',
		description: 'Change Group Name.',
	},
	'holidays.create': {
		riskLevel: 'write',
		description: '<p>Adds new Calendar Day (Holiday) to the calendar.</p>.',
	},
	'holidays.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'<p>Deletes particular Calendar Day (Holiday) by given calendar day Id.</p>.',
	},
	'holidays.list': {
		riskLevel: 'read',
		description:
			'<p>Lists all Calendar Days (Holidays) that calendar has.</p>.',
	},
	'hourEntries.list': {
		riskLevel: 'read',
		description:
			'<p>List of Hour Entries. Please see the documentation on how <code>$filter</code> works, to be able to get data you need in one request rather than perform several:</p> <p><a href="https://learn.microsoft.com/en-us/odata/concepts/queryoptions-overview">OData Query Options</a></p> <ul> <li><p><code>$filter=(date ge 2024-06-10 and belongsToDate lt 2024-06-13)</code> will return all Hour Entries between 10th of June to 12th of June (because operator <code>lt</code> stands for <code>less than</code>).</p> </li> <li><p><code>$filter=(date eq 2024-06-13 and personId eq 5d3a37e7-64a8-411a-9a1e-056c149a13fc)</code> will return Hour Entries for Person with Id <code>5d3a37e7-64a8-411a-9a1e-056c149a13fc</code> for 13th of June.</p> </li> </ul>.',
	},
	'kiosks.create': {
		riskLevel: 'destructive',
		description: '<p>Creates a <code>Kiosk</code> object.</p>.',
	},
	'kiosks.get': {
		riskLevel: 'read',
		description: '<p>Get All the Kiosks from an Organization</p>.',
	},
	'leaveBalances.list': {
		riskLevel: 'read',
		description: 'Leave Balance.',
	},
	'locations.create': {
		riskLevel: 'destructive',
		description: '<p>Create new <code>Location</code> Object.</p>.',
	},
	'locations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: '<p>Deletes <code>Location</code> object.</p>.',
	},
	'locations.list': {
		riskLevel: 'read',
		description:
			"<p>This HTTP GET request retrieves a list of locations from the specified workspace, excluding those with a status of 'Archived'. The response includes the ID, name, code, address, geofence, and coordinates for each location.</p>.",
	},
	'locations.update': {
		riskLevel: 'destructive',
		description:
			'<p>Edit <code>Location</code> object. Note that all fields in request are optional. </p> <p><code>status</code> can be <code>Active</code> or <code>Archived</code></p>.',
	},
	'members.archive': {
		riskLevel: 'destructive',
		description:
			'<p>Archives the specified member, deactivating their access without permanently deleting their data.</p>.',
	},
	'members.create': {
		riskLevel: 'destructive',
		description:
			'<p>Creates a new member and optionally sends an invitation email.</p> <p>The <code>IPersonSetting/SendInviteEmail</code> parameter is optional. If set to <code>true</code>, an email invitation will be sent to the specified address.</p>.',
	},
	'members.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'<p>Permanently deletes the specified member.<br /><strong>Note:</strong> This action is irreversible.</p>.',
	},
	'members.list': {
		riskLevel: 'read',
		description:
			'<p>Retrieves people associated with the organization.</p> <p>OData query parameters (e.g., <code>$filter</code>, <code>$expand</code>) are available to enable more precise data retrieval.</p> <p>Refer to the request examples for implementation details.</p>.',
	},
	'members.update': {
		riskLevel: 'destructive',
		description: '<p>Edits an existing member’s data.</p>.',
	},
	'members.updatePosition': {
		riskLevel: 'destructive',
		description:
			'<p>Assigns <code>Position</code> to a <code>Member</code>.</p> <p>URL contains <code>memberId</code>, while body - <code>positionId</code>.</p>.',
	},
	'members.updateRole': {
		riskLevel: 'destructive',
		description: 'Change Members Role.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description:
			'<p>Retrieve all the organizations for a given <code>User Access Token</code>.</p>.',
	},
	'organizations.update': {
		riskLevel: 'destructive',
		description:
			'<p>Update <code>Organization</code> settings if the <code>Person Access Token</code> has permissions.</p>.',
	},
	'payPeriodDefinitions.list': {
		riskLevel: 'read',
		description:
			'<p>Lists all available <code>Approval</code> configurations.</p> <h2 id="field-descriptions">Field Descriptions</h2> <ul> <li><p><strong>name</strong> (string):<br />Displayed name of the pay period definition.</p> </li> <li><p><strong>cycle</strong> (string):<br />Pay period cycle type. Allowed values include:</p> <ul> <li><code>Monthly</code> – every month.</li> <li><code>TwiceInMonth</code> – twice in a month.</li> <li><code>OnceInTwoWeeks</code> – once every two weeks.</li> <li><code>Weekly</code> – once a week.</li> </ul> </li> <li><p><strong>startAtDayOfWeek</strong> (string):<br />The day of the week when the pay period starts. Required for <code>OnceInTwoWeeks</code> and <code>Weekly</code> cycles.</p> </li> <li><p><strong>startFromDate</strong> (string):<br />The starting date (in YYYY-MM-DD format) for the first pay period. Required for the <code>OnceInTwoWeeks</code> cycle.</p> </li> <li><p><strong>startAtDayNumberFirst</strong> (integer):<br />The day number in the month when the pay period begins. Required for <code>Monthly</code> and <code>TwiceInMonth</code> cycles. Use <code>-1</code> to indicate the last day of the month.</p> </li> <li><p><strong>startAtDayNumberSecond</strong> (integer):<br />The day number in the month when the second pay period begins, applicable only for the <code>TwiceInMonth</code> cycle. Use <code>-1</code> to indicate the last day of the month.</p> </li> <li><p><strong>createdAt</strong> (string):<br />ISO 8601 formatted timestamp representing when the pay period definition was created.</p> </li> <li><p><strong>updatedAt</strong> (string):<br />ISO 8601 formatted timestamp representing the last update to the pay period definition.</p> </li> <li><p><strong>default</strong> (boolean):<br />Indicates if this pay period definition is applied by default to all members in the organization (unless an alternative is explicitly set).</p> </li> <li><p><strong>id</strong> (string):<br />Unique identifier for the pay period definition.</p> </li> </ul>.',
	},
	'payPeriods.get': {
		riskLevel: 'read',
		description:
			'<p>Gets detailed information of <code>Approval</code> with breakdown per day.</p> <h2 id="response-fields-description">Response fields description</h2> <ul> <li><p><strong>id</strong> </p> <p> Unique identifier for the pay period (typically a GUID).</p> </li> <li><p><strong>startDate</strong> </p> <p> The starting date of the pay period in ISO 8601 format (<code>YYYY-MM-DD</code>).</p> </li> <li><p><strong>endDate</strong> </p> <p> The ending date of the pay period in ISO 8601 format (<code>YYYY-MM-DD</code>).</p> </li> <li><p><strong>status</strong> </p> <p> The current status of the pay period (e.g., <code>"Open"</code>).</p> </li> <li><p><strong>locked</strong> </p> <p> A boolean value indicating whether the pay period is locked for modifications.</p> </li> <li><p><strong>person</strong> </p> <p> An object containing details about the employee associated with the pay period.</p> </li> <li><p><strong>days</strong> </p> <p> An array of objects, each representing detailed time tracking data for a specific day within the pay period.</p> </li> <li><p><strong>totals</strong> </p> <p> An object aggregating total hours and durations over the entire pay period.</p> </li> </ul> <h3 id="day-object-fields-within-the-days-array">Day Object Fields (within the <code>days</code> Array)</h3> <ul> <li><p><strong>date</strong> </p> <p> The specific date for the record, in ISO 8601 format (<code>YYYY-MM-DD</code>).</p> </li> <li><p><strong>timeOffHours</strong> </p> <p> An object providing details about time off:</p> <ul> <li><p><strong>paidTimeOff</strong>: Duration of paid time off (ISO 8601 duration format).</p> </li> <li><p><strong>unpaidTimeOff</strong>: Duration of unpaid time off.</p> </li> <li><p><strong>isRestDay</strong>: Boolean indicating if the day is a designated rest day.</p> </li> <li><p><strong>holidays</strong>: Array listing any holidays observed on this day.</p> </li> <li><p><strong>shortDays</strong>: Array indicating if the day is considered a shortened workday.</p> </li> <li><p><strong>types</strong>: Array listing types or categories of time off.</p> </li> </ul> </li> <li><p><strong>payrollHours</strong> </p> <p> An object representing payroll hours:</p> <ul> <li><p><strong>value</strong>: Duration of payroll hours (ISO 8601 duration format).</p> </li> <li><p><strong>timeId</strong>: Identifier for the time record (can be <code>null</code>).</p> </li> </ul> </li> <li><p><strong>regularHours</strong> </p> <p> An object representing regular working hours with similar subfields as <code>payrollHours</code>.</p> </li> <li><p><strong>breaks</strong> </p> <p> An object representing the total break duration during the day.</p> </li> <li><p><strong>timeOff</strong> </p> <p> An object representing any additional time off recorded for the day.</p> </li> <li><p><strong>autoDeductions</strong> </p> <p> An object representing automatically applied deductions (e.g., for breaks or lunch).</p> </li> <li><p><strong>trackedHours</strong> </p> <p> An object representing the total tracked hours for the day.</p> </li> <li><p><strong>workedHours</strong> </p> <p> An object representing the total worked hours for the day.</p> </li> <li><p><strong>dailyOvertime</strong> </p> <p> An object representing overtime accrued during the day.</p> </li> <li><p><strong>dailyDoubleOvertime</strong> </p> <p> An object representing double overtime hours accrued during the day.</p> </li> <li><p><strong>restDayOvertime</strong> </p> <p> An object representing overtime accrued on a rest day.</p> </li> <li><p><strong>publicHolidayOvertime</strong> </p> <p> An object representing overtime accrued on public holidays.</p> </li> <li><p><strong>weeklyOvertime</strong> </p> <p> An object representing overtime accrued on a weekly basis.</p> </li> <li><p><strong>added</strong> </p> <p> An object representing any additional hours manually added (if any).</p> </li> <li><p><strong>breaksDetails</strong> </p> <p> An array that provides detailed breakdowns of break periods.</p> </li> </ul> <h3 id="totals-object-fields">Totals Object Fields</h3> <ul> <li><p><strong>payrollHours</strong> </p> <p> Total payroll hours for the pay period (ISO 8601 duration).</p> </li> <li><p><strong>regularHours</strong> </p> <p> Total regular working hours for the pay period.</p> </li> <li><p><strong>breaks</strong> </p> <p> Total break duration across the pay period.</p> </li> <li><p><strong>timeOff</strong> </p> <p> Total time off recorded during the pay period.</p> </li> <li><p><strong>autoDeductions</strong> </p> <p> Total amount of automatic deductions applied during the pay period.</p> </li> <li><p><strong>trackedHours</strong> </p> <p> Total tracked hours over the entire pay period.</p> </li> <li><p><strong>workedHours</strong> </p> <p> Total worked hours for the pay period.</p> </li> <li><p><strong>dailyOvertime</strong> </p> <p> Aggregate of daily overtime hours.</p> </li> <li><p><strong>dailyDoubleOvertime</strong> </p> <p> Aggregate of daily double overtime hours.</p> </li> <li><p><strong>restDayOvertime</strong> </p> <p> Total overtime accrued on rest days.</p> </li> <li><p><strong>publicHolidayOvertime</strong> </p> <p> Total overtime accrued on public holidays.</p> </li> <li><p><strong>weeklyOvertime</strong> </p> <p> Total overtime accrued on a weekly basis.</p> </li> <li><p><strong>added</strong> </p> <p> Any additional hours added for the pay period (may be <code>null</code>).</p> </li> <li><p><strong>breaksDetails</strong> </p> <p> Detailed breakdown of all breaks taken during the pay period.</p> </li> </ul>.',
	},
	'payPeriods.list': {
		riskLevel: 'read',
		description:
			'<p>Get Summary of an <code>Approval Periods</code> for members.</p> <h2 id="response-fields-description">Response fields description</h2> <ul> <li><p><strong>id</strong> (string):<br />Unique identifier for the pay period entry.</p> </li> <li><p><strong>endDate</strong> (string):<br />The end date of the pay period in <code>YYYY-MM-DD</code> format.</p> </li> <li><p><strong>startDate</strong> (string):<br />The start date of the pay period in <code>YYYY-MM-DD</code> format.</p> </li> <li><p><strong>start</strong> (string):<br />The start timestamp of the pay period in ISO 8601 format.</p> </li> <li><p><strong>end</strong> (string):<br />The end timestamp of the pay period in ISO 8601 format.</p> </li> <li><p><strong>trackedTime</strong> (string):<br />Total duration tracked for the pay period, represented in ISO 8601 duration format (e.g., "P7D").</p> </li> <li><p><strong>regularTime</strong> (string):<br />Duration of regular working time in ISO 8601 duration format (e.g., "P2DT8H").</p> </li> <li><p><strong>overtime</strong> (string):<br />Duration of overtime worked, represented in ISO 8601 duration format (e.g., "P4DT9H").</p> </li> <li><p><strong>timeOff</strong> (string):<br />Duration of time off taken during the pay period in ISO 8601 duration format (e.g., "PT0S").</p> </li> <li><p><strong>createdAt</strong> (string):<br />ISO 8601 formatted timestamp indicating when the pay period entry was created.</p> </li> <li><p><strong>updatedAt</strong> (string):<br />ISO 8601 formatted timestamp indicating the last update to the pay period entry.</p> </li> <li><p><strong>status</strong> (string):<br />Current status of the pay period. Possible values include:</p> <ul> <li><code>Open</code> – Time entries and payroll hours can be adjusted.</li> <li><code>Submitted</code> – Time entries and payroll hours are locked until further action.</li> <li><code>Approved</code> – Time entries and payroll hours are locked until further action.</li> <li><code>Rejected</code> – Time entries and payroll hours can be adjusted immediately without needing to reopen.</li> <li><code>Reopened</code> – Time entries and payroll hours can be adjusted.</li> <li><code>InProgress</code> – The pay period cycle is ongoing; time entries and payroll hours can be adjusted, but the pay period cannot be submitted, approved, or rejected.</li> </ul> </li> <li><p><strong>locked</strong> (boolean):<br />Indicates whether the pay period is locked (<code>true</code>) or not (<code>false</code>).</p> </li> <li><p><strong>personId</strong> (string):<br />Unique identifier for the person associated with this pay period.</p> </li> <li><p><strong>scheduleId</strong> (string):<br />Unique identifier for the schedule linked to the pay period.</p> </li> <li><p><strong>person</strong> (object):<br />Contains additional details about the person.</p> <ul> <li><strong>fullName</strong> (string):<br />The full name of the person.</li> <li><strong>pictureId</strong> (string|null):<br />Identifier for the person\'s profile picture. Can be <code>null</code> if not available.</li> <li><strong>position</strong> (string|null):<br />The person\'s job position. May be <code>null</code> if not set.</li> <li><strong>groupId</strong> (string|null):<br />Identifier for the group the person belongs to, if applicable.</li> <li><strong>status</strong> (string):<br />Current status of the person (e.g., "PendingInvitation").</li> </ul> </li> </ul>.',
	},
	'payPeriods.updateStatus': {
		riskLevel: 'destructive',
		description:
			'<p>Changes status of the <code>PayPeriod</code></p> <h2 id="field-descriptions">Field Descriptions</h2> <ul> <li>newStatus (string, enum):<br /> Status to set. Possible values: <code>Approved</code>, <code>Reopened</code>, <code>Rejected</code>.</li> </ul>.',
	},
	'positions.create': {
		riskLevel: 'write',
		description:
			'<p>Creates new <code>Position</code> with provided <code>name</code>.</p>.',
	},
	'positions.list': {
		riskLevel: 'read',
		description:
			'<p>Gets all available <code>Positions</code> in the Organization.</p>.',
	},
	'positions.update': {
		riskLevel: 'write',
		description:
			'<p>Edits <code>Position</code> details. URL contains <code>positionId</code>.</p>.',
	},
	'projects.clearClient': {
		riskLevel: 'destructive',
		description: '<p>Update a <code>Project</code>.</p>.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: '<p>Create a <code>Project</code> object</p>.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: '<p>Get all <code>Projects</code> from organization</p>.',
	},
	'projects.updatePeople': {
		riskLevel: 'destructive',
		description: 'Add Person to Project.',
	},
	'reports.getTrackedTime': {
		riskLevel: 'read',
		description:
			'<p>This is generic endpoint for getting time tracking reports.</p> <p>Use <code>groupBy</code> and <code>subGroupBy</code> parameters to group the data. <code>subGroup</code> can be <code>None</code> which will return the data with only one level of grouping (e.g. group by Members only).</p> <p>Use OData <code>&amp;$expand=Subject,Items($expand=Subject)</code> parameter to expand properties by which data was grouped. <code>Subject</code> would be <code>groupBy</code> entity and <code>Items.Subject</code> would be <code>subGroupBy</code> entity.</p> <p>Data could be also filtered by PersonIds, ActivityIds, ProcjectIds, ClientIds, GroupIds, LocationIds and ScheduleIds. Note that you could use multiple parameters with smae name to filter by more that one entity, e.g. <code>&amp;activityIds=xxx&amp;activityIds=yyy...</code></p>.',
	},
	'roles.list': {
		riskLevel: 'read',
		description: '<p>List roles available to be set fro members.</p>.',
	},
	'schedules.create': {
		riskLevel: 'write',
		description:
			'<p>Create a <code>Schedule</code> Object.</p> <h4 id="request-body">Request Body</h4> <ul> <li><p><code>name</code> (string): <strong>Required</strong>. Display name of the schedule</p> </li> <li><p><code>workArrangement</code> (string, enum): Possible values: <code>Fixed, Flexible</code>. If <code>Fixed</code> value is set, then in <code>daySchedule</code> array items required to have fields <code>from</code> and <code>to</code>. If <code>Flexible</code>, then <code>duration</code> is reqiured for items in <code>daySchedule</code></p> </li> <li><p><code>daySchedules</code> (array): Settings for particular day</p> <ul> <li><p><code>day</code> (string): Day of the week</p> </li> <li><p><code>from</code> (string, HH:MM:SS format): Time of the day from which fixed day should start</p> </li> <li><p><code>to</code> (string, HH:MM:SS format): Time of the end of the fixed day</p> </li> <li><p><code>duration</code> (string, <a href="https://en.wikipedia.org/wiki/ISO_8601#Durations">ISO 8601</a>) : Duration of the flexible day</p> </li> </ul> </li> <li><p><code>breaksType</code> (string, enum): Possiblevalues: <code>Paid</code>, <code>Unpaid</code>. Only one type of break per schedule.</p> </li> <li><p><code>breaks</code> (array): Collection of breaks</p> <ul> <li><p><code>id</code> (uuid): Required. Unique Id of the break.</p> </li> <li><p><code>name</code> (string): Display name of the break.</p> </li> <li><p><code>duration</code> (string, <a href="https://en.wikipedia.org/wiki/ISO_8601#Durations">ISO 8601</a>): Duration of the break.</p> </li> <li><p><code>allowToBeTakenFromTo</code> (bool): Optional. Flag indicating if break can be anytime or during particular time of the day (see <code>from</code> and <code>to</code> fields below).</p> </li> <li><p><code>from</code> (string, HH:MM:SS format): Optional. Time of the day since when break can be taken.</p> </li> <li><p><code>to</code> (string, HH:MM:SS format): Optional. Time of the day until when break can be taken.</p> </li> </ul> </li> </ul>.',
	},
	'schedules.list': {
		riskLevel: 'read',
		description: '<p>Get the <code>Schedules</code> of an organization.</p>.',
	},
	'schedules.update': {
		riskLevel: 'write',
		description: '<p>Updates a <code>Schedule</code>.</p>.',
	},
	'timeEntries.archive': {
		riskLevel: 'destructive',
		description: 'Delete Time Entry.',
	},
	'timeEntries.clockIn': {
		riskLevel: 'destructive',
		description: 'Clock In.',
	},
	'timeEntries.clockOut': {
		riskLevel: 'destructive',
		description: 'Clock Out.',
	},
	'timeEntries.getLatest': {
		riskLevel: 'read',
		description: 'Get the Latest Time Entry.',
	},
	'timeEntries.list': {
		riskLevel: 'read',
		description:
			'<p>List of time entries. Please see the docs of how <code>$filter</code> works, to be able to get data you need in one request rather than perform several:</p> <p><a href="https://learn.microsoft.com/en-us/odata/concepts/queryoptions-overview">OData Query Options</a></p> <p>Examples:</p> <ul> <li><p><code>$filter=(belongsToDate ge 2024-06-10 and belongsToDate lt 2024-06-13)</code> will return all Time Entries between 10th of June to 12th of June (because operator <code>lt</code> stands for <code>less than</code>).</p> </li> <li><p><code>$filter=(belongsToDate eq 2024-06-13 and personId eq 5d3b37e7-64a8-411a-9a1e-056c149a13fc)</code> will return Time Entries for Person with Id <code>5d3b37e7-64a8-411a-9a1e-056c149a13fc</code> for 13th of June.</p> </li> </ul>.',
	},
	'timeEntries.update': {
		riskLevel: 'destructive',
		description: 'Update Time Entry.',
	},
	'timeOff.create': {
		riskLevel: 'destructive',
		description:
			'<h3 id="create-time-off-request">Create Time Off request</h3> <p>This endpoint allows you to create a new time off request for a person for a specific Time Off Policy.</p> <h4 id="request-body">Request Body</h4> <ul> <li><p><code>startDate</code> (string): For full day leave policies. The start date of the time off request.</p> </li> <li><p><code>endDate</code> (string): For full day leave policies. The end date of the time off request.</p> </li> <li><p><code>startTime</code> (string): For hourly leave policies. The start time of the time off request.</p> </li> <li><p><code>endTime</code> (string): For hourly leave policies. The end time of the time off request.</p> </li> <li><p><code>note</code> (string): Additional notes for the time off request.</p> </li> <li><p><code>personId</code> (string): The ID of the person for whom the time off request is being created.</p> </li> <li><p><code>policyId</code> (string): The ID of the policy associated with the time off request.</p> </li> </ul>.',
	},
	'timeOff.list': {
		riskLevel: 'read',
		description:
			'<p>Get Time Offs. <a href="https://learn.microsoft.com/en-us/odata/concepts/queryoptions-overview">OData query parameters</a> are supported. Please see the request examples for the usage of the parameters.</p>.',
	},
	'timeOff.update': {
		riskLevel: 'destructive',
		description: 'Edit Time Off request.',
	},
	'timeOff.updateStatus': {
		riskLevel: 'destructive',
		description:
			'<p>Possible values for <code>status</code>: <code>Approved</code>, <code>Cancelled</code>, <code>Rejected</code>, <code>Pending</code></p>.',
	},
	'timeOffPolicies.list': {
		riskLevel: 'read',
		description:
			'<p>Get all organization time off policies. <a href="https://learn.microsoft.com/en-us/odata/concepts/queryoptions-overview">OData query parameters</a> are supported.</p>.',
	},
	'timeTracking.getTotals': {
		riskLevel: 'read',
		description:
			'<p>Returns a real-time count of people currently clocked <strong>in</strong>, <strong>out</strong>, or <strong>on a break</strong>, filtered by the provided scope and optional identifiers.</p> <h3 id="odata-query-parameters">OData Query Parameters</h3> <div class="click-to-expand-wrapper is-table-wrapper"><table> <thead> <tr> <th>Name</th> <th>Type</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>kioskId</code></td> <td><code>uuid</code></td> <td>Optional filter for a specific kiosk.</td> </tr> <tr> <td><code>personFullName</code></td> <td><code>string</code></td> <td>Case-insensitive substring match on person’s full name.</td> </tr> <tr> <td><code>groupId</code></td> <td><code>uuid</code></td> <td>Optional filter by group.</td> </tr> <tr> <td><code>locationId</code></td> <td><code>uuid</code></td> <td>Optional filter by location.</td> </tr> <tr> <td><code>scheduleId</code></td> <td><code>uuid</code></td> <td>Optional filter by schedule.</td> </tr> <tr> <td><code>scope</code></td> <td><code>string, enum</code></td> <td>Possible values: <code>me</code> – only the current user; <code>everyone</code> – all users; <code>managedByMe</code> – users managed by the current user</td> </tr> </tbody> </table> </div><h2 id="response-fields">Response Fields</h2> <p>The API returns a real-time summary of user attendance status:</p> <div class="click-to-expand-wrapper is-table-wrapper"><table> <thead> <tr> <th>Field</th> <th>Type</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>totalCount</code></td> <td><code>int</code></td> <td>Total number of members that satisfies filtering conditions.</td> </tr> <tr> <td><code>inCount</code></td> <td><code>int</code></td> <td>Number of users currently <strong>clocked</strong> <strong>in</strong> (filtered)<strong>.</strong></td> </tr> <tr> <td><code>outCount</code></td> <td><code>int</code></td> <td>Number of users currently <strong>clocked out</strong> (filtered)<strong>.</strong></td> </tr> <tr> <td><code>breakCount</code></td> <td><code>int</code></td> <td>Number of users currently <strong>on a break</strong> (filtered)<strong>.</strong></td> </tr> </tbody> </table> </div>.',
	},
	'timeTracking.listPeople': {
		riskLevel: 'read',
		description: 'List of People with the recent activities.',
	},
	'timeTracking.listRecentActivities': {
		riskLevel: 'read',
		description: 'Get Recent Activities.',
	},
	'timeTracking.listRecentProjects': {
		riskLevel: 'read',
		description: 'Get Recent Projects.',
	},
	'timesheets.getSummary': {
		riskLevel: 'read',
		description:
			'<p>Gets daily timsheets summary for given date range and given persons. May omit <code>personIds</code> parameters in query so it will return data for all member of the organization.</p>.',
	},
	'timesheets.list': {
		riskLevel: 'read',
		description: 'Timesheets.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof jibbleEndpointsNested>;
