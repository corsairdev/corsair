// Generated with endpoints/operation-types.ts from Justworks's OpenAPI spec:
// one entry per operation in justworks-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { justworksSchemaEntry } from './openapi-schema';
import { createJustworksOperation as op } from './operations';

export const justworksEndpointsNested = {
	company: {
		get: op('company.get'),
		getBusinessInfo: op('company.getBusinessInfo'),
	},
	customFields: {
		list: op('customFields.list'),
		listValues: op('customFields.listValues'),
	},
	deductionTypes: {
		list: op('deductionTypes.list'),
	},
	deductions: {
		cancel: op('deductions.cancel'),
		create: op('deductions.create'),
		list: op('deductions.list'),
		update: op('deductions.update'),
	},
	members: {
		create: op('members.create'),
		get: op('members.get'),
		list: op('members.list'),
		update: op('members.update'),
	},
	payrolls: {
		list: op('payrolls.list'),
		listFees: op('payrolls.listFees'),
	},
	paystubs: {
		get: op('paystubs.get'),
		list: op('paystubs.list'),
	},
	subscriptions: {
		list: op('subscriptions.list'),
	},
	timeOffBalances: {
		createReport: op('timeOffBalances.createReport'),
		getReport: op('timeOffBalances.getReport'),
	},
	timeOffPolicies: {
		list: op('timeOffPolicies.list'),
	},
	timeOffRequests: {
		approve: op('timeOffRequests.approve'),
		cancel: op('timeOffRequests.cancel'),
		decline: op('timeOffRequests.decline'),
		get: op('timeOffRequests.get'),
		list: op('timeOffRequests.list'),
		update: op('timeOffRequests.update'),
	},
	webhooks: {
		list: op('webhooks.list'),
		resume: op('webhooks.resume'),
		simulate: op('webhooks.simulate'),
	},
} as const;

export const justworksEndpointSchemas = {
	'company.get': justworksSchemaEntry('company.get'),
	'company.getBusinessInfo': justworksSchemaEntry('company.getBusinessInfo'),
	'customFields.list': justworksSchemaEntry('customFields.list'),
	'customFields.listValues': justworksSchemaEntry('customFields.listValues'),
	'deductionTypes.list': justworksSchemaEntry('deductionTypes.list'),
	'deductions.cancel': justworksSchemaEntry('deductions.cancel'),
	'deductions.create': justworksSchemaEntry('deductions.create'),
	'deductions.list': justworksSchemaEntry('deductions.list'),
	'deductions.update': justworksSchemaEntry('deductions.update'),
	'members.create': justworksSchemaEntry('members.create'),
	'members.get': justworksSchemaEntry('members.get'),
	'members.list': justworksSchemaEntry('members.list'),
	'members.update': justworksSchemaEntry('members.update'),
	'payrolls.list': justworksSchemaEntry('payrolls.list'),
	'payrolls.listFees': justworksSchemaEntry('payrolls.listFees'),
	'paystubs.get': justworksSchemaEntry('paystubs.get'),
	'paystubs.list': justworksSchemaEntry('paystubs.list'),
	'subscriptions.list': justworksSchemaEntry('subscriptions.list'),
	'timeOffBalances.createReport': justworksSchemaEntry(
		'timeOffBalances.createReport',
	),
	'timeOffBalances.getReport': justworksSchemaEntry(
		'timeOffBalances.getReport',
	),
	'timeOffPolicies.list': justworksSchemaEntry('timeOffPolicies.list'),
	'timeOffRequests.approve': justworksSchemaEntry('timeOffRequests.approve'),
	'timeOffRequests.cancel': justworksSchemaEntry('timeOffRequests.cancel'),
	'timeOffRequests.decline': justworksSchemaEntry('timeOffRequests.decline'),
	'timeOffRequests.get': justworksSchemaEntry('timeOffRequests.get'),
	'timeOffRequests.list': justworksSchemaEntry('timeOffRequests.list'),
	'timeOffRequests.update': justworksSchemaEntry('timeOffRequests.update'),
	'webhooks.list': justworksSchemaEntry('webhooks.list'),
	'webhooks.resume': justworksSchemaEntry('webhooks.resume'),
	'webhooks.simulate': justworksSchemaEntry('webhooks.simulate'),
} satisfies RequiredPluginEndpointSchemas<typeof justworksEndpointsNested>;

export const justworksEndpointMeta = {
	'company.get': {
		riskLevel: 'read',
		description:
			'Returns data about the current company. | Scope | Enforcement | Level | | ----- | ------ | ---- | | company.basic:read | `REQUIRED` | Endpoint | | company.detail:read | _OPTIONAL_ | Field | **See response field descriptions for details about field level requirements.**; supports a scoped API key or OAuth access token.',
	},
	'company.getBusinessInfo': {
		riskLevel: 'read',
		description:
			"Returns the current company's verified business information. | Scope | Status | Info | | ----- | ------ | ---- | | company.detail:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.",
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'List custom fields for the current company. | Scope | Status | Info | | ----- | ------ | ---- | | company.detail:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.',
	},
	'customFields.listValues': {
		riskLevel: 'read',
		description:
			'List custom field values for a given member ID for the current company. | Scope | Status | Info | | ----- | ------ | ---- | | member.detail:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.',
	},
	'deductionTypes.list': {
		riskLevel: 'read',
		description:
			'List deduction types for the current company. | Scope | Status | Info | | ----- | ------ | ---- | | deductions:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.',
	},
	'deductions.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel one or more deductions for the current company. | Scope | Status | Info | | ----- | ------ | ---- | | deductions:write | `REQUIRED` | Endpoint level requirement. |.',
	},
	'deductions.create': {
		riskLevel: 'destructive',
		description:
			'Create one or more deductions for the current company. | Scope | Status | Info | | ----- | ------ | ---- | | deductions:write | `REQUIRED` | Endpoint level requirement. |.',
	},
	'deductions.list': {
		riskLevel: 'read',
		description:
			'List deductions for the current company. | Scope | Status | Info | | ----- | ------ | ---- | | deductions:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.',
	},
	'deductions.update': {
		riskLevel: 'destructive',
		description:
			'Update one or more deductions for the current company. | Scope | Status | Info | | ----- | ------ | ---- | | deductions:write | `REQUIRED` | Endpoint level requirement. |.',
	},
	'members.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new member in the current company. Only US/domestic employees are currently supported; international members are not available through this endpoint. | Scope | Enforcement | Level | | ----- | ------ | ---- | | member:write | `REQUIRED` | Endpoint | | member.basic:read | `REQUIRED` | Endpoint | Returns the saved member using the same field permissions as GET member. Additional member read scopes control access to protected response fields.',
	},
	'members.get': {
		riskLevel: 'read',
		description:
			'Get a member by ID within the current company. | Scope | Enforcement | Level | | ----- | ------ | ---- | | member.basic:read | `REQUIRED` | Endpoint | | member.detail:read | _OPTIONAL_ | Field | | member.dob:read | _OPTIONAL_ | Field | | member.sex:read | _OPTIONAL_ | Field | | member.employment:read | _OPTIONAL_ | Field | | member.pay:read | _OPTIONAL_ | Field | **See response field descriptions for details about field level requirements.**; supports a scoped API key or OAuth access token.',
	},
	'members.list': {
		riskLevel: 'read',
		description:
			"Returns a list of the current company's members. | Scope | Enforcement | Level | | ----- | ------ | ---- | | member.basic:read | `REQUIRED` | Endpoint | | member.detail:read | _OPTIONAL_ | Field | | member.dob:read | _OPTIONAL_ | Field | | member.sex:read | _OPTIONAL_ | Field | | member.employment:read | _OPTIONAL_ | Field | | member.pay:read | _OPTIONAL_ | Field | **See response field descriptions for details about field level requirements.**; supports a scoped API key or OAuth access token.",
	},
	'members.update': {
		riskLevel: 'destructive',
		description:
			"Update a member's job title, department, manager, preferred name, pronouns, or date of birth within the current company. | Scope | Enforcement | Level | | ----- | ------ | ---- | | member:write | `REQUIRED` | Endpoint | | member.basic:read | `REQUIRED` | Endpoint | Returns the saved member using the same field permissions as GET member. Additional member read scopes control access to protected response fields.",
	},
	'payrolls.list': {
		riskLevel: 'read',
		description:
			'List payrolls for the current company. | Scope | Status | Info | | ----- | ------ | ---- | | payroll:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.',
	},
	'payrolls.listFees': {
		riskLevel: 'read',
		description:
			'List fees for a given payroll ID for the current company. | Scope | Status | Info | | ----- | ------ | ---- | | payroll:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.',
	},
	'paystubs.get': {
		riskLevel: 'read',
		description:
			'Get a paystub within the current company by ID. | Scope | Status | Info | | ----- | ------ | ---- | | paystub:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.',
	},
	'paystubs.list': {
		riskLevel: 'read',
		description:
			'List paystubs for a given payroll ID for the current company. | Scope | Status | Info | | ----- | ------ | ---- | | paystub:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'List subscriptions for the current company. | Scope | Status | Info | | ----- | ------ | ---- | | subscriptions:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.',
	},
	'timeOffBalances.createReport': {
		riskLevel: 'read',
		description:
			"Generate a time off balance report for the current company. Generating a report does not grant access to its balances; visibility is checked when retrieving the report. **Company token:** Can generate reports for the token's company. **Member token:** Can generate reports for the token's company, including reports for other members. Retrieving a report returns only visible balances. | Scope | Status | Info | | ----- | ------ | ---- | | time_off:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.",
	},
	'timeOffBalances.getReport': {
		riskLevel: 'read',
		description:
			"Get a page of a time off balance report, including only balances visible to the caller. Pending reports and reports with no visible balances return their status and message with no balance items. **Company token:** Can view balances in the report for any member of the token's company. Balances for unknown members or members of another company are omitted. **Member token:** Returns balances for the caller, members they manage with `manage_paid_time_off`, or any company member with `manage_all_paid_time_off`. | Scope | Status | Info | | ----- | ------ | ---- | | time_off:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.",
	},
	'timeOffPolicies.list': {
		riskLevel: 'read',
		description:
			"List time off policies for the current company by effective date, newest first. Policies with the same effective date are ordered by ID descending. **Company token:** Returns policies for the token's company. **Member token:** Returns policies assigned to the member for a current or future period. Managers with `manage_paid_time_off` can also view policies with current or future assignments to their direct and indirect reports. Admins with `manage_all_paid_time_off` can view all company policies. | Scope | Status | Info | | ----- | ------ | ---- | | time_off:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.",
	},
	'timeOffRequests.approve': {
		riskLevel: 'destructive',
		description:
			'Approve a time off request for the current company. Also supports correcting a previously declined request back to approved. **Company token:** Not currently supported. **Member token:** Admins with `manage_all_paid_time_off` can approve requests for members of their company. Managers with `manage_paid_time_off` can approve requests for their direct and indirect reports. The authenticated member is recorded as the reviewer when the approval changes the request. Returns the authoritative time off request. Repeating an approval returns the current request without changing notes, reviewer or timestamps. Review notes are optional; private_review_note is an internal review note. | Scope | Status | Info | | ----- | ------ | ---- | | time_off:write | `REQUIRED` | Endpoint level requirement. |.',
	},
	'timeOffRequests.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Cancel a time off request. **Company token:** Cancels a request for any member of the token's company. **Member token:** Admins with `manage_all_paid_time_off` can cancel requests for all members. Managers with `manage_paid_time_off` can cancel their direct and indirect reports' requests. Other members cannot cancel requests. Requested requests can be cancelled. Approved requests can be cancelled only before their start date, in America/New_York. Declined, deleted, and manual requests return 409. | Scope | Status | Info | | ----- | ------ | ---- | | time_off:write | `REQUIRED` | Endpoint level requirement. |.",
	},
	'timeOffRequests.decline': {
		riskLevel: 'destructive',
		description:
			'Decline a time off request for the current company. Also supports correcting a previously approved request back to declined. **Company token:** Not currently supported. **Member token:** Admins with `manage_all_paid_time_off` can decline requests for members of their company. Managers with `manage_paid_time_off` can decline requests for their direct and indirect reports. The authenticated member is recorded as the reviewer when the decline changes the request. Returns the authoritative time off request. Repeating a decline returns the current request without changing notes, reviewer or timestamps. Review notes are optional; private_review_note is an internal review note. | Scope | Status | Info | | ----- | ------ | ---- | | time_off:write | `REQUIRED` | Endpoint level requirement. |.',
	},
	'timeOffRequests.get': {
		riskLevel: 'read',
		description:
			"Get a time off request by ID. **Company token:** Returns a request for the token's company. **Member token:** Returns the member's own request and others visible through their time off permissions. Managers with `manage_paid_time_off` can view their direct and indirect reports' requests. Admins with `manage_all_paid_time_off` can view requests for all members. | Scope | Status | Info | | ----- | ------ | ---- | | time_off:read | `REQUIRED` | Endpoint level requirement. |.",
	},
	'timeOffRequests.list': {
		riskLevel: 'read',
		description:
			"List time off requests for the current company. **Company token:** Returns requests for the token's company. **Member token:** Returns the member's own requests and others visible through their time off permissions. Managers with `manage_paid_time_off` can view their direct and indirect reports' requests. Admins with `manage_all_paid_time_off` can view requests for all members. | Scope | Status | Info | | ----- | ------ | ---- | | time_off:read | `REQUIRED` | Endpoint level requirement. |; supports a scoped API key or OAuth access token.",
	},
	'timeOffRequests.update': {
		riskLevel: 'destructive',
		description:
			"Update a time off request's days, policy, or notes without changing its status. `cancelled` and `deleted` requests cannot be updated. Managers and admins review a `requested` request with the approve and decline operations, which also set the review notes. **Company token:** Updates the days or policy of a `requested`, `approved`, `manual`, or `declined` request for any member of the token's company. `manual` is a variant of `approved`. Notes cannot be updated, because only the member can change their own notes. **Member token:** Members can update the days, policy, and notes of their own `requested` requests, but cannot update their own `approved`, `manual`, or `declined` requests. Managers with `manage_paid_time_off` can update the days or policy of their direct and indirect reports' `approved`, `manual`, and `declined` requests. Admins with `manage_all_paid_time_off` can do the same for all members. | Scope | Status | Info | | ----- | ------ | ---- | | time_off:write | `REQUIRED` | Endpoint level requirement. |.",
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Returns a list of webhooks for the authenticated OAuth application.',
	},
	'webhooks.resume': {
		riskLevel: 'destructive',
		description:
			"Resumes webhook deliveries by reopening a previously closed webhook. Once resumed, the system resets the failed delivery's state and schedules it for immediate processing.",
	},
	'webhooks.simulate': {
		riskLevel: 'write',
		description: 'Simulates a webhook delivery for the given params.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof justworksEndpointsNested
>;
