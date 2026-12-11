// Generated from the public Employment Hero HR API reference (https://developer.employmenthero.com/api-references,
// fetched 2026-12-11); employmenthero-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type EmploymentheroJsonValue =
	| null
	| boolean
	| number
	| string
	| EmploymentheroJsonValue[]
	| { [key: string]: EmploymentheroJsonValue | undefined };

export const EMPLOYMENTHERO_OPERATION_IDS = [
	'asset.assign',
	'asset.bulkAssign',
	'asset.create',
	'asset.delete',
	'asset.dispose',
	'asset.get',
	'asset.getAssignmentHistory',
	'asset.list',
	'asset.reassign',
	'asset.return',
	'asset.update',
	'assetCategory.create',
	'assetCategory.delete',
	'assetCategory.list',
	'assetCategory.update',
	'assetCustomField.create',
	'assetCustomField.delete',
	'assetCustomField.list',
	'assetCustomField.update',
	'awardClassification.list',
	'benefit.list',
	'benefitsAndPerksOrder.get',
	'benefitsAndPerksOrder.list',
	'certification.create',
	'certification.delete',
	'certification.get',
	'certification.list',
	'certification.listByPollingStatus',
	'certification.update',
	'certification.updateMany',
	'clockEvent.clockIn',
	'clockEvent.clockOut',
	'complianceDocumentTag.archive',
	'complianceDocumentTag.create',
	'complianceDocumentTag.list',
	'complianceDocumentTag.update',
	'contractorJobHistory.create',
	'contractorJobHistory.delete',
	'contractorJobHistory.list',
	'contractorJobHistory.update',
	'contractorUnavailability.create',
	'contractorUnavailability.delete',
	'contractorUnavailability.get',
	'contractorUnavailability.list',
	'contractorUnavailability.update',
	'costCentres.create',
	'costCentres.delete',
	'costCentres.list',
	'costCentres.update',
	'costCentres.updateMany',
	'customField.create',
	'customField.delete',
	'customField.get',
	'customField.list',
	'customField.update',
	'customSurvey.archive',
	'customSurvey.create',
	'customSurvey.delete',
	'customSurvey.get',
	'customSurvey.list',
	'customSurvey.listByResponses',
	'customSurvey.listByResults',
	'customSurvey.publish',
	'customSurvey.update',
	'departments.create',
	'departments.disable',
	'departments.enable',
	'departments.get',
	'departments.list',
	'departments.update',
	'disciplinarySummary.getSummary',
	'document.list',
	'emergencyContact.create',
	'emergencyContact.delete',
	'emergencyContact.list',
	'emergencyContact.listByEmergencyContacts',
	'emergencyContact.update',
	'employeeBenefit.create',
	'employeeBenefit.delete',
	'employeeBenefit.list',
	'employeeBenefit.listByEmployeeBenefits',
	'employeeBenefit.update',
	'employeeCertificationDetail.list',
	'employeeCertificationDetail.update',
	'employeeCustomField.bulk',
	'employeeCustomField.list',
	'employeeCustomField.update',
	'employeeDisciplinary.list',
	'employeePolicy.list',
	'employees.delete',
	'employees.get',
	'employees.list',
	'employees.listByPollingStatus',
	'employees.offboard',
	'employees.pollingOnboardEmployee',
	'employees.quickAdd',
	'employees.quickAddContractor',
	'employees.updateMany',
	'employees.updateManyByContractorDetails',
	'employingEntity.list',
	'employmentHistory.create',
	'employmentHistory.delete',
	'employmentHistory.list',
	'employmentHistory.update',
	'exitInterview.create',
	'exitInterview.delete',
	'exitInterview.get',
	'exitInterview.list',
	'exitInterview.publish',
	'exitInterview.update',
	'form.approve',
	'form.archive',
	'form.assign',
	'form.close',
	'form.create',
	'form.decline',
	'form.delete',
	'form.get',
	'form.getByResponses',
	'form.list',
	'form.listByAssignments',
	'form.listByFormResponses',
	'form.listByResponses',
	'form.publish',
	'form.update',
	'formCategory.create',
	'formCategory.delete',
	'formCategory.list',
	'formCategory.update',
	'formTemplate.create',
	'formTemplate.delete',
	'formTemplate.get',
	'formTemplate.list',
	'formTemplate.update',
	'goal.create',
	'goal.createByKeyResults',
	'goal.delete',
	'goal.deleteByGoals',
	'goal.get',
	'goal.getByKeyResults',
	'goal.list',
	'goal.listByComments',
	'goal.listByKeyResults',
	'goal.update',
	'goal.updateByKeyResults',
	'goal.updateMany',
	'goal.updateManyByArchiveStatus',
	'goal.updateManyByStatus',
	'goal.updateManyByStatusPatch',
	'happinessSurvey.configuration',
	'happinessSurvey.get',
	'happinessSurvey.getConfiguration',
	'happinessSurvey.list',
	'happinessSurvey.listByAnswers',
	'inductionContent.create',
	'inductionContent.delete',
	'inductionContent.get',
	'inductionContent.list',
	'inductionContent.share',
	'inductionContent.update',
	'kioskMember.list',
	'kioskMember.updateMany',
	'kioskMember.updateManyByBulkRevokeAccess',
	'labourRule.create',
	'labourRule.delete',
	'labourRule.get',
	'labourRule.list',
	'labourRule.listByMetrics',
	'labourRule.update',
	'leaveBalance.bulk',
	'leaveBalance.list',
	'leaveBalance.update',
	'leaveCategories.list',
	'leaveRequests.approve',
	'leaveRequests.create',
	'leaveRequests.decline',
	'leaveRequests.delete',
	'leaveRequests.get',
	'leaveRequests.list',
	'leaveRequests.listByLeaveRequests',
	'leaveRequests.update',
	'oneOnOne.cancel',
	'oneOnOne.create',
	'oneOnOne.delete',
	'oneOnOne.get',
	'oneOnOne.list',
	'oneOnOne.listBySessions',
	'oneOnOne.update',
	'organisations.get',
	'organisations.list',
	'payCategory.list',
	'payDetail.create',
	'payDetail.list',
	'payDetail.updateMany',
	'performanceReview.create',
	'performanceReview.delete',
	'performanceReview.get',
	'performanceReview.list',
	'performanceReview.listByParticipants',
	'performanceReview.listByResults',
	'performanceReview.update',
	'policy.archive',
	'policy.delete',
	'policy.get',
	'policy.list',
	'policy.listByAcknowledgements',
	'policy.remind',
	'policy.remindAll',
	'policy.share',
	'policy.unarchive',
	'positions.create',
	'positions.disable',
	'positions.enable',
	'positions.get',
	'positions.list',
	'positions.update',
	'primaryContacts.list',
	'primaryContacts.updateMany',
	'publicHolidayCalendar.create',
	'publicHolidayCalendar.delete',
	'publicHolidayCalendar.get',
	'publicHolidayCalendar.list',
	'publicHolidayCalendar.listByTemplates',
	'publicHolidayCalendar.update',
	'publicHolidayCalendar.updateByPublicHolidayCalendars',
	'rosterTemplate.apply',
	'rosterTemplate.create',
	'rosterTemplate.delete',
	'rosterTemplate.get',
	'rosterTemplate.list',
	'rosteredShifts.bulkCreate',
	'rosteredShifts.bulkDestroy',
	'rosteredShifts.bulkPublish',
	'rosteredShifts.bulkUnpublish',
	'rosteredShifts.get',
	'rosteredShifts.getByJobStatus',
	'rosteredShifts.getCost',
	'rosteredShifts.list',
	'rosteredShifts.listByRoles',
	'rosteredShifts.update',
	'salesData.create',
	'salesData.list',
	'surveyTemplate.create',
	'surveyTemplate.delete',
	'surveyTemplate.get',
	'surveyTemplate.list',
	'surveyTemplate.update',
	'talentAssessment.create',
	'talentAssessment.list',
	'talentAssessment.listByTalentAssessment',
	'talentAssessment.listByTalentAssessments',
	'talentAssessment.update',
	'teams.list',
	'teams.listByEmployees',
	'timesheets.approve',
	'timesheets.bulkApprove',
	'timesheets.bulkDecline',
	'timesheets.create',
	'timesheets.decline',
	'timesheets.delete',
	'timesheets.list',
	'timesheets.listByTimesheetEntries',
	'timesheets.update',
	'unavailability.get',
	'unavailability.list',
	'userInfo.list',
	'workLocations.list',
	'workSites.create',
	'workSites.disable',
	'workSites.enable',
	'workSites.list',
	'workSites.update',
	'workType.list',
	'workplaceIncident.close',
	'workplaceIncident.create',
	'workplaceIncident.delete',
	'workplaceIncident.get',
	'workplaceIncident.list',
	'workplaceIncident.update',
	'workplaceIncident.updateReview',
] as const;

export type EmploymentheroOperationId =
	(typeof EMPLOYMENTHERO_OPERATION_IDS)[number];

export type EmploymentheroOperationInputs = {
	'asset.assign': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the asset to assign. */
		asset_id: string;
		/** UUID of the employee to assign the asset to. */
		member_id: string;
		/** Date the asset is assigned, in ISO 8601 format (YYYY-MM-DD). Defaults to today. */
		assign_date?: string;
		/** Whether to send an assignment notification email to the assignee. Defaults to `false`. */
		notify_assignment?: boolean;
	};
	'asset.bulkAssign': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** List of asset assignments to process. Maximum 30 items per request. */
		assignments: Array<{
			/** The ID of the asset to assign. */
			asset_id: string;
			/** The ID of the employee to assign the asset to. */
			member_id: string;
			/** Date of assignment in ISO 8601 format (YYYY-MM-DD). Defaults to today. Must be on or after the asset's last returned date. */
			assign_date?: string;
			/** Whether to send an assignment notification email to the assignee. Defaults to false. */
			notify_assignment?: boolean;
		}>;
	};
	'asset.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Display name of the asset. */
		name: string;
		/** Unique code for the asset within the organisation (case-insensitive). */
		asset_code: string;
		/** Date of purchase in ISO 8601 format (YYYY-MM-DD). */
		purchase_date?: string;
		/** Purchase price of the asset. Must be greater than or equal to 0. */
		purchase_amount?: number;
		/** ISO 4217 currency code for the purchase amount (e.g. AUD, USD). */
		currency?: string;
		/** Free-text notes or additional details about the asset. */
		additional_details?: string;
		/** Category names to assign to the asset. */
		asset_category_names?: Array<string>;
		/** IDs of previously uploaded files to attach to the asset. */
		file_ids?: Array<string>;
		/** Optional assignment to immediately assign the asset to a member on creation. */
		assignment?: {
			/** UUID of the member to assign the asset to. */
			member_id: string;
			/** Date of assignment in ISO 8601 format (YYYY-MM-DD). Defaults to today. */
			assign_date?: string;
			/** Whether to send a notification to the assignee. Defaults to false. */
			notify_assignment?: boolean;
		};
		/** Custom field values to set on the asset. */
		custom_fields?: Array<{
			/** UUID of the custom field definition. */
			custom_field_id: string;
			/** Value for the custom field. Supported formats: text (max 255 chars), date (YYYY-MM-DD), number (integer or decimal). Pass null to leave blank. */
			value?: string | null;
		}>;
	};
	'asset.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the asset to delete. */
		asset_id: string;
	};
	'asset.dispose': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the asset to dispose. */
		asset_id: string;
		/** Date of disposal in ISO 8601 format (YYYY-MM-DD). Must be on or after the asset's purchase date. */
		disposal_date: string;
		/** Reason for disposal. */
		disposal_reason: 'Damaged' | 'Lost' | 'Obsolete' | 'Sold' | 'Other';
		/** Optional free-text notes about the disposal. */
		disposal_additional_details?: string;
	};
	'asset.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the asset to retrieve. */
		asset_id: string;
	};
	'asset.getAssignmentHistory': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the asset. */
		asset_id: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'asset.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
		/** Filter assets by status. One of: available, in_use, unavailable. */
		status?: 'available' | 'in_use' | 'unavailable';
		/** Filter to assets currently assigned to this employee UUID. */
		member_id?: string;
		/** Filter assets by category name. */
		asset_category_name?: string;
		/** Search assets by name or asset code. */
		search?: string;
	};
	'asset.reassign': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the asset to reassign. */
		asset_id: string;
		/** UUID of the employee to assign the asset to. */
		member_id: string;
		/** Date the asset is returned from the current assignee, in ISO 8601 format (YYYY-MM-DD). Defaults to today. */
		returned_at?: string;
		/** Date the asset is assigned to the new employee, in ISO 8601 format (YYYY-MM-DD). Must be on or after `returned_at`. Defaults to today. */
		assign_date?: string;
		/** Whether to send an assignment notification email to the new assignee. Defaults to `false`. */
		notify_assignment?: boolean;
	};
	'asset.return': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the asset to return. */
		asset_id: string;
		/** Date the asset is returned, in ISO 8601 format (YYYY-MM-DD). Must be on or after the current assignment date. Defaults to today. */
		returned_at?: string;
	};
	'asset.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the asset to update. */
		asset_id: string;
		/** Display name of the asset. */
		name?: string;
		/** Unique code for the asset within the organisation (case-insensitive). */
		asset_code?: string;
		/** Date of purchase in ISO 8601 format (YYYY-MM-DD). */
		purchase_date?: string;
		/** Purchase price of the asset. Must be greater than or equal to 0. */
		purchase_amount?: number;
		/** ISO 4217 currency code for the purchase amount (e.g. AUD, USD). */
		currency?: string;
		/** Free-text notes or additional details about the asset. */
		additional_details?: string;
		/** Category names to assign to the asset. Replaces the existing set of categories. */
		asset_category_names?: Array<string>;
		/** IDs of previously uploaded files to attach to the asset. */
		file_ids?: Array<string>;
		/** Custom field values to update. Only the fields provided are updated; others remain unchanged. Pass `value: null` to clear a specific field. */
		custom_fields?: Array<{
			/** UUID of the custom field definition. */
			custom_field_id: string;
			/** New value for the custom field. Pass null to clear the existing value. */
			value?: string | null;
		}>;
	};
	'assetCategory.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Display name of the asset category. Must be unique within the organisation. */
		name: string;
	};
	'assetCategory.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the asset category to delete. */
		asset_category_id: string;
	};
	'assetCategory.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Filter categories by name. */
		search?: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'assetCategory.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the asset category to rename. */
		asset_category_id: string;
		/** New display name for the asset category. Must be unique within the organisation. */
		name: string;
	};
	'assetCustomField.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Unique name for the custom field, within the organisation (case-insensitive). Maximum 255 characters. */
		name: string;
		/** The data type of the custom field. Immutable after creation. */
		field_type: 'text' | 'date' | 'number';
	};
	'assetCustomField.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the custom field to delete. */
		id: string;
	};
	'assetCustomField.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'assetCustomField.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the custom field to update. */
		id: string;
		/** New unique name for the custom field. Must be unique within the organisation (case-insensitive). Maximum 255 characters. */
		name: string;
	};
	'awardClassification.list': {
		/** The ID of the organisation to retrieve awards for */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'benefit.list': {
		/** The ID of the organisation to retrieve benefits for. */
		organisation_id: string;
	};
	'benefitsAndPerksOrder.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the signed-in employee. Must be the employee making the request. */
		employee_id: string;
		/** The ID of the order to retrieve. Must be one of the signed-in employee's own orders. */
		order_id: string;
	};
	'benefitsAndPerksOrder.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the signed-in employee. Must be the employee making the request. */
		employee_id: string;
		/** Page number (must be a positive integer). */
		page_index?: number;
		/** Number of items per page (1–100). Values above 100 are capped at 100. */
		item_per_page?: number;
		/** Only return orders placed on or after this date (`YYYY-MM-DD`). Must be sent together with `end_date`. */
		start_date?: string;
		/** Only return orders placed on or before this date (`YYYY-MM-DD`). Must be sent together with `start_date`. */
		end_date?: string;
		/** Only return the order with this order number, as shown on the Order history page. */
		search_by_order_id?: string;
		/** Only return orders that contain the item with this order item number, as shown on the Order history page. */
		search_by_order_item_id?: string;
		/** Only return orders with this status. Send the parameter as a list (`status[]=fulfilled&status[]=processing`) to match several statuses. See the `status` field in the response for the possible values. */
		status?: string;
	};
	'certification.create': {
		/** The ID of the organisation */
		organisation_id: string;
		/** Certification name (max 255 characters) */
		name: string;
		/** The category of the certification. Cannot be changed after creation. */
		type: 'check' | 'licence' | 'qualification' | 'training';
		/** Certification description */
		description?: string;
		/** The regional state where the certification applies */
		state?: 'NSW' | 'VIC' | 'QLD' | 'NT' | 'ACT' | 'WA' | 'SA' | 'TAS';
		/** Territory where certification applies */
		territory?: string;
		/** County where certification applies */
		county?: string;
		/** Whether this certification is mandatory. Cannot be changed after creation. Default: false. */
		mandatory?: boolean;
		/** Whether access is restricted to specific security groups. Cannot be changed after creation. Default: false. */
		access_restricted?: boolean;
		/** Days to complete after assignment (min: 1) */
		due_within_days?: number;
		/** Whether supporting documentation is required */
		supporting_documentation?: boolean;
		/** Whether certification number is allowed */
		certification_number_allowed?: boolean;
		/** Enable the option for the assignee to confirm driving offenses when completing the certification */
		confirm_driving_offenses?: boolean;
		/** Whether to use an expiry date for the certification<Callout type="info" title="Note">The frequency_attributes field is disabled if this option is true</Callout> */
		use_expiry_date?: boolean;
		/** Frequency configuration for recurring certifications */
		frequency_attributes?: {
			/** The type of licence frequency */
			frequency: 'once' | 'renewing';
			/** The repeat interval for renewing certifications */
			repeat?: 'days' | 'weeks' | 'months';
			/** Timer value in the unit specified by repeat */
			timer?: number;
		};
		/** Configuration for assigning certifications */
		assignees?: {
			/** Whether assigned to all organisation members */
			assigned_to_all_organisation_members?: boolean;
			/** Whether assigned to all organisation contractors */
			assigned_to_all_organisation_contractors?: boolean;
			/** Member UUIDs */
			employee_ids?: Array<string>;
			/** Contractor UUIDs */
			contractor_ids?: Array<string>;
			/** Group (team) UUIDs */
			group_ids?: Array<string>;
			/** Work location UUIDs */
			work_location_ids?: Array<string>;
		};
		/** Whether approval is required for this certification<Callout type="info" title="Note">The approvers field is disabled if this option is false</Callout> */
		approval_required?: boolean;
		/** Configuration for approving certifications */
		approvers?: {
			/** Whether direct managers can approve */
			approvable_by_direct_managers?: boolean;
			/** Whether indirect managers can approve */
			approvable_by_indirect_managers?: boolean;
			/** Member UUIDs */
			employee_ids?: Array<string>;
			/** Group (team) UUIDs */
			group_ids?: Array<string>;
			/** Work location UUIDs */
			work_location_ids?: Array<string>;
		};
		/** Additional info file URLs */
		additional_info_files?: Array<string>;
	};
	'certification.delete': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The certification id */
		certification_id: string;
	};
	'certification.get': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The certification id */
		certification_id: string;
	};
	'certification.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
		/** When true, returns only the current (latest) version of each certification type. Defaults to returning all versions. Requires the `open_api_certifications_latest_version_filter` feature flag to be enabled for the organisation. */
		latest_version?: boolean;
	};
	'certification.listByPollingStatus': {
		/** The ID of the organisation */
		organisation_id: string;
		/** Polling key returned from certification modification endpoints (e.g., update-certification) */
		polling_key: string;
	};
	'certification.update': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The certification id */
		certification_id: string;
		/** Certification name (max 255 characters) */
		name?: string;
		/** Certification description */
		description?: string;
		/** The regional state where the certification applies */
		state?: 'NSW' | 'VIC' | 'QLD' | 'NT' | 'ACT' | 'WA' | 'SA' | 'TAS';
		/** Territory where certification applies */
		territory?: string;
		/** County where certification applies */
		county?: string;
		/** Days to complete after assignment (min: 1, or null for one-off) */
		due_within_days?: number;
		/** Whether supporting documentation is required */
		supporting_documentation?: boolean;
		/** Whether certification number is allowed */
		certification_number_allowed?: boolean;
		/** Enable the option for the assignee to confirm driving offenses when completing the certification */
		confirm_driving_offenses?: boolean;
		/** Whether to send notification email on update */
		send_notify_update_email?: boolean;
		/** Whether to reset member licence status */
		reset_member_licence_status?: boolean;
		/** Whether to use an expiry date for the certification<Callout type="info" title="Note">The frequency_attributes field is disabled if this option is true</Callout> */
		use_expiry_date?: boolean;
		/** Frequency configuration for recurring certifications */
		frequency_attributes?: {
			/** The type of licence frequency */
			frequency?: 'once' | 'renewing';
			/** The repeat interval for renewing certifications */
			repeat?: 'days' | 'weeks' | 'months';
			/** Timer value in the unit specified by repeat */
			timer?: number;
		};
		/** Configuration for assigning certifications */
		assignees?: {
			/** Whether assigned to all organisation members */
			assigned_to_all_organisation_members?: boolean;
			/** Whether assigned to all organisation contractors */
			assigned_to_all_organisation_contractors?: boolean;
			/** Member UUIDs (full replacement) */
			employee_ids?: Array<string>;
			/** Contractor UUIDs (full replacement) */
			contractor_ids?: Array<string>;
			/** Group (team) UUIDs (full replacement) */
			group_ids?: Array<string>;
			/** Work location UUIDs (full replacement) */
			work_location_ids?: Array<string>;
		};
		/** Whether approval is required for this certification<Callout type="info" title="Note">The approvers field is disabled if this option is false</Callout> */
		approval_required?: boolean;
		/** Configuration for approving certifications */
		approvers?: {
			/** Whether direct managers can approve */
			approvable_by_direct_managers?: boolean;
			/** Whether indirect managers can approve */
			approvable_by_indirect_managers?: boolean;
			/** Member UUIDs (full replacement) */
			employee_ids?: Array<string>;
			/** Group (team) UUIDs (full replacement) */
			group_ids?: Array<string>;
			/** Work location UUIDs (full replacement) */
			work_location_ids?: Array<string>;
		};
		/** Additional info file URLs */
		additional_info_files?: Array<string>;
	};
	'certification.updateMany': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The certification id */
		certification_id: string;
		/** Archive status: `true` to archive the certification, `false` to unarchive it */
		status: boolean;
	};
	'clockEvent.clockIn': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee to clock in. */
		employee_id: string;
		/** An optional note to attach to the clock-in event. */
		note?: string | null;
		/** IANA timezone name of the employee device (e.g. "Australia/Sydney"). When provided, improves accuracy of overlap checks and automatic shift linking for employees in non-UTC timezones. */
		device_timezone?: string | null;
		/** Optional details to link the clock-in to a rostered shift or position. */
		shift_details?: {
			/** ID of the rostered shift to link this clock-in to. */
			rostered_shift_id?: string | null;
			/** The roster_position.id linking the employee to a position at a work site. */
			position_relation_id?: string | null;
			/** Cost centre ID for legacy rostering organisations. */
			location_id?: string | null;
		} | null;
	};
	'clockEvent.clockOut': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee to clock out. */
		employee_id: string;
		/** An optional note to attach to the clock-out event. */
		note?: string | null;
		/** IANA timezone name of the employee device (e.g. "Australia/Sydney"). Used to ensure note timestamps are recorded in the correct local time. */
		device_timezone?: string | null;
	};
	'complianceDocumentTag.archive': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the compliance document tag to archive. */
		tag_id: string;
	};
	'complianceDocumentTag.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The name of the compliance document tag. Must be unique within the organisation (case-insensitive). */
		name: string;
	};
	'complianceDocumentTag.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** When `true`, includes archived tags alongside active tags in the response. Defaults to `false`. */
		include_archived?: boolean;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'complianceDocumentTag.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the compliance document tag to rename. */
		tag_id: string;
		/** The new name for the compliance document tag. Must be unique within the organisation (case-insensitive). */
		name: string;
	};
	'contractorJobHistory.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the independent contractor. */
		employee_id: string;
		/** The title of the job position. */
		job_title: string;
		/** The date when the job position started, in YYYY-MM-DD format. */
		start_date: string;
		/** Description of the service or role performed. Must not be blank when provided. */
		service_description?: string;
		/** The date when the job position ended, in YYYY-MM-DD format. Must be on or after start_date. */
		end_date?: string;
		/** The payment frequency for the position. */
		payment_term?: 'Weekly' | 'Fortnightly' | 'Monthly';
	};
	'contractorJobHistory.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the independent contractor. */
		employee_id: string;
		/** The ID of the job history entry to delete. */
		id: string;
	};
	'contractorJobHistory.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the employee to retrieve job history for */
		employee_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'contractorJobHistory.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the independent contractor. */
		employee_id: string;
		/** The ID of the job history entry to update. */
		id: string;
		/** The title of the job position. */
		job_title?: string;
		/** The date when the job position started, in YYYY-MM-DD format. */
		start_date?: string;
		/** Description of the service or role performed. Must not be blank when provided. */
		service_description?: string;
		/** The date when the job position ended, in YYYY-MM-DD format. Must be on or after start_date. */
		end_date?: string;
		/** The payment frequency for the position. */
		payment_term?: 'Weekly' | 'Fortnightly' | 'Monthly';
	};
	'contractorUnavailability.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of an active contractor in the organisation. */
		member_id: string;
		/** The first day of the unavailability in `YYYY-MM-DD` format. */
		start_date: string;
		/** The last day of the unavailability in `YYYY-MM-DD` format (inclusive). Must not be before `start_date` or more than 366 days after it. */
		end_date: string;
		/** Defaults to `true`. Set to `false` for a partial-day unavailability from `start_time` to `end_time` on each day of the range. The whole range is stored as one record. */
		all_day?: boolean;
		/** Start time of each day in the range, in zero-padded 24-hour `HH:MM` format, for example `09:00`. Wall-clock time in the organisation's local time, with no timezone conversion. Required when `all_day` is `false`; must be omitted when `all_day` is `true`. */
		start_time?: string;
		/** End time of each day in the range, in zero-padded 24-hour `HH:MM` format, for example `12:00`. Wall-clock time in the organisation's local time, with no timezone conversion. Must be after `start_time`. Required when `all_day` is `false`; must be omitted when `all_day` is `true`. */
		end_time?: string;
		/** Optional description. Maximum 500 characters. */
		description?: string;
	};
	'contractorUnavailability.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the contractor unavailability to delete. */
		contractor_unavailability_id: string;
	};
	'contractorUnavailability.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the contractor unavailability. */
		contractor_unavailability_id: string;
	};
	'contractorUnavailability.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Start of the date window in `YYYY-MM-DD` format. Records that overlap the window are returned, including records that start before this date. */
		start_date: string;
		/** End of the date window in `YYYY-MM-DD` format. Must not be before `start_date` or more than 366 days after it. */
		end_date: string;
		/** If set, only return unavailability of this contractor. Must be the ID of a contractor in the organisation. */
		member_id?: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'contractorUnavailability.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the contractor unavailability to update. */
		contractor_unavailability_id: string;
		/** The revised first day in `YYYY-MM-DD` format. Cannot be `null`. If `end_date` is omitted, the existing end date is kept. */
		start_date?: string;
		/** The revised last day in `YYYY-MM-DD` format (inclusive). Cannot be `null`. If `start_date` is omitted, the existing start date is kept. The resulting `end_date` must not be before `start_date` or more than 366 days after it. */
		end_date?: string;
		/** Set to `false` to make the record partial-day; `start_time` and `end_time` must then be sent, or already be stored on the record. Set to `true` to make it all-day, which clears the times. Cannot be `null`. */
		all_day?: boolean;
		/** Start time of each day in the range, in zero-padded 24-hour `HH:MM` format, for example `09:00`. Wall-clock time in the organisation's local time, with no timezone conversion. Can be sent on its own, keeping the stored end time. Rejected for an all-day record unless `all_day` is `false` in the… */
		start_time?: string;
		/** End time of each day in the range, in zero-padded 24-hour `HH:MM` format, for example `12:00`. Wall-clock time in the organisation's local time, with no timezone conversion. Must be after the start time, whether sent or stored. Can be sent on its own, keeping the stored start time. Rejected for… */
		end_time?: string;
		/** The revised description. Maximum 500 characters. Send an empty string to clear it; `null` is rejected. */
		description?: string;
	};
	'costCentres.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** List of cost centres to create. Maximum 30 items per request. Names must be unique among enabled cost centres in the organisation, including within the request. */
		cost_centres: Array<{
			/** The name of the cost centre. Must not be blank. */
			name: string;
			/** The ID of an existing cost centre to nest this cost centre under. Omit to create a root-level cost centre. */
			parent_id?: string;
		}>;
	};
	'costCentres.delete': {
		/** The ID of the organisation the cost centre belongs to. */
		organisation_id: string;
		/** The ID of the cost centre to delete. Its descendant cost centres are deleted with it. */
		cost_centre_id: string;
	};
	'costCentres.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'costCentres.update': {
		/** The ID of the organisation the cost centre belongs to. */
		organisation_id: string;
		/** The ID of the cost centre to update. */
		cost_centre_id: string;
		/** The new name for the cost centre. Cannot be blank. If the cost centre is enabled, the name must not match another enabled cost centre in the organisation. */
		name?: string;
		/** The ID of the new parent cost centre. Set to `null` to move the cost centre to the root level. The parent must be an enabled cost centre in the same organisation and cannot be the cost centre itself or one of its descendants. Empty strings are rejected. */
		parent_id?: string | null;
	};
	'costCentres.updateMany': {
		/** The ID of the organisation the cost centre belongs to. */
		organisation_id: string;
		/** The ID of the cost centre to enable or disable. */
		cost_centre_id: string;
		/** `true` to enable the cost centre, or `false` to disable it. The change also applies to all descendant cost centres. */
		active: boolean;
	};
	'customField.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The name of the custom field. Must be unique within the organisation. */
		name: string;
		/** The type of the custom field. `date` is only available to organisations with date fields enabled. */
		type: 'free_text' | 'single_select' | 'multi_select' | 'date';
		/** The description of the custom field. */
		description?: string;
		/** The hint shown to the person filling in the custom field. */
		hint?: string;
		/** Set to `true` if the custom field is mandatory. Defaults to `false`. */
		required?: boolean;
		/** Set to `true` to capture the custom field from the employee during onboarding. Defaults to `true`. */
		in_onboarding?: boolean;
		/** Set to `true` to capture the custom field from the employer during onboarding. Can only be `true` when `applies_to_employees` is `true`. Defaults to `false`. */
		employer_onboarding?: boolean;
		/** Set to `true` if the custom field applies to employees. Defaults to `true`. */
		applies_to_employees?: boolean;
		/** Set to `true` if the custom field applies to contractors. Defaults to `false`. Ignored when contractors are not available to the organisation. */
		applies_to_contractors?: boolean;
		/** Set to `true` if the custom field applies to volunteers. Defaults to `false`. Ignored when volunteers are not available to the organisation. */
		applies_to_volunteers?: boolean;
		/** The options for the custom field. Required, with at least 2 options of unique values, when `type` is `single_select` or `multi_select`. */
		custom_field_options?: Array<{
			/** The option value. */
			value?: string;
		}>;
		/** The permissions for the custom field. Sending `editable` for a role also grants `viewable` to that role. */
		custom_field_permissions?: Array<{
			/** The role the permission applies to. */
			role?: 'employee' | 'manager';
			/** The permission granted to the role. */
			permission?: 'viewable' | 'editable';
		}>;
		/** Set to `true` to email employees asking them to fill in the custom field. Defaults to `false`. */
		notify?: boolean;
	};
	'customField.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the custom field to delete. */
		id: string;
	};
	'customField.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the custom field to retrieve. */
		id: string;
	};
	'customField.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'customField.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the custom field to update. */
		id: string;
		/** The new name of the custom field. Must be unique within the organisation. */
		name?: string;
		/** The new type of the custom field. An existing field cannot be changed to `date`. Changing a select field to `free_text` removes its options. */
		type?: 'free_text' | 'single_select' | 'multi_select' | 'date';
		/** The description of the custom field. */
		description?: string;
		/** The hint shown to the person filling in the custom field. */
		hint?: string;
		/** Set to `true` if the custom field is mandatory. */
		required?: boolean;
		/** Set to `true` to capture the custom field from the employee during onboarding. */
		in_onboarding?: boolean;
		/** Set to `true` to capture the custom field from the employer during onboarding. Can only be `true` when `applies_to_employees` is `true`. */
		employer_onboarding?: boolean;
		/** Set to `true` if the custom field applies to employees. */
		applies_to_employees?: boolean;
		/** Set to `true` if the custom field applies to contractors. Ignored when contractors are not available to the organisation. */
		applies_to_contractors?: boolean;
		/** Set to `true` if the custom field applies to volunteers. Ignored when volunteers are not available to the organisation. */
		applies_to_volunteers?: boolean;
		/** The options to change. Send an option with its `id` to keep or rename it, send an option without `id` to add it, and send an option with its `id` and `destroy: true` to remove it. A select field must keep at least 2 options of unique values. */
		custom_field_options?: Array<{
			/** The ID of an existing option. */
			id?: string;
			/** The option value. */
			value?: string;
			/** Set to `true` to remove the option. */
			destroy?: boolean;
		}>;
		/** The permissions for the custom field. Sending `editable` for a role also grants `viewable` to that role. */
		custom_field_permissions?: Array<{
			/** The role the permission applies to. */
			role?: 'employee' | 'manager';
			/** The permission granted to the role. */
			permission?: 'viewable' | 'editable';
		}>;
		/** Set to `true` to email employees asking them to fill in the custom field. */
		notify?: boolean;
	};
	'customSurvey.archive': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the survey. */
		survey_id: string;
	};
	'customSurvey.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The name of the survey. Cannot be blank. */
		name: string;
		/** Whether responses are anonymous. Defaults to `false` on create. */
		is_anonymous?: boolean;
		/** The ID of a survey template to start from. */
		template_id?: string;
		/** The questions of the survey, in display order. On update, the list replaces the existing questions. */
		questions?: Array<{
			/** The question text. Cannot be blank. */
			text: string;
			/** The question type. `text` takes a free-text answer. `single_choice` takes one answer from `choices`. */
			type: 'text' | 'single_choice';
			/** The choices of a `single_choice` question. Required for `single_choice`. At least one choice is needed, and choices cannot be blank or repeated. */
			choices?: Array<string>;
		}>;
		/** Who the survey is sent to. */
		participants?: {
			/** Send the survey to all active employees. */
			all_employees?: boolean;
			/** IDs of the members to send the survey to. */
			member_ids?: Array<string>;
			/** IDs of the teams to send the survey to. */
			team_ids?: Array<string>;
			/** IDs of the work locations to send the survey to. */
			work_location_ids?: Array<string>;
		};
		/** When the survey starts, in RFC 3339 format, for example `2027-06-01T00:00:00Z`. */
		start_at?: string;
		/** When the survey ends, in RFC 3339 format. Must be at least one hour after the start. */
		end_at?: string;
		/** Set to `true` to publish the survey as soon as it is created, and notify its participants. Requires at least one question and one participant. If `start_at` is in the future, the survey is created as `pending` and starts then. Defaults to `false`, which creates a `draft`. */
		publish?: boolean;
	};
	'customSurvey.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the survey. */
		survey_id: string;
	};
	'customSurvey.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the survey. */
		survey_id: string;
	};
	'customSurvey.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Only return surveys with this status. Omit to return surveys of every status. */
		status?: 'draft' | 'pending' | 'published' | 'archived';
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'customSurvey.listByResponses': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the survey. */
		survey_id: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'customSurvey.listByResults': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the survey. */
		survey_id: string;
	};
	'customSurvey.publish': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the survey. */
		survey_id: string;
	};
	'customSurvey.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the survey. */
		survey_id: string;
		/** The name of the survey. */
		name?: string;
		is_anonymous?: EmploymentheroJsonValue;
		template_id?: EmploymentheroJsonValue;
		questions?: EmploymentheroJsonValue;
		participants?: EmploymentheroJsonValue;
		start_at?: EmploymentheroJsonValue;
		end_at?: EmploymentheroJsonValue;
	};
	'departments.create': {
		/** The ID of the organisation */
		organisation_id: string;
		/** UUID of an existing work site */
		work_site_id: string;
		/** Department name */
		name: string;
		/** Clock-in time (e.g., "09:00", "9:00 AM") */
		clock_in_time?: string;
		/** Clock-out time (e.g., "17:00", "5:00 PM") */
		clock_out_time?: string;
		/** Days of week */
		days_applied?: Array<
			| 'Monday'
			| 'Tuesday'
			| 'Wednesday'
			| 'Thursday'
			| 'Friday'
			| 'Saturday'
			| 'Sunday'
		>;
		/** Array of member UUIDs to assign to the department */
		member_ids?: Array<string>;
	};
	'departments.disable': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the department */
		department_id: string;
	};
	'departments.enable': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the department */
		department_id: string;
	};
	'departments.get': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the department */
		department_id: string;
	};
	'departments.list': {
		/** The ID of the organisation */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'departments.update': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the department */
		department_id: string;
		/** Department name */
		name?: string;
		/** Clock-in time (e.g., "09:00", "9:00 AM") */
		clock_in_time?: string;
		/** Clock-out time (e.g., "17:00", "5:00 PM") */
		clock_out_time?: string;
		/** Days of week */
		days_applied?: Array<
			| 'Monday'
			| 'Tuesday'
			| 'Wednesday'
			| 'Thursday'
			| 'Friday'
			| 'Saturday'
			| 'Sunday'
		>;
		/** Array of member UUIDs to assign to the department */
		member_ids?: Array<string>;
	};
	'disciplinarySummary.getSummary': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The start date of the reporting period (YYYY-MM-DD). Required. */
		start_date: string;
		/** The end date of the reporting period (YYYY-MM-DD). Required. */
		end_date: string;
		/** One or more dimensions to group by. Accepted values: manager, work_location, entity, team. Pass a single string for a unified breakdown field, or a comma-separated list for per-dimension breakdown_by_* fields. */
		group_by?: string;
		/** Filter results by a name substring across all group dimensions. */
		name?: string;
		/** Per-dimension name filters. Each key is a group_by dimension and its value is a name substring to filter by. */
		name_filters?: {
			/** Filter breakdown by manager name substring. */
			manager?: string;
			/** Filter breakdown by work location name substring. */
			work_location?: string;
			/** Filter breakdown by employing entity name substring. */
			entity?: string;
			/** Filter breakdown by team name substring. */
			team?: string;
		};
	};
	'document.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the employee to retrieve documents for */
		employee_id: string;
		/** Search query to filter documents by title or filename */
		query?: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'emergencyContact.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee. */
		employee_id: string;
		/** The type of the emergency contact. */
		contact_type: 'primary' | 'secondary' | 'additional';
		/** The name of the emergency contact. */
		contact_name?: string;
		/** The phone number of the contact during the daytime. */
		daytime_contact_number?: string;
		/** The phone number of the contact after working hours. */
		after_hours_no?: string;
		/** The mobile number of the contact after working hours. */
		after_mobile_no?: string;
		/** The relationship between the contact and the employee. */
		relationship?: string;
		/** The address of the emergency contact. */
		address?: string;
	};
	'emergencyContact.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee. */
		employee_id: string;
		/** The ID of the emergency contact to delete. */
		id: string;
	};
	'emergencyContact.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee. */
		employee_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'emergencyContact.listByEmergencyContacts': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the employee to retrieve */
		employee_id: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'emergencyContact.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee. */
		employee_id: string;
		/** The ID of the emergency contact to update. */
		id: string;
		/** The name of the emergency contact. */
		contact_name?: string;
		/** The type of the emergency contact. */
		contact_type?: 'primary' | 'secondary' | 'additional';
		/** The phone number of the contact during the daytime. */
		daytime_contact_number?: string;
		/** The phone number of the contact after working hours. */
		after_hours_no?: string;
		/** The mobile number of the contact after working hours. */
		after_mobile_no?: string;
		/** The relationship between the contact and the employee. */
		relationship?: string;
		/** The address of the emergency contact. */
		address?: string;
	};
	'employeeBenefit.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee to assign the benefit to. */
		employee_id: string;
		/** The ID of the benefit definition to assign. Must belong to the same organisation. */
		benefit_id: string;
		/** The date the benefit assignment takes effect (`YYYY-MM-DD` format). */
		effective_from: string;
		/** The date the benefit assignment ends (`YYYY-MM-DD` format). */
		effective_until?: string | null;
		/** The monetary amount for this benefit assignment. */
		amount?: number | null;
		/** An optional note about this benefit assignment. */
		comment?: string | null;
	};
	'employeeBenefit.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee. */
		employee_id: string;
		/** The ID of the employee benefit assignment to remove. */
		employee_benefit_id: string;
	};
	'employeeBenefit.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee to retrieve benefit assignments for. */
		employee_id: string;
	};
	'employeeBenefit.listByEmployeeBenefits': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Page number (must be a positive integer). */
		page_index?: number;
		/** Number of items per page (1–100). */
		item_per_page?: number;
	};
	'employeeBenefit.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee. */
		employee_id: string;
		/** The ID of the employee benefit assignment to update. */
		employee_benefit_id: string;
		/** The date the benefit assignment takes effect (`YYYY-MM-DD` format). */
		effective_from?: string;
		/** The date the benefit assignment ends (`YYYY-MM-DD` format). */
		effective_until?: string | null;
		/** The monetary amount for this benefit assignment. */
		amount?: number | null;
		/** An optional note about this benefit assignment. */
		comment?: string | null;
	};
	'employeeCertificationDetail.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the employee to retrieve */
		employee_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'employeeCertificationDetail.update': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the employee */
		employee_id: string;
		/** The ID of the employee's certification record. Obtain from [Get All Employee Certification Details](#get-employee-certification-details) */
		id: string;
		/** The date the employee completed or obtained this certification */
		completion_date: string;
		/** The date the certification expires. Required when `licence.use_expiry_date` is `true` */
		expiry_date?: string;
		/** The employee's certificate number. Required when `licence.certification_number_allowed` is `true` */
		certification_number?: string;
		/** IDs of existing certification document records to retain. Documents not included in this list will be removed. Both `documents_to_keep` and `documents_to_add` are required when `licence.supporting_documentation` is `true`, and at least one must be non-empty. All provided IDs must belong to this… */
		documents_to_keep?: Array<string>;
		/** File IDs obtained from [Upload Employee Certification Files](#upload-employee-certification-files) to attach as new documents. Both `documents_to_keep` and `documents_to_add` are required when `licence.supporting_documentation` is `true`, and at least one must be non-empty. If duplicate IDs are… */
		documents_to_add?: Array<string>;
		/** Whether the employee declares previous driving offences, accidents, or licence cancellations. Required when `licence.confirm_driving_offenses` is `true` */
		driver_problem?: boolean;
		/** Details of the offences, accidents, or cancellations. Required when `driver_problem` is `true` */
		driver_details?: string;
	};
	'employeeCustomField.bulk': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the employee */
		employee_id: string;
		/** List of custom field update entries. Only fields included in this array are updated — all other custom fields for the employee retain their existing values. */
		custom_fields: Array<{
			/** UUID of the custom field definition to update. */
			custom_field_id: string;
			/** The text value to set. Use for `free_text` fields. Pass an empty string to clear. */
			value?: string;
			/** UUIDs of the selected custom field option records. Use for `single_select` and `multi_select` fields. Pass an empty array to clear. */
			option_ids?: Array<string>;
		}>;
	};
	'employeeCustomField.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the employee to retrieve */
		employee_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'employeeCustomField.update': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the employee */
		employee_id: string;
		/** The ID of the custom field definition */
		custom_field_id: string;
		/** The text value to set. Use for `free_text` fields only. Pass an empty string to clear the value. */
		value?: string;
		/** UUIDs of the selected custom field option records. Use for `single_select` and `multi_select` fields. Pass an empty array to clear. */
		option_ids?: Array<string>;
	};
	'employeeDisciplinary.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The UUID of the employee. */
		employee_id: string;
		/** Sort order for the results. Prefix a field name with "-" for descending order. Sortable fields: created_at, date_of_incident, status. Defaults to "-created_at". */
		sort?: string;
		/** Page number to retrieve. Must be 1 or greater. Defaults to 1. */
		page_index?: number;
		/** Number of records per page. Must be between 1 and 100. Defaults to 10. */
		item_per_page?: number;
	};
	'employeePolicy.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee whose policies to retrieve. */
		employee_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'employees.delete': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the employee to retrieve */
		employee_id: string;
	};
	'employees.get': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the employee to retrieve */
		id: string;
	};
	'employees.list': {
		/** The ID of the organisation to get employees */
		organisation_id: string;
		/** Optional filter: `employee` or `contractor`; omit to get both */
		member_type?: string;
		/** Search by name, email address, job title or worker code (case insensitive). Only fields your access allows are searched. Blank applies no search. */
		query?: string;
		/** Filter by employee status. Multiple values can be provided. */
		employee_status?: Array<
			'active' | 'pending' | 'terminated' | 'offboarding' | 'expired'
		>;
		/** Filter by work location UUIDs. */
		work_location_ids?: Array<string>;
		/** Filter by team UUIDs. */
		team_ids?: Array<string>;
		/** Filter by department UUIDs. */
		department_ids?: Array<string>;
		/** Filter by employing entity UUIDs. */
		employing_entity_ids?: Array<string>;
		/** Only return employees whose record changed after this ISO 8601 datetime, for example `2026-10-20T10:30:00Z`. */
		updated_since?: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'employees.listByPollingStatus': {
		/** The ID of the organisation */
		organisation_id: string;
		/** Polling key returned from the Polling Onboard Employee endpoint */
		polling_key: string;
	};
	'employees.offboard': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the employee to retrieve */
		employee_id: string;
		/** Termination date in `DD/MM/YYYY` format */
		termination_date?: string;
		/** Type of termination */
		termination_type?:
			| 'resignation'
			| 'abandonment'
			| 'termination'
			| 'retirement'
			| 'other'
			| 'Apprentice training'
			| 'Compassionate care / Family caregiver'
			| 'Dismissal'
			| 'Dismissal / Terminated within probationary period'
			| 'Employer bankruptcy or receivership'
			| 'Illness or injury'
			| 'Leave of absence'
			| 'Mandatory retirement'
			| 'Maternity'
			| 'Other'
			| "Other / At the employee's request"
			| "Other / Canadian Forces - Queen's Regulations/Orders"
			| 'Other / Change of ownership'
			| 'Other / Change of payroll frequency'
			| 'Other / Change of service provider'
			| 'Other / Requested by employment insurance'
			| 'Parental'
			| 'Quit'
			| 'Quit / Care for a dependant'
			| 'Quit / Employer relocation'
			| 'Quit / Follow spouse'
			| 'Quit / Health reasons'
			| 'Quit / Return to school'
			| 'Quit / Take another job'
			| 'Quit / To become self-employed'
			| 'Quit / Voluntary retirement'
			| 'Retirement / Approved workforce reduction'
			| 'Shortage of work / End of contract or season'
			| 'Strike or lockout'
			| 'Work sharing';
		/** Reason of termination. Required if `termination_type` is `resignation` or `termination`. | <code><strong>termination_type</strong></code> | <strong>Valid <code>termination_reason</code> values</strong> | |--------------------------|----------------------------------------| | `resignation` | <ul… */
		termination_reason?: string;
		/** Additional comments regarding the termination. Required if `termination_reason` is other than `resignation` or `termination` */
		comment?: string;
		/** Option for removing system access */
		remove_access_option?:
			| 'Remove access at a custom date'
			| 'Remove access immediately'
			| 'Allow access until termination date';
		/** Custom date and time for removing system access in ISO 8601 format (e.g., `2025-09-28T18:00:00.000Z`). Required if `remove_access_option` is `Remove access at a custom date` */
		custom_remove_access_date_time?: string;
	};
	'employees.pollingOnboardEmployee': {
		/** The ID of the organisation */
		organisation_id: string;
		/** User account attributes for the employee */
		user_attributes: {
			/** Employee email address. Must be unique within the organisation. */
			email: string;
		};
		/** Employment configuration details */
		employment_detail?: {
			/** Whether the employee works remotely */
			remote?: string;
			/** Province of employment (Canada only) */
			province_of_employment?:
				| 'Alberta'
				| 'British Columbia'
				| 'Manitoba'
				| 'New Brunswick'
				| 'Newfoundland and Labrador'
				| 'Northwest Territories'
				| 'Nova Scotia'
				| 'Nunavut'
				| 'Ontario'
				| 'Prince Edward Island'
				| 'Saskatchewan'
				| 'Yukon';
			/** Confirmed date in `YYYY-MM-DD` format */
			confirmed_date?: string;
		};
		/** Employee first name */
		first_name: string;
		/** Employee last name */
		last_name: string;
		/** Employee full legal name as it appears on official documents. */
		full_legal_name: string;
		/** ID of the employing entity */
		employing_entity_id?: string;
		/** Type of employment */
		employment_type:
			| 'Full-time'
			| 'Part-time'
			| 'Casual'
			| 'Management'
			| 'Permanent'
			| 'Contract'
			| 'Interns'
			| 'Others'
			| 'Intern'
			| 'Volunteer'
			| 'Seasonal'
			| 'Consultant'
			| 'Other';
		/** Date of birth in `YYYY-MM-DD` format */
		date_of_birth?: string;
		/** Start date in `YYYY-MM-DD` format */
		start_date: string;
		/** Anniversary Date in `YYYY-MM-DD` format */
		anniversary_date?: string;
		/** Employee job title */
		job_title: string;
		/** Industry standard job title */
		industry_standard_job_title?: string;
		/** Currency for salary (e.g., `AUD`, `NZD`, `GBP`, `CAD`, `SGD`, `MYR`) */
		current_salary_version_currency: string;
		/** Employee salary amount */
		salary: number;
		/** Salary {{employee.roster}} period */
		roster: 'Annum' | 'Month' | 'Fortnight' | 'Hour' | 'Day';
		/** Length of probation period */
		probation_length?: number;
		/** ID of the primary manager */
		primary_manager_id?: string;
		/** ID of the secondary manager */
		secondary_manager_id?: string;
		/** Employee work location details */
		work_location?: {
			/** The ID of the work location. If this field is omitted, the system will attempt to create a new work location with the provided `work_location.name` and `work_location.country` details. If included, the system will attempt to find an existing location record. */
			id?: string;
			/** The name of the work location. */
			name?: string;
			/** Country code for the work location (ISO-3166 alpha-2 format, e.g., `AU`, `US`). */
			country?: string;
		};
		/** Array of team IDs the employee belongs to. Required for Singapore.<Callout type="info" title="Note">This field corresponds to 'Groups' in the Employment Hero UI.</Callout> */
		teams?: Array<string>;
		/** Primary cost centre ID */
		cost_centre_id?: string;
		/** Secondary cost centres (comma-separated IDs) */
		secondary_cost_centres_list?: string;
		/** Whether to sync with payroll system */
		sync_with_payroll?: boolean;
		/** System access date in `YYYY-MM-DD` format */
		system_access_date?: string;
		/** Number of hours worked per week */
		hours_per_week?: number;
		/** Typical work day duration */
		typical_work_day?: number;
		/** Full-time equivalent units */
		full_time_equivalent_units?: number;
		/** Number of days worked per week */
		days_per_week?: number;
		/** Zero hour based flag */
		zero_hour_based?: boolean;
		/** Whether employee can clock in/out */
		clock_me_in?: boolean;
		/** ID of the leave allowance template */
		leave_allowance_template_id?: string;
		/** Whether to automatically pay the employee */
		automatically_pay_employee?: boolean;
		/** Whether employee portal access is enabled */
		employee_portal_access_enabled?: boolean;
		/** Type of timesheet */
		timesheet_type?: number;
		/** Payroll detail information */
		payroll_detail?: {
			/** STP (Single Touch Payroll) income type */
			stp_income_type?:
				| 'salary_and_wages'
				| 'closely_held_payees'
				| 'working_holiday_makers'
				| 'foreign_employment_income'
				| 'inbound_assignees_to_australia'
				| 'seasonal_worker_programme'
				| 'labour_hire'
				| 'other_specified_payments';
		};
		/** Type of employment contract */
		contract_type?: 'Fixed term' | 'Permanent' | 'Casual' | 'Maximum term';
		/** End date in `YYYY-MM-DD` format. Required when `contract_type` is `Fixed term` or `Maximum term` (Australia only). */
		end_date?: string;
		/** Free text describing the termination conditions of the contract. Only recorded when `contract_type` is `Maximum term`; ignored otherwise. Maximum 1000 characters. */
		termination_conditions?: string;
		/** Superannuation contribution amount */
		superannuation_amount?: number;
		/** UUID of the award to assign to the employee. Must be provided together with `classification_id`. Use [Get Awards and Classifications](/award-classification/get-awards-and-classifications) to retrieve valid values. */
		award_id?: string;
		/** UUID of the classification to assign. Must be provided together with `award_id`. The classification must belong to the specified award. */
		classification_id?: string;
		/** When `true`, the provided `salary` overrides the rate defined in the award template. Only applicable when `award_id` and `classification_id` are set. */
		override_template_rate?: boolean;
		/** Whether to trigger onboarding checklists */
		trigger_onboarding_checklists?: boolean;
		/** Vacation pay percentage (0.01 to 100.00) */
		vacation_pay_percentage: number;
		/** Vacation pay method */
		vacation_pay_method: string;
		/** Whether the employee is paid irregularly */
		employee_paid_irregularly?: boolean;
		/** Whether to apply rolled up holiday pay */
		apply_rolled_up_holiday_pay?: boolean;
		/** Rolled up holiday pay percentage (0.0 to 100.0) */
		rolled_up_holiday_pay_percentage?: number;
		/** Apprentice status */
		apprentice?: 'not_an_apprentice' | 'an_apprentice';
		/** NWM (National Wage Minimum) / NLW (National Living Wage) eligibility */
		nwm_nlw_eligibility?: 'eligible_for_nwm' | 'exempt_from_nwm';
		/** Employee code */
		code?: string;
		/** Pay category ID. Required for Canada. Optional for United Kingdom. */
		pay_category_id?: string;
		/** Pay schedule ID. Required for Canada. Optional for United Kingdom. */
		pay_schedule_id?: string;
		/** KiwiSaver attributes (New Zealand only). */
		kiwi_saver_attributes?: {
			/** Employer enrollment status */
			employer_enrollment_status:
				| 'automatically_enroll'
				| 'opt_in'
				| 'savings_suspension'
				| 'opt_out'
				| 'not_enrolled'
				| 'ineligible';
			/** Employer contribution amount. */
			employer_contribution: number;
		};
		/** Malaysian NRIC details (Malaysia only) */
		my_nric_details?: {
			/** Residence type */
			residence_type:
				| 'malaysian'
				| 'permanent_resident_of_malaysia'
				| 'non_malaysian';
			/** Referring to the Malaysia Tax Resident status */
			residence_status?: boolean;
			/** Worker status */
			worker_status: 'normal' | 'returning_expert_program' | 'knowledge_worker';
			/** Income tax number */
			income_tax_number?: string;
			/** Religion */
			religion?: string;
			/** Ethnicity */
			ethnicity?: string;
			/** Number of dependent children (0 to 99) */
			dependent_children?: number;
			/** Whether PCB tax is borne by employer */
			pcb_tax_borne: boolean;
			/** Employee EPF (Employees Provident Fund) rate */
			employee_epf_rate: '11';
			/** SOCSO (Social Security) type */
			socso_type:
				| 'employment_injury_and_invalidity_scheme'
				| 'employment_injury_scheme'
				| 'not_applicable';
			/** Whether exempt from EIS (Employment Insurance System) */
			eis_exempt: boolean;
			/** EPF number */
			epf_number?: string;
			/** Identity card number (required when `residence_type` is not `non_malaysian`). Format: 12 alphanumeric characters. */
			identity_card_number?: string;
			/** Passport number (required when `residence_type` is `non_malaysian`). Format: 8-15 alphanumeric characters. */
			passport_number?: string;
			/** Passport issuing country code (ISO-3166 alpha-2 format) */
			passport_issuing_country?: string;
			/** Passport expiry date */
			passport_expiry_date?: string;
			/** Work pass type (required when `residence_type` is `non_malaysian`) */
			work_pass_type?:
				| 'visitor_pass'
				| 'professional_visitor_pass'
				| 'employment_pass'
				| 'student_pass'
				| 'residence_pass'
				| 'long_term_social_visit_pass'
				| 'others';
			/** SSFW (Skilled and Semi-Skilled Foreign Worker) number. Required when `residence_type` is `non_malaysian`. */
			ssfw_number?: string;
			/** EPF contribution type (required when `residence_type` is `non_malaysian)` */
			epf_contribution_type?:
				| 'member_after_august_1998'
				| 'member_before_august_1998';
		};
		/** NRIC (National Registration Identity Card) details (Singapore only). Required for Singapore. */
		nric_details?: {
			/** Legal status of the employee */
			legal_status:
				| 'citizen'
				| 'permanent_resident'
				| 'tax_resident'
				| 'foreigner'
				| 'foreigner_not_based_in_sg';
			/** NRIC or FIN number */
			nric_fin_number?: string;
			/** Type of NRIC/FIN identifier */
			nric_fin_type?: 'nric' | 'fin' | 'passport' | 'foreign_ic';
			/** Obtained residency date in `YYYY-MM-DD` format (required for Permanent Resident) */
			obtained_residency_date?: string;
			/** CPF contribution option (required for Permanent Resident) */
			cpf_contribution_option?: 'graduated' | 'full_er' | 'full_ee_er';
			/** Obtained approval date in `YYYY-MM-DD` format (required when CPF contribution option is Full Employee/Employer) */
			obtained_approval_date?: string;
			/** Expiry date in `YYYY-MM-DD` format (for Tax Resident or Foreigner) */
			expiry_date?: string;
			/** Nationality of the employee (ISO-3166 alpha-2 code). */
			nationality: string;
			/** Ethnicity of the employee */
			ethnicity?: string;
			/** Religion of the employee */
			religion?: string;
			/** Whether covered by Employment Act */
			covered_by_employment_act: 'yes' | 'yes_excluding_part_4' | 'no';
			/** Employee group classification */
			employee_group: string;
			/** Whether exempt from Skills Development Levy */
			is_exempt_from_skills_dev_levy?: boolean;
			/** Whether exempt from CPF contributions */
			is_exempt_from_cpf?: boolean;
		};
	};
	'employees.quickAdd': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the employing entity. Must be a valid employing entity within the organisation. */
		employing_entity_id: string;
		/** Employee's first name. Cannot be blank. */
		first_name: string;
		/** Employee's last name. Cannot be blank. */
		last_name: string;
		/** Employee's full legal name as it appears on official documents. */
		full_legal_name?: string;
		/** Employee's email address. Must be a valid email format and unique within the organisation. */
		email: string;
		/** Employee's date of birth in `YYYY-MM-DD` format. */
		date_of_birth: string;
		/** Work location details */
		work_location: {
			/** The ID of the work location. If this field is omitted, the system will attempt to create a new work location with the provided `work_location.name` and `work_location.country` details. If included, the system will attempt to find an existing location record. */
			id?: string;
			/** The name of the work location. */
			name: string;
			/** Country code for the work location (ISO-3166 alpha-2 format, e.g., `AU`, `US`). */
			country: string;
		};
	};
	'employees.quickAddContractor': {
		/** The ID of the organisation */
		organisation_id: string;
		/** Trading name of the contractor's business. Cannot be blank. */
		trading_name: string;
		/** Contractor's first name. Cannot be blank. */
		first_name: string;
		/** Contractor's last name. Cannot be blank. */
		last_name: string;
		/** Contractor's full legal name as it appears on official documents. */
		full_legal_name: string;
		/** Contractor's email address. Must be a valid email format and unique within the organisation. */
		email: string;
		/** Contractor's date of birth in YYYY-MM-DD format. */
		date_of_birth: string;
		/** Business registration details for the contractor. */
		business_detail?: {
			/** Country code for business registration (ISO-3166 alpha-2 format, e.g., `AU`, `US`). */
			country?: string;
			/** Business registration number (e.g., ABN for Australia, EIN for US). */
			number?: string;
			/** Type of business entity */
			business_type?: 'Sole trader' | 'Partnership' | 'Company' | 'Trust';
		};
	};
	'employees.updateMany': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the employee to update */
		employee_id: string;
		/** Employee code/identifier */
		code?: string;
		/** Primary cost centre ID */
		cost_centre_id?: string;
		/** Array of additional cost centre IDs */
		additional_cost_centre_ids?: Array<{
			id?: string;
		}>;
		/** Primary manager ID (updated asynchronously) */
		primary_manager_id?: string;
		/** Secondary manager ID (updated asynchronously) */
		secondary_manager_id?: string;
		/** Array of team IDs<Callout type="info" title="Note">This field corresponds to 'Groups' in the Employment Hero UI.</Callout> */
		team_ids?: Array<{
			id?: string;
		}>;
		/** Probation period length in months */
		probation_length?: number;
		/** Company email address */
		company_email?: string;
		/** Company mobile number */
		company_mobile?: string;
		/** Company landline number */
		company_landline?: string;
		/** Employment start date (`YYYY-MM-DD` format) */
		start_date?: string;
		/** System access start date (`YYYY-MM-DD` format) */
		system_access_date?: string;
	};
	'employees.updateManyByContractorDetails': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the contractor to update */
		employee_id: string;
		/** Contractor trading name. Required when provided but cannot be blank. */
		trading_name?: string;
		/** Australian Business Number. Must be a valid 11-digit ABN. */
		abn?: string;
		/** Business registration details */
		business_detail?: {
			/** Country code (ISO-3166 alpha-2). Cannot be blank. */
			country?: string;
			/** Business registration or licence number */
			number?: string;
			/** Type of business. Valid values depend on region (e.g. `sole_trader`, `partnership`, `company`). */
			business_type?: string;
		};
	};
	'employingEntity.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'employmentHistory.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee. */
		employee_id: string;
		/** The job title of the employee for this entry. */
		title: string;
		/** The start date in YYYY-MM-DD format. */
		start_date: string;
		/** The end date in YYYY-MM-DD format. Required when contract_type is Fixed term or Maximum term. */
		end_date?: string;
		/** The employment type. Valid values depend on the employee's work country and organisation. Common values: `Full-time`, `Part-time`, `Casual`. */
		employment_type?: string;
		/** The contract type. Maximum term is available only for Australian organisations with maximum term management enabled. Zero hours/casual is available only for UK organisations and requires the Casual employment type. */
		contract_type?:
			| 'Fixed term'
			| 'Permanent'
			| 'Casual'
			| 'Zero hours/casual'
			| 'Maximum term';
		/** Free text recorded when contract_type is Maximum term. Ignored for other contract types. Maximum 1000 characters. */
		termination_conditions?: string;
		/** The industry standard job title. */
		industry_standard_job_title?: string;
		/** The reason for the change. Saved only for Australian organisations with WGEA fields enabled; ignored otherwise. */
		reason_for_change?:
			| 'New hire - external appointment'
			| 'Rehire - external appointment'
			| 'Role change - internal appointment'
			| 'Promotion'
			| 'Secondment/temporary role change';
		/** Retain job-title-based certifications when the title changes. Ignored unless certification job title assignment is enabled for the organisation. */
		retain_certifications?: boolean;
	};
	'employmentHistory.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee. */
		employee_id: string;
		/** The ID of the employment history entry to delete. */
		id: string;
	};
	'employmentHistory.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the employee to retrieve */
		employee_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'employmentHistory.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee. */
		employee_id: string;
		/** The ID of the employment history entry to update. */
		id: string;
		/** The job title of the employee for this entry. */
		title?: string;
		/** The start date in YYYY-MM-DD format. */
		start_date?: string;
		/** The end date in YYYY-MM-DD format. Required when contract_type is sent as Fixed term or Maximum term. */
		end_date?: string;
		/** The employment type. Valid values depend on the employee's work country and organisation. Common values: `Full-time`, `Part-time`, `Casual`. */
		employment_type?: string;
		/** The contract type. Maximum term is available only for Australian organisations with maximum term management enabled. Zero hours/casual is available only for UK organisations and requires the Casual employment type. */
		contract_type?:
			| 'Fixed term'
			| 'Permanent'
			| 'Casual'
			| 'Zero hours/casual'
			| 'Maximum term';
		/** Free text recorded when contract_type is Maximum term. Ignored for other contract types. Maximum 1000 characters. */
		termination_conditions?: string;
		/** The industry standard job title. */
		industry_standard_job_title?: string;
		/** The reason for the change. Saved only for Australian organisations with WGEA fields enabled; ignored otherwise. */
		reason_for_change?:
			| 'New hire - external appointment'
			| 'Rehire - external appointment'
			| 'Role change - internal appointment'
			| 'Promotion'
			| 'Secondment/temporary role change';
		/** Retain job-title-based certifications when the title changes. Ignored unless certification job title assignment is enabled for the organisation. */
		retain_certifications?: boolean;
	};
	'exitInterview.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The name of the exit interview. Cannot be blank. */
		name: string;
		/** The IDs of the members to send the exit interview to. At least one ID is required. Each ID must belong to a member of the organisation. Duplicate IDs are removed. Unknown IDs return `422` and are listed in the error message. */
		member_ids: Array<string>;
		/** The date and time the exit interview starts, in ISO 8601 format, for example `2027-06-01T00:00:00Z`. */
		start_at: string;
		/** The questions of the exit interview, in the order given. Optional. At least one question is required before the exit interview can be published. */
		questions?: Array<{
			/** The question text. Cannot be blank. */
			text: string;
			/** The question type. `text` takes a free-text answer. `single_choice` takes one answer from `options`. */
			type: 'text' | 'single_choice';
			/** The choices of a `single_choice` question. Required and cannot be empty for `single_choice`. Ignored for `text` questions. */
			options?: Array<string>;
		}>;
	};
	'exitInterview.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the exit interview to delete. */
		exit_interview_id: string;
	};
	'exitInterview.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the exit interview. */
		exit_interview_id: string;
	};
	'exitInterview.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Only return exit interviews with any of these statuses. Omit to return exit interviews of every status. */
		statuses?: Array<'draft' | 'pending' | 'published' | 'archived'>;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'exitInterview.publish': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the exit interview to publish. */
		exit_interview_id: string;
	};
	'exitInterview.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the exit interview to update. */
		exit_interview_id: string;
		/** The revised name of the exit interview. Cannot be blank. If omitted, the existing name is kept. */
		name?: string;
		/** The full list of members to send the exit interview to. Replaces the existing list and cannot be empty. Each ID must belong to a member of the organisation. Unknown IDs return `422`. If omitted, the existing members are kept. */
		member_ids?: Array<string>;
		/** The revised date and time the exit interview starts, in ISO 8601 format. If omitted, the existing start date is kept. */
		start_at?: string;
		/** The full list of questions, in the order given. Replaces all existing questions. If omitted, the existing questions are kept. */
		questions?: Array<{
			/** The question text. Cannot be blank. */
			text: string;
			/** The question type. `text` takes a free-text answer. `single_choice` takes one answer from `options`. */
			type: 'text' | 'single_choice';
			/** The choices of a `single_choice` question. Required and cannot be empty for `single_choice`. Ignored for `text` questions. */
			options?: Array<string>;
		}>;
	};
	'form.approve': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the custom form */
		form_id: string;
		/** The ID of the form response to approve */
		response_id: string;
	};
	'form.archive': {
		/** The ID of the organisation the form belongs to. */
		organisation_id: string;
		/** The ID of the form to archive. The form must currently be in `active` or `completed` status, and have at least one response. */
		form_id: string;
	};
	'form.assign': {
		/** The ID of the organisation the form belongs to. */
		organisation_id: string;
		/** The ID of the form to assign. The form must currently be in `active` status. */
		form_id: string;
		/** Who to create a to-do assignment for. Must specify `all_members: true`, or at least one of `employee_ids`, `contractor_ids`, `group_ids`, `work_location_ids`. */
		assignees: {
			/** Assign every employee and contractor in the organisation. */
			all_members?: boolean;
			/** Employee UUIDs to assign. */
			employee_ids?: Array<string>;
			/** Contractor UUIDs to assign. */
			contractor_ids?: Array<string>;
			/** Group UUIDs to assign. */
			group_ids?: Array<string>;
			/** Work location UUIDs to assign. */
			work_location_ids?: Array<string>;
		};
		/** Who to notify that the form has been assigned to them. */
		assignees_notification_policy: 'none' | 'all';
	};
	'form.close': {
		/** The ID of the organisation the form belongs to. */
		organisation_id: string;
		/** The ID of the form to close. The form must currently be in `active` status. */
		form_id: string;
	};
	'form.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The name of the form. Must be unique within the organisation (max 255 characters). */
		name: string;
		/** An optional description of the form. */
		description?: string;
		/** The ID of the category to assign to this form. Must belong to the organisation. */
		category_id: string;
		/** When `true`, the form is created in `draft` state and is not published. When `false` (the default), the form is published immediately and `access` becomes required. */
		draft?: boolean;
		/** The sections of the form. At least one section is required. */
		sections: Array<{
			/** The name of the section. */
			name: string;
			/** An optional description of the section. */
			description?: string;
			/** The questions within the section. At least one is required. */
			questions: Array<{
				/** The question text. */
				text: string;
				/** The type of the question. Some types unlock additional fields: `acknowledgment` supports `statement`; `employee_picker` supports `default_to_submitter`; `multiple_choice`, `dropdown`, and `checkboxes` require `selection_options`; `yes_no` has fixed `Yes` and `No` options and must not include… */
				type:
					| 'short_text'
					| 'long_text'
					| 'number'
					| 'date'
					| 'date_time'
					| 'multiple_choice'
					| 'dropdown'
					| 'yes_no'
					| 'checkboxes'
					| 'employee_picker'
					| 'file_upload'
					| 'acknowledgment'
					| 'signature';
				/** Whether the question must be answered. Defaults to `false`. */
				required?: boolean;
				/** Additional instructions or context for the question. */
				description?: string;
				/** A consumer-assigned stable identifier for this question. Required when another question references this one via `visibility_condition.source_question_key`. A UUID is recommended, but any non-blank string is accepted. For `yes_no` questions, always send a `key`, and send back the same `key` (as… */
				key?: string;
				/** Makes this question conditionally visible based on the answer to another question. The source question is identified by its `key`, and the `operator` must be valid for the source question's type — see the operator table below. */
				visibility_condition?: {
					/** The `key` of the question whose answer controls this question's visibility. Must match a `key` present in the sections payload. */
					source_question_key?: string;
					/** The comparison operator. Valid values depend on the source question's type — see the operator table below. */
					operator?:
						| 'equals'
						| 'contains'
						| 'before'
						| 'after'
						| 'greater_than'
						| 'less_than'
						| 'greater_than_or_equal'
						| 'less_than_or_equal'
						| 'is_one_of'
						| 'includes'
						| 'is';
					/** The value to compare the source question's answer against. */
					value?: string;
				};
				/** The acknowledgment text the employee must confirm. Only applicable to `acknowledgment` question types. */
				statement?: string;
				/** When `true`, the employee picker is pre-filled with the form submitter. Defaults to `false`. Only applicable to `employee_picker` question types. */
				default_to_submitter?: boolean;
				/** The selectable options for the question. Required for `multiple_choice`, `dropdown`, and `checkboxes` types. Must contain at least 2 options for `multiple_choice` and `dropdown`; at least 1 for `checkboxes`. Must not be sent for `yes_no` questions, whose options are always `Yes` and `No`. */
				selection_options?: Array<{
					/** The display text of the option. Cannot be blank. */
					text: string;
				}>;
			}>;
		}>;
		/** Who the form is assigned to. Required when publishing (`draft` is `false`); ignored for drafts. Provide `all_members`, or any combination of the specific recipient lists. */
		access?: {
			/** When `true`, the form is assigned to all employees and contractors in the organisation. Defaults to `false`. */
			all_members?: boolean;
			/** Employee UUIDs to assign the form to. */
			employee_ids?: Array<string>;
			/** Contractor UUIDs to assign the form to. */
			contractor_ids?: Array<string>;
			/** Group/team UUIDs to assign the form to. */
			group_ids?: Array<string>;
			/** Work location UUIDs to assign the form to. */
			work_location_ids?: Array<string>;
		};
		/** The date when the form expires, in `YYYY-MM-DD` format. Must be in the future. */
		end_date?: string;
		/** Who is notified that the form has been assigned to them when it is published. */
		assignees_notification_policy?: 'none' | 'all' | 'specific';
		/** The specific assignees to notify on publish. Required when `assignees_notification_policy` is `specific`. Must be a subset of `access`. */
		assignees_notification_list?: {
			/** Employee UUIDs to notify. */
			employee_ids?: Array<string>;
			/** Contractor UUIDs to notify. */
			contractor_ids?: Array<string>;
			/** Group/team UUIDs to notify. */
			group_ids?: Array<string>;
			/** Work location UUIDs to notify. */
			work_location_ids?: Array<string>;
		};
		/** Additional roles allowed to submit the form on behalf of the affected employee. `self` submission is always enabled and does not need to be specified. */
		submission_policies?: Array<'primary_manager' | 'secondary_manager'>;
		/** Who can view submitted responses for this form in the employee file. */
		employee_file_view_policies?: Array<
			'affected_employee' | 'primary_manager' | 'secondary_manager'
		>;
		/** Response notification policies. Use this array form when configuring multiple notification triggers; it does not include `none`. */
		notification_policies?: Array<
			'each_response' | 'all_responded' | 'daily_summary'
		>;
		/** Recipients to notify about responses, grouped by type. Used together with `notification_policies`. */
		notification_recipients?: {
			/** Specific member UUIDs to notify. */
			member_ids?: Array<string>;
			/** Group/team UUIDs whose members are notified. */
			group_ids?: Array<string>;
			/** Work location UUIDs to notify. */
			work_location_ids?: Array<string>;
			/** Group UUIDs whose group leaders are notified. */
			group_leader_of_group_ids?: Array<string>;
			/** Role-based recipients that resolve relative to each response. */
			roles?: Array<
				| 'primary_manager_of_submitter'
				| 'secondary_manager_of_submitter'
				| 'group_leader_of_submitters_group'
				| 'admins_owners'
				| 'primary_manager_of_affected_employee'
				| 'secondary_manager_of_affected_employee'
				| 'group_leader_of_affected_employees_group'
			>;
		};
	};
	'form.decline': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the custom form */
		form_id: string;
		/** The ID of the form response to decline */
		response_id: string;
		/** The reason the response is being declined */
		reason: string;
	};
	'form.delete': {
		/** The ID of the organisation the form belongs to. */
		organisation_id: string;
		/** The ID of the form to delete. Only `draft` and `active` forms that have no submitted responses can be deleted; `completed` and `archived` forms, or forms with responses, cannot. */
		form_id: string;
	};
	'form.get': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the custom form to retrieve */
		form_id: string;
	};
	'form.getByResponses': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the custom form */
		form_id: string;
		/** The ID of the form response to retrieve */
		response_id: string;
	};
	'form.list': {
		/** The ID of the organisation */
		organisation_id: string;
		/** Filter by form status */
		status?: 'draft' | 'active' | 'completed' | 'archived';
		/** Filter by category ID */
		category_id?: string;
		/** Filter by form type */
		form_type?: 'basic_form' | 'request_form';
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'form.listByAssignments': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the form */
		form_id: string;
		/** Filter assignments by completion status. Multiple values can be provided. */
		statuses?: Array<'pending' | 'completed' | 'expired'>;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'form.listByFormResponses': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the member */
		member_id: string;
		/** Filter by approval statuses. Multiple values can be provided. */
		statuses?: Array<'submitted' | 'pending' | 'approved' | 'declined'>;
		/** Return responses submitted on or after this date (YYYY-MM-DD) */
		from_date?: string;
		/** Return responses submitted on or before this date (YYYY-MM-DD) */
		to_date?: string;
		/** Filter responses by the type of the form they belong to. */
		form_type?: 'basic_form' | 'request_form';
		/** Sort order for the results. Prefix with `-` for descending order. */
		sort?:
			| 'created_at'
			| '-created_at'
			| 'status'
			| '-status'
			| 'form_name'
			| '-form_name';
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'form.listByResponses': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the custom form */
		form_id: string;
		/** Filter by approval status */
		status?: 'submitted' | 'pending' | 'approved' | 'declined';
		/** Filter by the UUID of the member who submitted the response */
		member_id?: string;
		/** Return responses submitted at or after this time */
		submitted_after?: string;
		/** Return responses submitted at or before this time */
		submitted_before?: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'form.publish': {
		/** The ID of the organisation the form belongs to. */
		organisation_id: string;
		/** The ID of the form to publish. The form must currently be in `draft` status. */
		form_id: string;
		/** Who is granted access to the form. Must specify `all_members: true`, or at least one of `employee_ids`, `contractor_ids`, `group_ids`, `work_location_ids`. */
		access: {
			/** Give every employee and contractor in the organisation access to the form. */
			all_members?: boolean;
			/** Employee UUIDs to grant access to. */
			employee_ids?: Array<string>;
			/** Contractor UUIDs to grant access to. */
			contractor_ids?: Array<string>;
			/** Group UUIDs to grant access to. */
			group_ids?: Array<string>;
			/** Work location UUIDs to grant access to. */
			work_location_ids?: Array<string>;
		};
		/** Who to notify that the form has been assigned to them. */
		assignees_notification_policy: 'none' | 'specific' | 'all';
		/** Who to notify when `assignees_notification_policy` is `specific`. Required in that case, and must be a subset of `access`. */
		assignees_notification_list?: {
			/** Employee UUIDs to notify. */
			employee_ids?: Array<string>;
			/** Contractor UUIDs to notify. */
			contractor_ids?: Array<string>;
			/** Group UUIDs to notify. */
			group_ids?: Array<string>;
			/** Work location UUIDs to notify. */
			work_location_ids?: Array<string>;
		};
		/** The date access to the form ends, in `YYYY-MM-DD` format. Cannot be in the past. */
		end_date?: string;
		/** Submission notification routing policies — when to notify recipients of a form submission. Omit to leave any existing routing configuration unchanged, or pass `[]` to explicitly clear it. */
		notification_policies?: Array<
			'each_response' | 'all_responded' | 'daily_summary'
		>;
		/** Who receives submission notifications. */
		notification_recipients?: {
			/** Member UUIDs to notify. */
			member_ids?: Array<string>;
			/** Group UUIDs to notify. */
			group_ids?: Array<string>;
			/** Work location UUIDs to notify. */
			work_location_ids?: Array<string>;
			/** Group UUIDs whose leader should be notified. */
			group_leader_of_group_ids?: Array<string>;
			/** Roles, relative to the submitter or affected employee, to notify. */
			roles?: Array<
				| 'primary_manager_of_submitter'
				| 'secondary_manager_of_submitter'
				| 'group_leader_of_submitters_group'
				| 'primary_manager_of_affected_employee'
				| 'secondary_manager_of_affected_employee'
				| 'group_leader_of_affected_employees_group'
				| 'admins_owners'
			>;
		};
	};
	'form.update': {
		/** The ID of the organisation the form belongs to. */
		organisation_id: string;
		/** The ID of the form to update. */
		form_id: string;
		/** The name of the form. Must be unique within the organisation (max 255 characters). */
		name?: string;
		/** A description of the form. */
		description?: string;
		/** The ID of the category to assign to this form. Must belong to the organisation. */
		category_id?: string;
		/** The sections of the form. **Draft forms only** — returns 422 if the form is active, completed, or archived. When provided, **replaces all existing sections** entirely. At least one section is required. Omit this field to leave existing sections unchanged. */
		sections?: Array<{
			/** The name of the section. */
			name: string;
			/** An optional description of the section. */
			description?: string;
			/** The questions within the section. At least one is required. */
			questions: Array<{
				/** The question text. */
				text: string;
				/** The type of the question. Some types unlock additional fields: `acknowledgment` supports `statement`; `employee_picker` supports `default_to_submitter`; `multiple_choice`, `dropdown`, and `checkboxes` require `selection_options`; `yes_no` has fixed `Yes` and `No` options and must not include… */
				type:
					| 'short_text'
					| 'long_text'
					| 'number'
					| 'date'
					| 'date_time'
					| 'multiple_choice'
					| 'dropdown'
					| 'yes_no'
					| 'checkboxes'
					| 'employee_picker'
					| 'file_upload'
					| 'acknowledgment'
					| 'signature';
				/** Whether the question must be answered. Defaults to `false`. */
				required?: boolean;
				/** Additional instructions or context for the question. */
				description?: string;
				/** A consumer-assigned stable identifier for this question. Required when another question references this one via `visibility_condition.source_question_key`. A UUID is recommended, but any non-blank string is accepted. For `yes_no` questions, always send a `key`, and send back the same `key` (as… */
				key?: string;
				/** Makes this question conditionally visible based on the answer to another question. The source question is identified by its `key`, and the `operator` must be valid for the source question's type — see the operator table below. */
				visibility_condition?: {
					/** The `key` of the question whose answer controls this question's visibility. Must match a `key` present in the sections payload. */
					source_question_key?: string;
					/** The comparison operator. Valid values depend on the source question's type — see the operator table below. */
					operator?:
						| 'equals'
						| 'contains'
						| 'before'
						| 'after'
						| 'greater_than'
						| 'less_than'
						| 'greater_than_or_equal'
						| 'less_than_or_equal'
						| 'is_one_of'
						| 'includes'
						| 'is';
					/** The value to compare the source question's answer against. */
					value?: string;
				};
				/** The acknowledgment text the employee must confirm. Only applicable to `acknowledgment` question types. */
				statement?: string;
				/** When `true`, the employee picker is pre-filled with the form submitter. Defaults to `false`. Only applicable to `employee_picker` question types. */
				default_to_submitter?: boolean;
				/** The selectable options for the question. Required for `multiple_choice`, `dropdown`, and `checkboxes` types. Must contain at least 2 options for `multiple_choice` and `dropdown`; at least 1 for `checkboxes`. Must not be sent for `yes_no` questions, whose options are always `Yes` and `No`. */
				selection_options?: Array<{
					/** The display text of the option. Cannot be blank. */
					text: string;
				}>;
			}>;
		}>;
		/** Additional roles allowed to submit the form on behalf of the affected employee. `self` submission is always enabled and does not need to be specified. Pass an empty array to clear all additional policies. */
		submission_policies?: Array<'primary_manager' | 'secondary_manager'>;
		/** Who can view submitted responses for this form in the employee file. Pass an empty array to clear all policies. */
		employee_file_view_policies?: Array<
			'affected_employee' | 'primary_manager' | 'secondary_manager'
		>;
		/** Response notification policies. Pass an empty array to disable response notifications. */
		notification_policies?: Array<
			'each_response' | 'all_responded' | 'daily_summary'
		>;
		/** Recipients to notify about responses, grouped by type. Used together with `notification_policies`. */
		notification_recipients?: {
			/** Specific member UUIDs to notify. */
			member_ids?: Array<string>;
			/** Group/team UUIDs whose members are notified. */
			group_ids?: Array<string>;
			/** Work location UUIDs to notify. */
			work_location_ids?: Array<string>;
			/** Group UUIDs whose group leaders are notified. */
			group_leader_of_group_ids?: Array<string>;
			/** Role-based recipients that resolve relative to each response. */
			roles?: Array<
				| 'primary_manager_of_submitter'
				| 'secondary_manager_of_submitter'
				| 'group_leader_of_submitters_group'
				| 'admins_owners'
				| 'primary_manager_of_affected_employee'
				| 'secondary_manager_of_affected_employee'
				| 'group_leader_of_affected_employees_group'
			>;
		};
	};
	'formCategory.create': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The name of the form category. Must be unique within the organisation and cannot exceed 20 characters. */
		name: string;
	};
	'formCategory.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the form category to delete. System categories cannot be deleted. */
		form_category_id: string;
	};
	'formCategory.list': {
		/** The ID of the organisation */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'formCategory.update': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the form category to update */
		form_category_id: string;
		/** The new name for the form category. Must be unique within the organisation (case-insensitive) and cannot exceed 20 characters. */
		name: string;
	};
	'formTemplate.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The name of the form template. Must be unique within the organisation (max 255 characters). */
		name: string;
		/** An optional description of the form template. */
		description?: string;
		/** The ID of the category to assign to this template. Must belong to the organisation. */
		category_id: string;
		/** The sections of the form template. At least one section is required. */
		sections: Array<{
			/** The name of the section. */
			name: string;
			/** An optional description of the section. */
			description?: string;
			/** The questions within the section. */
			questions: Array<{
				/** The question text. */
				text: string;
				/** The type of the question. Some types unlock additional fields: `acknowledgment` supports `statement`; `employee_picker` supports `default_to_submitter`; `multiple_choice`, `dropdown`, and `checkboxes` require `selection_options`; `yes_no` has fixed `Yes` and `No` options and must not include… */
				type:
					| 'short_text'
					| 'long_text'
					| 'number'
					| 'date'
					| 'date_time'
					| 'multiple_choice'
					| 'dropdown'
					| 'yes_no'
					| 'checkboxes'
					| 'employee_picker'
					| 'file_upload'
					| 'acknowledgment'
					| 'signature';
				/** Whether the question must be answered. Defaults to `false`. */
				required?: boolean;
				/** Additional instructions or context for the question. */
				description?: string;
				/** A caller-assigned stable identifier for the question. Used to reference this question in `visibility_condition` rules on other questions. Any non-blank string is accepted; UUIDs are conventional. Unlike the system-generated `id` in the response, this value is mutable and meaningful within the… */
				key?: string;
				/** An optional condition that controls whether this question is visible and required. When present, the question is hidden (and not required) until the condition is met. */
				visibility_condition?: {
					/** The `key` of the question whose answer is evaluated. Must match a `key` defined on another question in the same form. */
					source_question_key?: string;
					/** The comparison operator to apply. Valid operators depend on the `type` of the source question — see the operator reference table below. */
					operator?:
						| 'equals'
						| 'contains'
						| 'is'
						| 'includes'
						| 'is_one_of'
						| 'greater_than'
						| 'less_than'
						| 'greater_than_or_equal'
						| 'less_than_or_equal'
						| 'before'
						| 'after';
					/** The value to compare the source question's answer against. */
					value?: string;
				};
				/** The acknowledgment text the employee must confirm. Only applicable to `acknowledgment` question types. */
				statement?: string;
				/** When `true`, the employee picker is pre-filled with the form submitter. Defaults to `false`. Only applicable to `employee_picker` question types. */
				default_to_submitter?: boolean;
				/** The selectable options for the question. Required for `multiple_choice`, `dropdown`, and `checkboxes` types. Must contain at least 2 options for `multiple_choice` and `dropdown`; at least 1 for `checkboxes`. Must not be sent for `yes_no` questions, whose options are always `Yes` and `No`. */
				selection_options?: Array<{
					/** The display text of the option. Cannot be blank. */
					text: string;
				}>;
			}>;
		}>;
		/** Additional roles allowed to submit the form on behalf of the affected employee. `self` submission is always enabled and does not need to be specified. */
		submission_policies?: Array<'primary_manager' | 'secondary_manager'>;
		/** Who can view submitted responses for this template in the employee file. */
		employee_file_view_policies?: Array<
			'affected_employee' | 'primary_manager' | 'secondary_manager'
		>;
	};
	'formTemplate.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the form template to delete. System templates cannot be deleted. */
		template_id: string;
	};
	'formTemplate.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the form template. */
		template_id: string;
	};
	'formTemplate.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'formTemplate.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the form template to update. System templates cannot be updated. */
		template_id: string;
		/** The name of the form template. Must be unique within the organisation (max 255 characters). */
		name?: string;
		/** A description of the form template. */
		description?: string;
		/** The ID of the category to assign to this template. Must belong to the organisation. */
		category_id?: string;
		/** The sections of the form template. When provided, **replaces all existing sections** entirely. At least one section is required. Omit this field to leave existing sections unchanged. */
		sections?: Array<{
			/** The name of the section. */
			name: string;
			/** An optional description of the section. */
			description?: string;
			/** The questions within the section. */
			questions: Array<{
				/** The question text. */
				text: string;
				/** The type of the question. Some types unlock additional fields: `acknowledgment` supports `statement`; `employee_picker` supports `default_to_submitter`; `multiple_choice`, `dropdown`, and `checkboxes` require `selection_options`; `yes_no` has fixed `Yes` and `No` options and must not include… */
				type:
					| 'short_text'
					| 'long_text'
					| 'number'
					| 'date'
					| 'date_time'
					| 'multiple_choice'
					| 'dropdown'
					| 'yes_no'
					| 'checkboxes'
					| 'employee_picker'
					| 'file_upload'
					| 'acknowledgment'
					| 'signature';
				/** Whether the question must be answered. Defaults to `false`. */
				required?: boolean;
				/** Additional instructions or context for the question. */
				description?: string;
				/** A consumer-assigned stable identifier for this question. Must be unique across all questions in the sections payload. Required when another question references this question via `visibility_condition.source_question_key`. A UUID is recommended but any non-blank string is accepted. For `yes_no`… */
				key?: string;
				/** Makes this question conditionally visible based on the answer to another question. The source question must be identified by its `key`. The `operator` must be valid for the source question's type — see the operator table below. */
				visibility_condition?: {
					/** The `key` of the question whose answer controls this question's visibility. Must match a `key` present in the sections payload. */
					source_question_key?: string;
					/** The comparison operator. Valid values depend on the source question's type — see the operator table below. */
					operator?:
						| 'equals'
						| 'contains'
						| 'before'
						| 'after'
						| 'greater_than'
						| 'less_than'
						| 'greater_than_or_equal'
						| 'less_than_or_equal'
						| 'is_one_of'
						| 'includes'
						| 'is';
					/** The value to compare the source answer against. */
					value?: string;
				};
				/** The acknowledgment text the employee must confirm. Only applicable to `acknowledgment` question types. */
				statement?: string;
				/** When `true`, the employee picker is pre-filled with the form submitter. Defaults to `false`. Only applicable to `employee_picker` question types. */
				default_to_submitter?: boolean;
				/** The selectable options for the question. Required for `multiple_choice`, `dropdown`, and `checkboxes` types. Must contain at least 2 options for `multiple_choice` and `dropdown`; at least 1 for `checkboxes`. Must not be sent for `yes_no` questions, whose options are always `Yes` and `No`. */
				selection_options?: Array<{
					/** The display text of the option. Cannot be blank. */
					text: string;
				}>;
			}>;
		}>;
		/** Additional roles allowed to submit the form on behalf of the affected employee. `self` submission is always enabled and does not need to be specified. Pass an empty array to clear all additional policies. */
		submission_policies?: Array<'primary_manager' | 'secondary_manager'>;
		/** Who can view submitted responses for this template in the employee file. Pass an empty array to clear all policies. */
		employee_file_view_policies?: Array<
			'affected_employee' | 'primary_manager' | 'secondary_manager'
		>;
	};
	'goal.create': {
		/** The UUID of the organisation to create the goal in. */
		organisation_id: string;
		/** The title of the goal (max 255 characters). */
		name: string;
		/** The type of the goal. */
		goal_type: string;
		/** The UUID of the employee who owns this goal. */
		owner_id: string;
		/** The due date of the goal in ISO 8601 format (`YYYY-MM-DD`). Must be a future date. */
		due_date: string;
		/** A longer description providing context or explanation for the goal. */
		description?: string;
		/** The UUID of an existing goal to align this goal to. */
		parent_id?: string;
		/** The UUID of the group to associate with this goal. Required when `goal_type=group`. */
		group_id?: string;
		/** When `true`, this goal's progress rolls up into the parent goal's progress calculation. Ignored if `parent_id` is not set. Default: `false`. */
		feed_to_parent?: boolean;
		/** Who can see the goal. - `everyone` — visible to all organisation members - `participants` — visible only to the owner and key result collaborators - `groups` — visible only to members of the associated group (only valid when `goal_type=group`) Default: `participants` */
		visibility_type?: 'everyone' | 'participants' | 'groups';
		/** An array of file IDs to attach to this goal. IDs are obtained from the [Upload a File](#upload-goal-files) endpoint. */
		attachment_ids?: Array<string>;
	};
	'goal.createByKeyResults': {
		/** The UUID of the organisation the goal belongs to. */
		organisation_id: string;
		/** The UUID of the goal to create the key result under. */
		goal_id: string;
		/** The name of the key result. */
		name: string;
		/** A longer description providing context for the key result. */
		description?: string;
		/** The unit type used to measure progress. Determines how `start_value`, `target_value`, and check-in values are interpreted. - `numerical` — a plain number - `percentage` — a percentage from 0-100 - `monetary` — a currency amount; requires `sub_unit` - `complete` — a boolean-style 0/1 completion… */
		unit: 'numerical' | 'percentage' | 'monetary' | 'complete';
		/** The ISO currency code (e.g. `AUD`, `USD`) used to display the value. Required when `unit` is `monetary`. */
		sub_unit?: string;
		/** The starting value of the key result. Must differ from `target_value`. */
		start_value: number;
		/** The target value to achieve. Must differ from `start_value`. */
		target_value: number;
		/** The due date of the key result in ISO 8601 format (`YYYY-MM-DD`). Must be a future date, and cannot be after the due date of the parent goal. */
		due_date: string;
		/** The UUID of the employee who owns this key result. */
		owner_id: string;
		/** The UUIDs of employees collaborating on this key result. */
		collaborators?: Array<string>;
	};
	'goal.delete': {
		/** The UUID of the organisation the goal belongs to. */
		organisation_id: string;
		/** The UUID of the goal the key result belongs to. */
		goal_id: string;
		/** The UUID of the key result to delete. */
		key_result_id: string;
	};
	'goal.deleteByGoals': {
		/** The UUID of the organisation the goal belongs to. */
		organisation_id: string;
		/** The UUID of the goal to delete. */
		goal_id: string;
	};
	'goal.get': {
		/** The UUID of the organisation the goal belongs to. */
		organisation_id: string;
		/** The UUID of the goal to retrieve. */
		goal_id: string;
	};
	'goal.getByKeyResults': {
		/** The UUID of the organisation the goal belongs to. */
		organisation_id: string;
		/** The UUID of the goal the key result belongs to. */
		goal_id: string;
		/** The UUID of the key result to retrieve. */
		key_result_id: string;
	};
	'goal.list': {
		/** The UUID of the organisation to retrieve goals for. */
		organisation_id: string;
		/** Filter by goal type. */
		goal_type?: 'company' | 'group' | 'individual';
		/** Filter by health status. */
		health_status?: 'on_track' | 'making_progress' | 'off_track';
		/** Filter goals by status. */
		status?: 'active' | 'archived';
		/** Filter by the UUID of the goal owner. */
		owner_id?: string;
		/** Filter by the UUID of the group (team) associated with the goal. Only relevant for `goal_type=group`. */
		group_id?: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'goal.listByComments': {
		/** The UUID of the organisation the goal belongs to. */
		organisation_id: string;
		/** The UUID of the goal to retrieve comments for. */
		goal_id: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'goal.listByKeyResults': {
		/** The UUID of the organisation the goal belongs to. */
		organisation_id: string;
		/** The UUID of the goal to retrieve key results for. */
		goal_id: string;
		/** Filter key results by status. */
		status?: string;
		/** Filter by health status. */
		health_status?: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'goal.update': {
		/** The UUID of the organisation the goal belongs to. */
		organisation_id: string;
		/** The UUID of the goal to update. */
		goal_id: string;
		/** The name of the goal. Cannot be blank if provided. */
		name?: string;
		/** The description of the goal. */
		description?: string;
		/** The due date of the goal in ISO 8601 format (`YYYY-MM-DD`). Must not be earlier than the due date of any key result on this goal. */
		due_date?: string;
		/** The type of the goal. */
		goal_type?: string;
		/** The UUID of the member to set as the goal owner. Must be a member of the organisation; returns 404 if not found. */
		owner_id?: string;
		/** The UUID of the goal to align this goal under. Must be a visible goal within the organisation; returns 404 if not found or not accessible. */
		parent_id?: string;
		/** The UUID of the group to associate with this goal. Only takes effect when `goal_type` is (or is already) `group`. Returns 404 if the group is not found in the organisation. */
		group_id?: string;
		/** Who can see the goal. `everyone` is visible to all organisation members; `participants` is visible only to the owner and key result collaborators; `groups` is visible only to members of the associated group (only valid for `goal_type=group`). */
		visibility_type?: 'everyone' | 'groups' | 'participants';
		/** Whether progress on this goal feeds into the parent goal's progress. */
		feed_to_parent?: boolean;
		/** The complete set of file UUIDs to attach to the goal. **Replaces** the existing attachment set — any attachment not included is removed. Pass an empty array (`[]`) to remove all attachments. Omit this field entirely to leave attachments unchanged. */
		attachment_ids?: Array<string>;
	};
	'goal.updateByKeyResults': {
		/** The UUID of the organisation the goal belongs to. */
		organisation_id: string;
		/** The UUID of the goal the key result belongs to. */
		goal_id: string;
		/** The UUID of the key result to update. */
		key_result_id: string;
		/** The name of the key result. */
		name?: string;
		/** A longer description providing context for the key result. */
		description?: string;
		/** The unit type used to measure progress. Determines how `start_value`, `target_value`, and check-in values are interpreted. - `numerical` — a plain number - `percentage` — a percentage from 0-100 - `monetary` — a currency amount; requires `sub_unit` - `complete` — a boolean-style 0/1 completion… */
		unit?: 'numerical' | 'percentage' | 'monetary' | 'complete';
		/** The ISO currency code (e.g. `AUD`, `USD`) used to display the value. */
		sub_unit?: string;
		/** The starting value of the key result. Must differ from the effective `target_value`. */
		start_value?: number;
		/** The target value to achieve. Must differ from the effective `start_value`. */
		target_value?: number;
		/** The due date of the key result in ISO 8601 format (`YYYY-MM-DD`). Must be a future date, and cannot be after the due date of the parent goal. */
		due_date?: string;
		/** The UUID of the employee who owns this key result. */
		owner_id?: string;
		/** The UUIDs of employees collaborating on this key result. This is a full replacement of the existing collaborators list. */
		collaborators?: Array<string>;
		/** Not updatable via this endpoint — use the check-in flow to record progress. Including this field returns a `422` error. */
		current_value?: number;
	};
	'goal.updateMany': {
		/** The UUID of the organisation the goal belongs to. */
		organisation_id: string;
		/** The UUID of the goal the key result belongs to. */
		goal_id: string;
		/** The UUID of the key result to archive or unarchive. */
		key_result_id: string;
		/** The desired archive state of the key result. Use `archived` to archive the key result, or `active` to unarchive it. */
		status: string;
	};
	'goal.updateManyByArchiveStatus': {
		/** The UUID of the organisation the goal belongs to. */
		organisation_id: string;
		/** The UUID of the goal to archive or unarchive. */
		goal_id: string;
		/** The desired archive state of the goal. Use `archived` to archive the goal, or `active` to unarchive it. */
		status: string;
		/** An optional reason for archiving the goal. When provided, the reason is recorded as a comment on the goal. Ignored when `status` is `active`. */
		reason?: string;
	};
	'goal.updateManyByStatus': {
		/** The UUID of the organisation the goal belongs to. */
		organisation_id: string;
		/** The UUID of the goal the key result belongs to. */
		goal_id: string;
		/** The UUID of the key result to check in on. */
		key_result_id: string;
		/** The new current value for the key result. For key results using the `complete` unit type, only `0` or `1` is accepted. */
		current_value: number;
		/** The health status to record for this check-in. Allowed values: `on_track`, `making_progress`, `off_track`. */
		health_status: string;
		/** An optional comment to include with the check-in. Maximum 5,000 characters. */
		comment?: string;
	};
	'goal.updateManyByStatusPatch': {
		/** The UUID of the organisation the goal belongs to. */
		organisation_id: string;
		/** The UUID of the goal to check in on. */
		goal_id: string;
		/** The health status to record for this check-in. Allowed values: `on_track`, `making_progress`, `off_track`. */
		health_status: string;
		/** An optional comment to include with the check-in. Maximum 5,000 characters. */
		comment?: string;
	};
	'happinessSurvey.configuration': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** How often the survey is sent. Required when no survey exists yet. If omitted, the existing frequency is kept. */
		frequency_type?: 'weekly' | 'fortnightly' | 'monthly' | 'quarterly';
		/** Cannot be in the past. Required when no survey exists yet. */
		send_date?: string;
		/** Whole number of days the survey stays open, 1 or more. Cannot exceed 6 days for weekly, 13 for fortnightly, 27 for monthly or 90 for quarterly, checked against the new `frequency_type` if supplied, otherwise the current one. Required when no survey exists yet. */
		survey_duration?: number;
		/** `active` turns the survey on and it sends on its send date. Frequency, send date and duration must be set, or supplied in the same request. */
		status?: 'active' | 'off';
	};
	'happinessSurvey.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the survey period. */
		survey_period_id: string;
	};
	'happinessSurvey.getConfiguration': {
		/** The ID of the organisation. */
		organisation_id: string;
	};
	'happinessSurvey.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Only return periods whose send date is on or after this date. */
		start_date?: string;
		/** Only return periods whose send date is on or before this date. Must be on or after `start_date`. */
		end_date?: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'happinessSurvey.listByAnswers': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the survey period. */
		survey_period_id: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'inductionContent.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The type of induction content to create. */
		type:
			| 'FileInductionContent'
			| 'VideoInductionContent'
			| 'LinkInductionContent';
		/** The name of the induction content item. */
		name: string;
		/** Whether employee acknowledgement is required. Defaults to false. */
		required?: boolean;
		/** The renewal cadence. Required when `required` is `true`. Must be omitted or null when `required` is `false`. */
		renewal_type?: 'one_off' | 'yearly';
		/** The file handle returned by POST `.../file_uploads`. Required for `FileInductionContent` items. Obtain this by uploading a file first. */
		file_id?: string;
		/** The YouTube URL for `VideoInductionContent`, or the `http://`/`https://` URL for `LinkInductionContent`. Not used for `FileInductionContent`. */
		content?: string;
	};
	'inductionContent.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the induction content item to delete. */
		induction_content_id: string;
	};
	'inductionContent.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the induction content item. */
		induction_content_id: string;
	};
	'inductionContent.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'inductionContent.share': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the induction content item to share. */
		induction_content_id: string;
		/** When `true`, shares the item with every active member of the organisation. When `false`, shares only with the members resolved from the targeting arrays. */
		shared_all: boolean;
		/** Array of group (team) UUIDs to share the item with. Ignored when `shared_all` is `true`. */
		group_ids?: Array<string>;
		/** Array of work location UUIDs to share the item with. Ignored when `shared_all` is `true`. */
		location_ids?: Array<string>;
		/** Array of employing entity UUIDs to share the item with. Ignored when `shared_all` is `true`. */
		employing_entity_ids?: Array<string>;
		/** Array of member UUIDs to share the item with. Ignored when `shared_all` is `true`. */
		member_ids?: Array<string>;
	};
	'inductionContent.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the induction content item to update. */
		induction_content_id: string;
		/** The type of induction content. */
		type?:
			| 'FileInductionContent'
			| 'VideoInductionContent'
			| 'LinkInductionContent';
		/** The name of the induction content item. */
		name?: string;
		/** Whether employee acknowledgement is required. */
		required?: boolean;
		/** The renewal cadence. Required when `required` is `true`. Must be omitted or null when `required` is `false`. */
		renewal_type?: 'one_off' | 'yearly';
		/** A new file handle from POST `.../file_uploads`. Providing a new `file_id` replaces the existing file and clears all employee acknowledgements — see `acknowledgements_cleared` in the response. */
		file_id?: string;
		/** The YouTube URL for `VideoInductionContent`, or the `http://`/`https://` URL for `LinkInductionContent`. */
		content?: string;
	};
	'kioskMember.list': {
		/** ID of the organisation */
		organisation_id: string;
		/** Search members by name */
		query?: string;
		/** Filter by cost centre UUIDs. Applicable for organisations without advanced rostering. */
		cost_centre_uuids?: Array<string>;
		/** Filter by work site UUIDs. Applicable for organisations with advanced rostering. */
		work_site_uuids?: Array<string>;
		/** Filter by Hero Time Clock access status */
		kiosk_access_statuses?: Array<'awaiting_passcode' | 'enabled' | 'disabled'>;
		/** Sort order for the results. Prefix with `-` for descending order. */
		sort?: 'name' | '-name' | 'kiosk_access_status' | '-kiosk_access_status';
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'kioskMember.updateMany': {
		/** ID of the organisation */
		organisation_id: string;
		/** IDs of the members to grant Kiosk access to */
		member_ids: Array<string>;
	};
	'kioskMember.updateManyByBulkRevokeAccess': {
		/** ID of the organisation */
		organisation_id: string;
		/** IDs of members to revoke Hero Time Clock access from. Maximum 50 members per request. */
		member_ids: Array<string>;
		/** Whether to send email notifications to affected members after revoking access */
		notify_members?: boolean;
	};
	'labourRule.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** ID of the work site this labour rule belongs to. */
		work_site_id: string;
		/** Name of the labour rule. Must be unique within the organisation. */
		name: string;
		/** How headcount coverage is determined. "linear" adds headcount in steps as the metric value grows; "range" picks headcount from a step table. */
		coverage_type: 'linear' | 'range';
		/** The sales metric used to calculate required headcount. */
		metric_type:
			| 'gross_sales'
			| 'net_sales'
			| 'category'
			| 'order_type'
			| 'transaction_count';
		/** ID of the reporting type. Required when metric_type is "category" or "order_type". */
		metric_reporting_type_id?: string;
		/** Whether to use forecasted metric data rather than actual data. */
		metric_forecasted: boolean;
		/** Coverage requirements definition. Shape depends on coverage_type: **linear** — requires: `minimum_headcount` (positive number), `step_headcount` (positive number), `per_dollar_step_size` (positive number). Optional: `maximum_headcount` (positive number ≥ minimum_headcount). Headcount =… */
		coverage_definition: EmploymentheroJsonValue;
		/** IDs of positions to assign to the new rule. Defaults to none when omitted. */
		hr_position_ids?: Array<string>;
		/** When the labour rule is active. "any_time" applies at any time; "within_operating_hours" applies only within the work site's configured operating hours. */
		run_time_type?: 'any_time' | 'within_operating_hours';
		/** Buffer duration in hours (0.5-hour increments) before or after operating hours start. Only valid when run_time_type is "within_operating_hours". */
		start_buffer_amount?: number;
		/** Direction of the start buffer relative to operating hours start. Only valid when run_time_type is "within_operating_hours". */
		start_buffer_direction?: 'before' | 'after';
		/** Buffer duration in hours (0.5-hour increments) before or after operating hours end. Only valid when run_time_type is "within_operating_hours". */
		end_buffer_amount?: number;
		/** Direction of the end buffer relative to operating hours end. Only valid when run_time_type is "within_operating_hours". */
		end_buffer_direction?: 'before' | 'after';
	};
	'labourRule.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the labour rule to delete. */
		id: string;
	};
	'labourRule.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the labour rule. */
		id: string;
	};
	'labourRule.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Filter labour rules to a specific work site. When omitted, returns rules for all work sites the caller can see. */
		work_site_id?: string;
		/** Page number (1-based). Defaults to 1. */
		page_index?: number;
		/** Number of results per page. Defaults to 20. Maximum 100. */
		item_per_page?: number;
	};
	'labourRule.listByMetrics': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the work site to retrieve available metrics for. Required. */
		work_site_id: string;
	};
	'labourRule.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the labour rule to update. */
		id: string;
		/** ID of the work site to move the rule to. Omit to keep the current work site. */
		work_site_id?: string;
		/** Updated name. Must be unique within the organisation. */
		name?: string;
		/** How headcount coverage is determined. */
		coverage_type?: 'linear' | 'range';
		/** The sales metric used to calculate required headcount. */
		metric_type?:
			| 'gross_sales'
			| 'net_sales'
			| 'category'
			| 'order_type'
			| 'transaction_count';
		/** ID of the reporting type. Required when metric_type is "category" or "order_type". */
		metric_reporting_type_id?: string;
		/** Whether to use forecasted metric data. */
		metric_forecasted?: boolean;
		/** Full replacement of the coverage definition. Shape depends on coverage_type — see create docs for details. */
		coverage_definition?: EmploymentheroJsonValue;
		/** Omit to leave current assignments untouched; pass `[]` to clear them; pass a list of IDs to replace the assignments with exactly that list. */
		hr_position_ids?: Array<string>;
		/** When the labour rule is active. */
		run_time_type?: 'any_time' | 'within_operating_hours';
		/** Buffer duration in hours (0.5-hour increments) at the start of operating hours. Only valid when run_time_type is "within_operating_hours". */
		start_buffer_amount?: number;
		/** Direction of the start buffer. */
		start_buffer_direction?: 'before' | 'after';
		/** Buffer duration in hours (0.5-hour increments) at the end of operating hours. */
		end_buffer_amount?: number;
		/** Direction of the end buffer. */
		end_buffer_direction?: 'before' | 'after';
	};
	'leaveBalance.bulk': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** List of {{leaveBalance.name | lower}} updates to apply. Maximum 30 items per request. */
		updates: Array<{
			/** The ID of the employee who owns the {{leaveBalance.name | lower}}. */
			employee_id: string;
			/** The ID of the {{leaveBalance.name | lower}} to update. It must belong to the employee in `employee_id`. */
			leave_balance_id: string;
			/** The new accrued leave balance amount to set. Must be a finite number. */
			accrued_amount: number;
			/** The reason for this adjustment. */
			reason: string;
		}>;
	};
	'leaveBalance.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the employee whose {{leaveBalance.namePlural | lower}} to retrieve */
		employee_id: string;
		/** Only return {{leaveBalance.namePlural | lower}} in these leave categories. Up to 100 IDs; more than 100 returns `422`. */
		leave_category_ids?: Array<string>;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'leaveBalance.update': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the employee whose {{leaveBalance.name | lower}} to update */
		employee_id: string;
		/** The ID of the {{leaveBalance.name | lower}} to update */
		id: string;
		/** The new accrued leave balance amount to set. */
		accrued_amount: number;
		/** The reason for this adjustment (used for audit trail). */
		reason: string;
	};
	'leaveCategories.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'leaveRequests.approve': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee who owns the {{leaveRequest.name | lower}}. */
		employee_id: string;
		/** The ID of the {{leaveRequest.name | lower}} to approve. */
		leave_request_id: string;
	};
	'leaveRequests.create': {
		/** The ID of the organisation to create the {{leaveRequest.name | lower}} */
		organisation_id: string;
		/** The ID of the employee to create the {{leaveRequest.name | lower}} for */
		employee_id: string;
		/** The category id of the {{leaveRequest.name | lower}} */
		leave_category_id: string;
		/** The start date of the {{leaveRequest.name | lower}} (`YYYY-MM-DD` format) */
		start_date: string;
		/** The end date of the {{leaveRequest.name | lower}} (`YYYY-MM-DD` format) */
		end_date: string;
		/** The comment for the {{leaveRequest.name | lower}} */
		comment?: string;
		/** Array of objects specifying custom hours for specific dates */
		hours_per_day?: Array<{
			/** The date in `YYYY-MM-DD` format */
			date?: string;
			/** The number of hours for this specific date */
			hours?: number;
		}>;
		/** An array of file IDs obtained from the Upload Leave Request Files endpoint. Maximum 10 files per leave request. */
		file_upload_ids?: Array<string>;
	};
	'leaveRequests.decline': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee who owns the {{leaveRequest.name | lower}}. */
		employee_id: string;
		/** The ID of the {{leaveRequest.name | lower}} to decline. */
		leave_request_id: string;
		/** Optional reason for declining the {{leaveRequest.name | lower}}. */
		reason?: string;
	};
	'leaveRequests.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee whose leave request is being deleted. */
		employee_id: string;
		/** The ID of the leave request to permanently delete. */
		leave_request_id: string;
	};
	'leaveRequests.get': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the {{leaveRequest.name | lower}} to retrieve */
		id: string;
	};
	'leaveRequests.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The start date of the {{leaveRequest.name | lower}} (`YYYY-MM-DD` format) */
		start_date?: string;
		/** The end date of the {{leaveRequest.name | lower}} (`YYYY-MM-DD` format) */
		end_date?: string;
		/** The status of the {{leaveRequest.namePlural | lower}}. Multiple values can be provided, up to a maximum of 100. Providing more than 100 returns `422`. */
		statuses?: Array<'pending' | 'approved' | 'declined'>;
		/** The leave category of the {{leaveRequest.namePlural | lower}}. Returns no results for a sensitive leave category the caller cannot view (the caller's own requests are still returned), and requests recorded against a payroll pay category never match. */
		leave_category_id?: string;
		/** Only return {{leaveRequest.namePlural | lower}} for these employees. Up to 100 IDs; more than 100 returns `422`. IDs that do not match any employee return no results. */
		employee_ids?: Array<string>;
		/** Only return {{leaveRequest.namePlural | lower}} in these leave categories. Up to 100 IDs; more than 100 returns `422`. Sensitive leave categories the caller cannot view, and IDs that do not match any category, return no results. */
		leave_category_ids?: Array<string>;
		/** Only return {{leaveRequest.namePlural | lower}} submitted on or after this date, inclusive (`YYYY-MM-DD` format). Matches on `created_at`. Must not be later than `submitted_to`, or the request returns `422`. */
		submitted_from?: string;
		/** Only return {{leaveRequest.namePlural | lower}} submitted on or before this date, inclusive (`YYYY-MM-DD` format). Matches on `created_at`. Must not be earlier than `submitted_from`, or the request returns `422`. */
		submitted_to?: string;
		/** Only return {{leaveRequest.namePlural | lower}} updated strictly after this time. Matches on `updated_at`. Use an ISO 8601 datetime, for example `2024-01-01T00:00:00Z`. An invalid value returns `422`. */
		updated_since?: string;
		/** Only return {{leaveRequest.namePlural | lower}} processed through payroll (`true`) or not yet processed (`false`). Partially processed {{leaveRequest.namePlural | lower}} are not processed and are returned with `false`. */
		processed?: boolean;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'leaveRequests.listByLeaveRequests': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the employee whose {{leaveRequest.namePlural | lower}} to retrieve */
		employee_id: string;
		/** The status of the {{leaveRequest.namePlural | lower}}. Multiple values can be provided. */
		statuses?: Array<'pending' | 'approved' | 'declined'>;
		/** The start date of the {{leaveRequest.name | lower}} (`YYYY-MM-DD` format) */
		start_date?: string;
		/** The end date of the {{leaveRequest.name | lower}} (`YYYY-MM-DD` format) */
		end_date?: string;
		/** The leave category of the {{leaveRequest.namePlural | lower}} */
		leave_category_id?: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'leaveRequests.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the employee whose leave request is being updated. */
		employee_id: string;
		/** The ID of the leave request to update. */
		leave_request_id: string;
		/** The start date of the {{leaveRequest.name | lower}} in `YYYY-MM-DD` format. Omit to keep the existing value. */
		start_date?: string;
		/** The end date of the {{leaveRequest.name | lower}} in `YYYY-MM-DD` format. Omit to keep the existing value. */
		end_date?: string;
		/** The UUID of the leave category. Omit to keep the existing category. */
		leave_category_id?: string;
		/** A comment or note for the {{leaveRequest.name | lower}}. Omit to keep the existing comment. */
		comment?: string;
		/** Array of objects specifying custom hours for specific dates. Omit to keep the existing hours per day configuration. */
		hours_per_day?: Array<{
			/** The date in `YYYY-MM-DD` format. */
			date?: string;
			/** The number of hours for this date. Must be between -24 and 24. */
			hours?: number;
		}>;
		/** An array of file IDs obtained from the Upload Leave Request Files endpoint. Replaces all existing attachments. Pass an empty array to remove all attachments. Omit to keep the existing attachments. Maximum 10 files per leave request. */
		file_upload_ids?: Array<string>;
	};
	'oneOnOne.cancel': {
		/** The UUID of the organisation the 1:1 meeting belongs to. */
		organisation_id: string;
		/** The UUID of the 1:1 meeting the session belongs to. */
		one_on_one_id: string;
		/** The UUID of the session to cancel. */
		session_id: string;
		/** The reason for cancelling the session. */
		cancellation_reason?: string;
	};
	'oneOnOne.create': {
		/** The UUID of the organisation to create the 1:1 meeting in. */
		organisation_id: string;
		/** The UUID of the member who organises the meeting. */
		organiser_id: string;
		/** The UUID of the member invited as the guest. Must be a different member from the organiser. */
		guest_id: string;
		/** The title of the 1:1 meeting. */
		title: string;
		/** The date and time the first session is planned for in RFC 3339 format. */
		planned_at: string;
		/** The time zone the meeting is scheduled in. Defaults to the organiser's time zone. */
		time_zone?: string;
		/** How often the meeting repeats. */
		frequency?: string;
		/** The unit of the custom recurrence. Only used when `frequency=custom`. */
		recurring_type?: string;
		/** The number of `recurring_type` units between sessions. Only used when `frequency=custom`. */
		interval?: number;
		/** The duration of each session in minutes. */
		duration_minutes?: number;
		/** The UUIDs of members collaborating on the meeting. Up to 3 collaborators are allowed. */
		collaborator_ids?: Array<string>;
		/** Whether the meeting is synced to the participants calendars. */
		calendar_sync_enabled?: boolean;
		/** How the meeting link is set on calendar events: `disabled` adds no link, `auto` generates one and `custom` uses `custom_meeting_link`. */
		meeting_link_mode?: string;
		/** The meeting link to use when `meeting_link_mode=custom`. */
		custom_meeting_link?: string;
		/** Whether the meeting agenda is synced to the calendar event description. */
		calendar_agenda_sync_enabled?: boolean;
	};
	'oneOnOne.delete': {
		/** The UUID of the organisation the 1:1 meeting belongs to. */
		organisation_id: string;
		/** The UUID of the 1:1 meeting to delete. */
		one_on_one_id: string;
	};
	'oneOnOne.get': {
		/** The UUID of the organisation the 1:1 meeting belongs to. */
		organisation_id: string;
		/** The UUID of the 1:1 meeting to retrieve. */
		one_on_one_id: string;
	};
	'oneOnOne.list': {
		/** The UUID of the organisation to retrieve 1:1 meetings for. */
		organisation_id: string;
		/** Filter by the UUID of a member who is the organiser or guest of the meeting. */
		member_id?: string;
		/** Filter meetings by one or more statuses. */
		statuses?: Array<
			'in_progress' | 'completed' | 'cancelled' | 'archived' | 'not_held'
		>;
		/** Filter by the role the member plays in the meeting. */
		role?: 'organiser' | 'guest';
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'oneOnOne.listBySessions': {
		/** The UUID of the organisation the 1:1 meeting belongs to. */
		organisation_id: string;
		/** The UUID of the 1:1 meeting to retrieve sessions for. */
		one_on_one_id: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'oneOnOne.update': {
		/** The UUID of the organisation the 1:1 meeting belongs to. */
		organisation_id: string;
		/** The UUID of the 1:1 meeting to update. */
		one_on_one_id: string;
		/** The title of the 1:1 meeting. */
		title?: string;
		/** The date and time the first session is planned for in RFC 3339 format. */
		planned_at?: string;
		/** The time zone the meeting is scheduled in. */
		time_zone?: string;
		/** How often the meeting repeats. */
		frequency?: string;
		/** The unit of the custom recurrence. Only used when `frequency=custom`. */
		recurring_type?: string;
		/** The number of `recurring_type` units between sessions. Only used when `frequency=custom`. */
		interval?: number;
		/** The duration of each session in minutes. */
		duration_minutes?: number;
		/** The UUIDs of members collaborating on the meeting. Up to 3 collaborators are allowed. */
		collaborator_ids?: Array<string>;
		/** Whether the meeting is synced to the participants calendars. */
		calendar_sync_enabled?: boolean;
		/** How the meeting link is set on calendar events: `disabled` adds no link, `auto` generates one and `custom` uses `custom_meeting_link`. */
		meeting_link_mode?: string;
		/** The meeting link to use when `meeting_link_mode=custom`. */
		custom_meeting_link?: string;
		/** Whether the meeting agenda is synced to the calendar event description. */
		calendar_agenda_sync_enabled?: boolean;
		/** Whether a schedule change also moves the in-progress session. Default: `true`. */
		applied_to_current_session?: boolean;
	};
	'organisations.get': {
		/** The ID of the organisations to retrieve */
		id: string;
	};
	'organisations.list': {
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'payCategory.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'payDetail.create': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the employee */
		employee_id: string;
		/** Effective date in `YYYY-MM-DD` format. Must be unique for this employee — the request will return an error if a salary version with the same effective date already exists. */
		effective_date: string;
		/** UUID of the award to assign. Must be provided together with `classification_id`. Use [Get Awards and Classifications](/award-classification/get-awards-and-classifications) to retrieve valid values. */
		award_id?: string;
		/** UUID of the classification to assign. Must be provided together with `award_id`. The classification must belong to the specified award. */
		classification_id?: string;
		/** Salary amount. */
		salary?: number;
		/** Salary type. */
		salary_type?: 'Annum' | 'Month' | 'Fortnight' | 'Week' | 'Day' | 'Hour';
		/** When `true`, the provided `salary` overrides the rate defined in the award template. Only applicable when `award_id` and `classification_id` are set. */
		override_template_rate?: boolean;
		/** Anniversary date in `YYYY-MM-DD` format. Required for anniversary-based classifications. */
		anniversary_date?: string;
		/** UUID of the pay category to assign. Required for organisations using Employment Hero payroll when no `classification_id` is provided. Ignored when `award_id` and `classification_id` are provided, as the pay category is resolved automatically from the classification. */
		pay_category_id?: string;
		/** Reason for the salary change. */
		change_reason?: string;
	};
	'payDetail.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the employee to retrieve */
		employee_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'payDetail.updateMany': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the employee */
		employee_id: string;
		/** Employee's actual weekly hours. Required in standard mode (when `work_hour_schedules` is absent). Must be ≥ 0. */
		hours_per_week?: number;
		/** Average hours per working day. Required in standard mode. Used to derive `days_per_week = hours_per_week / typical_work_day`. Must be between 0 and 24 (inclusive). */
		typical_work_day?: number;
		/** Days worked per week. Optional — only accepted when `salary_type` is `"Day"`. When `salary_type` is not `"Day"`, this value is ignored and derived automatically as `hours_per_week / typical_work_day`. Must be between 0 and 7 (inclusive). */
		days_per_week?: number;
		/** The "full time" hours denominator for FTE calculation. Defaults to the organisation's employment settings value if omitted. When `salary_type` is `"Day"`, must be greater than 0 and at most 7 (0 < `full_time_equivalent_units` ≤ 7). */
		full_time_equivalent_units?: number;
		/** Per-day work hour entries. When present, activates per-day schedule mode — `hours_per_week` and `typical_work_day` are ignored. At least one entry is required. */
		work_hour_schedules?: Array<{
			/** Day of the week (lowercase). */
			day:
				| 'sunday'
				| 'monday'
				| 'tuesday'
				| 'wednesday'
				| 'thursday'
				| 'friday'
				| 'saturday';
			/** Hours worked on this day. */
			hours: number;
			/** Week number for rotating rosters (`"1"`–`"8"`). Omit for single-week schedules (defaults to week 1). Weeks `"3"`–`"8"` are only available for organisations with extended rotating roster support enabled — submitting these values without the feature enabled returns `422`. */
			week?: string;
		}>;
	};
	'performanceReview.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The review title. */
		name: string;
		/** IDs of the review templates to use. */
		review_template_ids: Array<string>;
		/** The review description. */
		description?: string;
		/** File handles returned by the file upload endpoint to attach to the review. */
		file_ids?: Array<string>;
		/** Publish draft responses when the review locks out. */
		publish_draft_responses_on_lock_out?: boolean;
		/** Use an overall score. */
		use_overall_score?: boolean;
		/** Use weighted questions. Requires `use_overall_score` to be `true`. */
		use_weighted_questions?: boolean;
		/** What employees can see of review responses. `visibility_all_responses_on_specific_date` is only available for fixed date reviews and requires `employee_responses_release_date`. */
		employee_response_visibility?: string;
		/** Required when `employee_response_visibility` is `visibility_all_responses_on_specific_date`. */
		employee_responses_release_date?: string;
		/** Manager roles allowed to view the review. */
		allowed_manager_roles?: Array<string>;
		/** The employee review start date. Required for fixed date reviews.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). When employees can start their review.</Callout> */
		employee_start_date?: string;
		/** The employee review end date. Required for fixed date reviews.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). When the employee review window closes.</Callout> */
		employee_end_date?: string;
		/** The employee lock out date. Must be after the end date. Required for fixed date reviews.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). After this date employees can no longer edit.</Callout> */
		employee_lock_out_date?: string;
		/** The reviewer review start date. Required for fixed date reviews.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). When reviewers can start their reviews.</Callout> */
		reviewer_start_date?: string;
		/** The reviewer review end date. Required for fixed date reviews.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). When the reviewer review window closes.</Callout> */
		reviewer_end_date?: string;
		/** The reviewer lock out date. Must be after the end date. Required for fixed date reviews.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). After this date reviewers can no longer edit.</Callout> */
		reviewer_lock_out_date?: string;
		/** Days before launch to send a reminder. Minimum 1.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). Sets how far ahead of the start date the reminder is sent.</Callout> */
		pre_launch_reminder_days?: number;
		/** The date reminders are sent.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). Sets one fixed calendar date for reminders.</Callout> */
		send_reminders_at?: string;
		/** Reviewer types. Defaults to `primary_manager` when omitted.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). Chooses which managers review each employee.</Callout> */
		reviewer_types?: Array<'primary_manager' | 'secondary_manager'>;
		/** Months in the employee review period.<Callout type="info" title="Note">Only used when `fixed_date` is `false` (continuous reviews). Together with `employee_period_days`, sets the length of each employee review. Omitted values default to 0, and months and days cannot both be 0.</Callout> */
		employee_period_months?: number;
		/** Days in the employee review period.<Callout type="info" title="Note">Only used when `fixed_date` is `false` (continuous reviews). Together with `employee_period_months`, sets the length of each employee review. Omitted values default to 0, and months and days cannot both be 0.</Callout> */
		employee_period_days?: number;
		/** Months in the reviewer review period.<Callout type="info" title="Note">Only used when `fixed_date` is `false` (continuous reviews). Together with `reviewer_period_days`, sets the length of each reviewer review. Omitted values default to 0, and months and days cannot both be 0.</Callout> */
		reviewer_period_months?: number;
		/** Days in the reviewer review period.<Callout type="info" title="Note">Only used when `fixed_date` is `false` (continuous reviews). Together with `reviewer_period_months`, sets the length of each reviewer review. Omitted values default to 0, and months and days cannot both be 0.</Callout> */
		reviewer_period_days?: number;
		/** Days after the period ends before employees are locked out.<Callout type="info" title="Note">Only used when `fixed_date` is `false` (continuous reviews). Relative equivalent of `employee_lock_out_date`: employees are locked out this many days after their period ends. Only applied when continuous… */
		employee_lock_out_days?: number;
		/** Days after the period ends before managers are locked out.<Callout type="info" title="Note">Only used when `fixed_date` is `false` (continuous reviews). Relative equivalent of `reviewer_lock_out_date`: managers are locked out this many days after their period ends. Only applied when continuous… */
		manager_lock_out_days?: number;
		/** Days before the period ends to send reminders.<Callout type="info" title="Note">Only used when `fixed_date` is `false` (continuous reviews). Reminders go out this many days before each period ends. Only applied when continuous review grace periods are enabled for the organisation.</Callout> */
		send_reminder_days?: number;
		/** IDs of the employees to include. */
		member_ids?: Array<string>;
		/** IDs of the teams whose members are included. */
		group_ids?: Array<string>;
		/** IDs of the locations whose members are included. */
		location_ids?: Array<string>;
		/** IDs of the divisions whose members are included. */
		organisation_division_ids?: Array<string>;
		/** Exclude pending employees. Defaults to `false`. */
		exclude_pending_employees?: boolean;
		/** `true` (default) creates a fixed date review using the date fields. `false` creates a continuous review using the period fields. */
		fixed_date?: boolean;
	};
	'performanceReview.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the review period. */
		performance_review_id: string;
	};
	'performanceReview.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the review period. */
		performance_review_id: string;
	};
	'performanceReview.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Filter by archived status. Omit to return both archived and active review periods. */
		archived?: boolean;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'performanceReview.listByParticipants': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the review period. */
		performance_review_id: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'performanceReview.listByResults': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the review period. */
		performance_review_id: string;
		/** The ID of the employee being reviewed. Use the `employee_id` returned by the participants endpoint. */
		employee_id: string;
	};
	'performanceReview.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the review period. */
		performance_review_id: string;
		/** The review title. */
		name?: string;
		/** IDs of the review templates to use. */
		review_template_ids?: Array<string>;
		description?: EmploymentheroJsonValue;
		file_ids?: EmploymentheroJsonValue;
		publish_draft_responses_on_lock_out?: EmploymentheroJsonValue;
		use_overall_score?: EmploymentheroJsonValue;
		use_weighted_questions?: EmploymentheroJsonValue;
		employee_response_visibility?: EmploymentheroJsonValue;
		employee_responses_release_date?: EmploymentheroJsonValue;
		allowed_manager_roles?: EmploymentheroJsonValue;
		/** The employee review start date.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). When employees can start their review.</Callout> */
		employee_start_date?: string;
		/** The employee review end date.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). When the employee review window closes.</Callout> */
		employee_end_date?: string;
		/** The employee lock out date. Must be after the end date.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). After this date employees can no longer edit.</Callout> */
		employee_lock_out_date?: string;
		/** The reviewer review start date.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). When reviewers can start their reviews.</Callout> */
		reviewer_start_date?: string;
		/** The reviewer review end date.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). When the reviewer review window closes.</Callout> */
		reviewer_end_date?: string;
		/** The reviewer lock out date. Must be after the end date.<Callout type="info" title="Note">Only used when `fixed_date` is `true` (fixed date reviews). After this date reviewers can no longer edit.</Callout> */
		reviewer_lock_out_date?: string;
		pre_launch_reminder_days?: EmploymentheroJsonValue;
		send_reminders_at?: EmploymentheroJsonValue;
		reviewer_types?: EmploymentheroJsonValue;
		employee_period_months?: EmploymentheroJsonValue;
		employee_period_days?: EmploymentheroJsonValue;
		reviewer_period_months?: EmploymentheroJsonValue;
		reviewer_period_days?: EmploymentheroJsonValue;
		employee_lock_out_days?: EmploymentheroJsonValue;
		manager_lock_out_days?: EmploymentheroJsonValue;
		send_reminder_days?: EmploymentheroJsonValue;
		/** `true` archives the review period, `false` unarchives it. */
		archived?: boolean;
	};
	'policy.archive': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the policy to archive. */
		policy_id: string;
	};
	'policy.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the policy to permanently delete. */
		policy_id: string;
	};
	'policy.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the policy to retrieve. */
		policy_id: string;
	};
	'policy.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'policy.listByAcknowledgements': {
		/** The ID of the organisation. */
		organisation_id: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
		/** Filter by acknowledgement status. Omit to return all three statuses. */
		status?: 'acknowledged' | 'outstanding' | 'overdue';
		/** Limit results to specific policy UUIDs. Maximum 30. */
		policy_ids?: Array<string>;
		/** Limit results to specific member UUIDs. Maximum 30. */
		member_ids?: Array<string>;
		/** Filter by group UUIDs. Maximum 30. */
		group_ids?: Array<string>;
		/** Filter by work location UUIDs. Maximum 30. */
		location_ids?: Array<string>;
	};
	'policy.remind': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** One or more policy–member pairs to send reminders for. Maximum 100. */
		items: Array<{
			/** UUID of the policy. */
			policy_id: string;
			/** UUID of the member to remind. */
			member_id: string;
		}>;
	};
	'policy.remindAll': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Limit reminders to specific policy UUIDs. Omit to include all active policies. Maximum 100. */
		policy_ids?: Array<string>;
		/** Filter members by acknowledgement state. Omit to remind both outstanding and overdue members. */
		status?: 'outstanding' | 'overdue';
	};
	'policy.share': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the policy to share. */
		policy_id: string;
		/** Share with all employees. Defaults to false. */
		all_employees?: boolean;
		/** Share with all contractors. Defaults to false. */
		all_contractors?: boolean;
		/** Share with all volunteers. Defaults to false. */
		all_volunteers?: boolean;
		/** UUIDs of specific members to share the policy with. */
		member_ids?: Array<string>;
		/** UUIDs of groups to share the policy with. */
		group_ids?: Array<string>;
		/** UUIDs of work locations to share the policy with. */
		location_ids?: Array<string>;
		/** UUIDs of employing entities to share the policy with. */
		employing_entity_ids?: Array<string>;
	};
	'policy.unarchive': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the policy to restore. */
		policy_id: string;
	};
	'positions.create': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The name of the HR position */
		name: string;
		/** Unique identifier for an existing work site */
		work_site_id: string;
		/** Unique identifier for an existing cost centre */
		cost_centre_id: string;
		/** Array of unique identifiers for members assigned to this HR position. */
		member_ids?: Array<string>;
		/** Array of unique identifiers for teams assigned to this HR position.<Callout type="info" title="Note">This field corresponds to 'Groups' in the Employment Hero UI.</Callout> */
		team_ids?: Array<string>;
		/** The team assign mode for the HR position */
		team_assign_mode?: 'disabled' | 'auto_assign';
		/** The color associated with the HR position. */
		color?:
			| 'smalt'
			| 'green'
			| 'grey'
			| 'blue'
			| 'violet'
			| 'purple'
			| 'pink'
			| 'yellow';
	};
	'positions.disable': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the HR position to disable. */
		position_id: string;
	};
	'positions.enable': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the HR position to enable. */
		position_id: string;
	};
	'positions.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the HR position to retrieve. */
		id: string;
	};
	'positions.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Include archived positions in the response. Defaults to false (active positions only). */
		show_archived?: boolean;
		/** Filter results to positions belonging to the specified work site IDs. */
		work_site_ids?: Array<string>;
		/** Filter results to positions belonging to the specified cost centre IDs. */
		cost_centre_ids?: Array<string>;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'positions.update': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the position */
		position_id: string;
		/** The name of the HR position */
		name?: string;
		/** Unique identifier for an existing cost centre */
		cost_centre_id?: string;
		/** Array of unique identifiers for members assigned to this HR position. */
		member_ids?: Array<string>;
		/** Array of unique identifiers for teams assigned to this HR position.<Callout type="info" title="Note">This field corresponds to 'Groups' in the Employment Hero UI.</Callout> */
		team_ids?: Array<string>;
		/** The team assign mode for the HR position */
		team_assign_mode?: 'disabled' | 'auto_assign';
		/** The color associated with the HR position. */
		color?:
			| 'smalt'
			| 'green'
			| 'grey'
			| 'blue'
			| 'violet'
			| 'purple'
			| 'pink'
			| 'yellow';
	};
	'primaryContacts.list': {
		/** The ID of the business */
		organisation_id: string;
	};
	'primaryContacts.updateMany': {
		/** The ID of the business */
		organisation_id: string;
		/** Payroll admin email addresses. Each value must be an email */
		payroll_admin_emails?: Array<string>;
		/** HR manager email addresses. Each value must be an email */
		hr_champion_emails?: Array<string>;
		/** UUIDs of the active employees who are safety contacts */
		worksafe_assignees?: Array<string>;
		/** UUIDs of the active employees who are superannuation admins */
		superannuation_admins?: Array<string>;
	};
	'publicHolidayCalendar.create': {
		/** The ID of the organisation (UUID). */
		organisation_id: string;
		/** Calendar type. Defaults to `standard`. A `standard` calendar is created from a template; a `custom` calendar has holidays supplied by you. */
		type?: 'standard' | 'custom';
		/** Name of the calendar. Must be unique among the calendars of the organisation for the same year. */
		name: string;
		/** IDs of the work locations (UUIDs) the calendar applies to. Cannot be empty. */
		work_location_ids: Array<string>;
		/** IDs of the work sites (UUIDs) the calendar applies to. */
		work_site_ids?: Array<string>;
		/** Whether part-time employees are excluded from the public holidays in this calendar. */
		exclude_part_time_employee?: boolean;
		/** Required for `standard` calendars. Must be one of the IDs returned by the Get Public Holiday Calendar Templates endpoint for the organisation's country. */
		template_id?: string;
		/** IDs of template public holidays (UUIDs) to disable in a `standard` calendar. */
		disabled_public_holiday_ids?: Array<string>;
		/** The year the calendar covers. Used for `custom` calendars. */
		year?: number;
		/** Public holidays for a `custom` calendar. */
		public_holidays?: Array<{
			/** Name of the public holiday. */
			name: string;
			/** Date of the public holiday. Strict ISO-8601 `YYYY-MM-DD` and must be a real calendar date. */
			date: string;
		}>;
	};
	'publicHolidayCalendar.delete': {
		/** The ID of the organisation (UUID). */
		organisation_id: string;
		/** The ID of the public holiday calendar to delete (UUID). */
		calendar_id: string;
	};
	'publicHolidayCalendar.get': {
		/** The ID of the organisation (UUID). */
		organisation_id: string;
		/** The ID of the public holiday calendar (UUID). */
		calendar_id: string;
	};
	'publicHolidayCalendar.list': {
		/** The ID of the organisation (UUID). */
		organisation_id: string;
		/** Only return calendars for this year. */
		year?: number;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'publicHolidayCalendar.listByTemplates': {
		/** The ID of the organisation (UUID). */
		organisation_id: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'publicHolidayCalendar.update': {
		/** The ID of the organisation (UUID). */
		organisation_id: string;
		/** The ID of the public holiday calendar to update (UUID). */
		calendar_id: string;
		/** New name of the calendar. Must be unique among the calendars of the organisation for the same year. */
		name?: string;
		/** IDs of the work locations (UUIDs) the calendar applies to. Cannot be empty. */
		work_location_ids?: Array<string>;
		/** IDs of the work sites (UUIDs) the calendar applies to. */
		work_site_ids?: Array<string>;
		/** Whether part-time employees are excluded from the public holidays in this calendar. */
		exclude_part_time_employee?: boolean;
		/** IDs of public holidays (UUIDs) to enable. A holiday cannot be in both `enabled_public_holiday_ids` and `disabled_public_holiday_ids`. */
		enabled_public_holiday_ids?: Array<string>;
		/** IDs of public holidays (UUIDs) to disable. A holiday cannot be in both `enabled_public_holiday_ids` and `disabled_public_holiday_ids`. */
		disabled_public_holiday_ids?: Array<string>;
		/** Holidays to add, change or remove. Only allowed on a `custom` calendar. */
		public_holidays?: Array<{
			/** ID of an existing public holiday (UUID). Omit to add a new holiday. */
			id?: string;
			/** Name of the public holiday. */
			name?: string;
			/** Date of the public holiday. Strict ISO-8601 `YYYY-MM-DD` and must be a real calendar date. */
			date?: string;
			/** Set to `true` to remove the holiday. A holiday that has been used in a leave request cannot be removed. */
			destroy?: boolean;
		}>;
		/** Set to `true` to confirm a save that affects existing leave. The calendar is saved and the affected leave is sent to approvers for review. When the save affects existing leave and this is not `true`, nothing is saved and a `422` error with code `leave_review_confirmation_required` is returned. */
		notify_approvers?: boolean;
		/** Set to `true` to only check how much existing leave the change affects. Nothing is saved. The response is `{ "data": { "requires_leave_review": <boolean>, "affected_count": <integer> } }` instead of the calendar. */
		check_leave_impact?: boolean;
	};
	'publicHolidayCalendar.updateByPublicHolidayCalendars': {
		organisation_id: string;
		calendar_id: string;
		name?: EmploymentheroJsonValue;
		work_location_ids?: EmploymentheroJsonValue;
		work_site_ids?: EmploymentheroJsonValue;
		exclude_part_time_employee?: EmploymentheroJsonValue;
		enabled_public_holiday_ids?: EmploymentheroJsonValue;
		disabled_public_holiday_ids?: EmploymentheroJsonValue;
		public_holidays?: EmploymentheroJsonValue;
	};
	'rosterTemplate.apply': {
		/** ID of the organisation */
		organisation_id: string;
		/** ID of the roster template to apply */
		id: string;
		/** The date the template shifts are applied from, in `YYYY-MM-DD` format */
		start_date: string;
	};
	'rosterTemplate.create': {
		/** ID of the organisation */
		organisation_id: string;
		/** Name of the roster template. Must be unique within the organisation */
		name: string;
		/** Description of the roster template */
		description?: string;
		/** Start of the date range to take the shift snapshot from, in local time at the work location (not converted to UTC) */
		start_date_time: string;
		/** End of the date range to take the shift snapshot from, in local time at the work location (not converted to UTC). Must not be before `start_date_time`, and the date range must not exceed one month and one day */
		end_date_time: string;
	};
	'rosterTemplate.delete': {
		/** ID of the organisation */
		organisation_id: string;
		/** ID of the roster template to delete */
		id: string;
	};
	'rosterTemplate.get': {
		/** ID of the organisation */
		organisation_id: string;
		/** ID of the apply job, returned by the Apply Roster Template API */
		job_id: string;
	};
	'rosterTemplate.list': {
		/** ID of the organisation */
		organisation_id: string;
		/** If set, only templates whose period length matches the view mode are returned */
		view_mode?: 'daily' | 'weekly' | 'fortnightly' | 'four_weeks';
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'rosteredShifts.bulkCreate': {
		/** ID of the organisation */
		organisation_id: string;
		/** Start date time of the {{rosteredShift.rostered | lower}} shifts */
		start_date_time: string;
		/** End date time of the {{rosteredShift.rostered | lower}} shifts */
		end_date_time: string;
		/** Number of shifts to create, if this number is greater than the number of member_ids, the remaining shifts are created as open shifts */
		number_of_shifts: number;
		/** ID of the work site to create {{rosteredShift.rostered | lower}} shifts for (position based rostering only) */
		work_site_id?: string;
		/** ID of the position to create {{rosteredShift.rostered | lower}} shifts for (position based rostering only) */
		position_id?: string;
		/** ID of the location to create {{rosteredShift.rostered | lower}} shifts for (cost centre based rostering only) */
		location_id?: string;
		/** IDs of the members to create {{rosteredShift.rostered | lower}} shifts for */
		member_ids?: Array<string>;
		/** IDs of the biddable members for the open shifts (only applicable if member_ids is not provided) */
		biddable_member_ids?: Array<string>;
		/** Breaks to create for the {{rosteredShift.rostered | lower}} shifts */
		breaks?: Array<{
			/** Start time of the break */
			start_time?: string;
			/** End time of the break */
			end_time?: string;
		}>;
		/** Notes for the {{rosteredShift.rostered | lower}} shifts */
		notes?: string;
		/** Whether to publish the {{rosteredShift.rostered | lower}} shifts immediately after creation */
		published?: boolean;
	};
	'rosteredShifts.bulkDestroy': {
		/** ID of the organisation */
		organisation_id: string;
		/** IDs of the {{rosteredShift.rostered | lower}} shifts to delete (1 to 30 IDs) */
		ids: Array<string>;
	};
	'rosteredShifts.bulkPublish': {
		/** ID of the organisation */
		organisation_id: string;
		/** IDs of the {{rosteredShift.rostered | lower}} shifts to publish (1 to 30 IDs) */
		ids: Array<string>;
	};
	'rosteredShifts.bulkUnpublish': {
		/** ID of the organisation */
		organisation_id: string;
		/** IDs of the {{rosteredShift.rostered | lower}} shifts to unpublish (1 to 30 IDs) */
		ids: Array<string>;
	};
	'rosteredShifts.get': {
		/** ID of the organisation */
		organisation_id: string;
		/** ID of the {{rosteredShift.rostered | lower}} shift record */
		id: string;
	};
	'rosteredShifts.getByJobStatus': {
		/** ID of the organisation */
		organisation_id: string;
		/** ID of the {{rosteredShift.rostered | lower}} shift bulk job */
		job_id: string;
	};
	'rosteredShifts.getCost': {
		/** ID of the organisation */
		organisation_id: string;
		/** Start datetime of the range. */
		start_date: string;
		/** End datetime of the range. Must not be more than 30 days from the start date. */
		end_date: string;
		/** Work site IDs to filter by, applicable only for Payroll-integrated organisations */
		work_site_ids?: Array<string>;
		/** Position IDs to filter by, applicable only for Payroll-integrated organisations */
		position_ids?: Array<string>;
		/** Location IDs to filter by, applicable only for standalone HR organisations */
		location_ids?: Array<string>;
		/** Member IDs to filter by */
		member_ids?: Array<string>;
		/** Statuses to filter by */
		statuses?: Array<string>;
	};
	'rosteredShifts.list': {
		/** ID of the organisation */
		organisation_id: string;
		/** Start date of the range in ISO-8601 format (inclusive) */
		from_date: string;
		/** End date of the range in ISO-8601 format (inclusive) */
		to_date: string;
		/** Statuses of the {{rosteredShift.rostered | lower}} shifts to filter by */
		statuses?: Array<string>;
		/** Location IDs of the {{rosteredShift.rostered | lower}} shifts to filter by */
		location_ids?: Array<string>;
		/** Member IDs of the {{rosteredShift.rostered | lower}} shifts to filter by */
		member_ids?: Array<string>;
		/** Whether to return only unassigned shifts */
		unassigned_shifts_only?: boolean;
		/** Whether to exclude shifts that overlap with `from_date`. <br/> If this flag is set to `true`: Retrieve the shift which start time in `[from_date, to_date)` <br/> Otherwise: Retrieve the shift which start time in `[from_date - 1, to_date)` and end time in `(from_date, to_date + 1]` */
		exclude_shifts_overlapping_from_date?: boolean;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'rosteredShifts.listByRoles': {
		/** ID of the organisation */
		organisation_id: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'rosteredShifts.update': {
		/** ID of the organisation */
		organisation_id: string;
		/** ID of the {{rosteredShift.rostered | lower}} shift record */
		id: string;
		/** Start date time of the {{rosteredShift.rostered | lower}} shift, in local time at the work location (not converted to UTC) */
		start_date_time?: string;
		/** End date time of the {{rosteredShift.rostered | lower}} shift, in local time at the work location (not converted to UTC). The shift must be shorter than 24 hours */
		end_date_time?: string;
		/** ID of the work site of the {{rosteredShift.rostered | lower}} shift (advanced rostering organisations only) */
		work_site_id?: string;
		/** ID of the position of the {{rosteredShift.rostered | lower}} shift (advanced rostering organisations only) */
		position_id?: string;
		/** ID of the member to assign to the {{rosteredShift.rostered | lower}} shift. Must be an active member. Cannot be set to `null` — unassigning a shift is not supported by this endpoint */
		member_id?: string;
		/** ID of the role assigned to the {{rosteredShift.rostered | lower}} shift */
		role_id?: string;
		/** IDs of the certifications (licences) required for the {{rosteredShift.rostered | lower}} shift. Replaces the existing certifications */
		certification_ids?: Array<string>;
		/** Breaks of the {{rosteredShift.rostered | lower}} shift. Replaces all existing breaks; omit to keep the existing breaks unchanged. Breaks must not overlap and must be within the shift time */
		breaks?: Array<{
			/** Start time of the break, in local time at the work location (not converted to UTC) */
			start_time?: string;
			/** End time of the break, in local time at the work location (not converted to UTC) */
			end_time?: string;
			/** Whether the break is paid. Only applicable for organisations with paid breaks enabled */
			paid?: boolean | null;
		}>;
		/** Notes for the {{rosteredShift.rostered | lower}} shift */
		notes?: string;
	};
	'salesData.create': {
		/** ID of the organisation */
		organisation_id: string;
		/** Batch of sales data records to submit. Between 1 and 20,000 records per request */
		sales_data: Array<{
			/** ID of the work site the sales data record belongs to */
			work_site_id?: string;
			/** Start time of the sales data record */
			start_time?: string;
			/** Type of the sales data record */
			type?: 'actual' | 'forecast';
			/** Sales amount for the record */
			sales_amount?: number;
			/** Transaction ID for the record. Required when type is `actual` (the default) — the batch is rejected if missing. Not required for `forecast` records, and ignored if supplied */
			transaction_id?: string;
			/** Name of the sales category the record belongs to. Defaults to `Gross Sales` when not supplied */
			category_name?: string;
		}>;
	};
	'salesData.list': {
		/** ID of the organisation */
		organisation_id: string;
		/** ID of the work site to list sales data for */
		work_site_id: string;
		/** Start date of the range in ISO-8601 format (inclusive) */
		start_date: string;
		/** End date of the range in ISO-8601 format (inclusive). Must not be more than 3 months after `start_date` */
		end_date: string;
		/** Filter by record type. Returns both actual and forecast records when omitted */
		type?: 'actual' | 'forecast';
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'surveyTemplate.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The name of the survey template. */
		name: string;
		/** The questions of the survey template. At least one question is required. */
		questions: Array<{
			/** The question text. */
			text: string;
			/** The type of the question. */
			type: 'text' | 'single_choice';
			/** The choices for a `single_choice` question. Required for `single_choice`, with at least one choice and no blank choices. Choices within a question must be different, compared exactly as sent (case and spaces count). Not used for `text` questions. */
			choices?: Array<string>;
		}>;
	};
	'surveyTemplate.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the survey template to delete. System templates cannot be deleted. */
		template_id: string;
	};
	'surveyTemplate.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the survey template. */
		template_id: string;
	};
	'surveyTemplate.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'surveyTemplate.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the survey template to update. System templates cannot be updated. */
		template_id: string;
		/** The name of the survey template. */
		name?: string;
		/** The questions of the survey template. At least one question is required. */
		questions?: Array<{
			/** The question text. */
			text: string;
			/** The type of the question. */
			type: 'text' | 'single_choice';
			/** The choices for a `single_choice` question. Required for `single_choice`, with at least one choice and no blank choices. Choices within a question must be different, compared exactly as sent (case and spaces count). Not used for `text` questions. */
			choices?: Array<string>;
		}>;
	};
	'talentAssessment.create': {
		/** The ID of the organisation the employee belongs to. */
		organisation_id: string;
		/** The ID of the employee to create the talent assessment for. */
		employee_id: string;
		/** The performance rating, from 1 to 3. A rating of 3 is the highest. */
		performance_rating: number;
		/** The potential rating, from 1 to 3. A rating of 3 is the highest. */
		potential_rating: number;
		/** A comment from the reviewer. Can be up to 1000 characters. */
		manager_comment?: string | null;
		/** Whether the employee can see the manager comment. */
		comment_visible_to_employee?: boolean;
		/** Whether the employee can see the ratings. */
		scores_visible_to_employee?: boolean;
	};
	'talentAssessment.list': {
		/** The ID of the organisation to retrieve talent assessments for. */
		organisation_id: string;
		/** Only consider assessments made on or after this UTC date (`YYYY-MM-DD` format). */
		start_date?: string;
		/** Only consider assessments made on or before this UTC date (`YYYY-MM-DD` format). The whole day is included. */
		end_date?: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'talentAssessment.listByTalentAssessment': {
		/** The ID of the organisation the employee belongs to. */
		organisation_id: string;
		/** The ID of the employee to retrieve the talent assessment for. */
		employee_id: string;
	};
	'talentAssessment.listByTalentAssessments': {
		/** The ID of the organisation the employee belongs to. */
		organisation_id: string;
		/** The ID of the employee to retrieve the talent assessment history for. */
		employee_id: string;
		/** Only return assessments made on or after this UTC date (`YYYY-MM-DD` format). */
		start_date?: string;
		/** Only return assessments made on or before this UTC date (`YYYY-MM-DD` format). The whole day is included. */
		end_date?: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'talentAssessment.update': {
		/** The ID of the organisation the employee belongs to. */
		organisation_id: string;
		/** The ID of the employee the talent assessment belongs to. */
		employee_id: string;
		/** The ID of the talent assessment to update. */
		assessment_id: string;
		/** The performance rating, from 1 to 3. A rating of 3 is the highest. */
		performance_rating?: number;
		/** The potential rating, from 1 to 3. A rating of 3 is the highest. */
		potential_rating?: number;
		/** A comment from the reviewer. Can be up to 1000 characters. Send `null` to remove the comment. */
		manager_comment?: string | null;
		/** Whether the employee can see the manager comment. */
		comment_visible_to_employee?: boolean;
		/** Whether the employee can see the ratings. */
		scores_visible_to_employee?: boolean;
	};
	'teams.list': {
		/** The ID of organisation which the all teams belong to */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'teams.listByEmployees': {
		/** The ID of the organisation to get employees */
		organisation_id: string;
		/** The ID of the team to get employees */
		team_id: string;
		page_index?: EmploymentheroJsonValue;
		item_per_page?: EmploymentheroJsonValue;
	};
	'timesheets.approve': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the timesheet entry to approve. */
		id: string;
	};
	'timesheets.bulkApprove': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Array of timesheet entry UUIDs to approve. Must contain between 1 and 10 entries. */
		ids: Array<string>;
	};
	'timesheets.bulkDecline': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Array of timesheet entry UUIDs to decline. Must contain between 1 and 10 entries. */
		ids: Array<string>;
		/** Optional reason applied uniformly to every successfully declined entry. */
		reason?: string;
	};
	'timesheets.create': {
		/** The ID of the organisation */
		organisation_id: string;
		/** Array of timesheet entries to create (maximum 10 per request) */
		timesheets?: Array<{
			/** The ID of the employee for this timesheet entry */
			employee_id: string;
			/** The date of the timesheet entry in `YYYY-MM-DD` format */
			date: string;
			/** The start time in ISO 8601 format */
			start_time?: string;
			/** The end time in ISO 8601 format */
			end_time?: string;
			/** Optional comment for the timesheet entry */
			comment?: string;
			/** Optional array of break periods consisting of `start_time`, `end_time`, and optionally `paid` */
			breaks?: Array<{
				start_time?: string;
				end_time?: string;
				/** Whether this break is paid. Defaults to false. */
				paid?: boolean;
			}>;
			/** The number of productive working hours for this timesheet entry. Overwritten if a `start_time` and `end_time` is provided, as units will be calculated automatically */
			units?: number;
			/** Required if your organisation uses worksites and positions. The ID of the position associated with this timesheet entry */
			position_id?: string;
			/** When true, the entry is created pending manager approval regardless of the caller's access level. Absent or false preserves existing auto-approve behaviour. */
			require_approval?: boolean;
		}>;
	};
	'timesheets.decline': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the timesheet entry to decline. */
		id: string;
		/** Optional reason for declining the entry. Stored on the entry and visible to the employee. */
		reason?: string;
	};
	'timesheets.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the timesheet entry to delete. */
		id: string;
	};
	'timesheets.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** The ID of the employee to retrieve, we also support the wildcard collection id "-" for searching for all timesheet across all employees */
		employee_id: string;
		/** The start date of time range for date field (`dd/mm/yyyy`) */
		start_date?: string;
		/** The end date of time range for date field (`dd/mm/yyyy`) */
		end_date?: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'timesheets.listByTimesheetEntries': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The start date of the range, inclusive, in `YYYY-MM-DD` format. Must be on or before `to_date`. */
		from_date?: string;
		/** The end date of the range, inclusive, in `YYYY-MM-DD` format. Must be on or after `from_date`. */
		to_date?: string;
		/** Page number. Starts at 1. */
		page_index?: number;
		/** Number of timesheet entries per page. Defaults to 20, maximum 200. */
		item_per_page?: number;
	};
	'timesheets.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the timesheet entry to update. */
		id: string;
		/** UUID of the employee to reassign the entry to. */
		employee_id?: string;
		/** Date of the timesheet entry in YYYY-MM-DD format. */
		date?: string;
		/** Start time of the shift in ISO 8601 format. */
		start_time?: string;
		/** End time of the shift in ISO 8601 format. */
		end_time?: string;
		/** Number of hours worked. Must be greater than 0 and no more than 24. Used for hours-based entries only. */
		units?: number;
		/** Optional comment for the timesheet entry. */
		comment?: string;
		/** UUID of the HR position associated with the entry. */
		position_id?: string;
		/** UUID of the work type associated with the entry. */
		work_type_id?: string;
		/** Array of break periods. Fully replaces the existing break list on the entry. */
		breaks?: Array<{
			/** Break start time in ISO 8601 format. */
			start_time: string;
			/** Break end time in ISO 8601 format. */
			end_time: string;
		}>;
	};
	'unavailability.get': {
		/** ID of the organisation */
		organisation_id: string;
		/** ID of the unavailability record */
		id: string;
	};
	'unavailability.list': {
		/** ID of the organisation */
		organisation_id: string;
		/** Unavailabilities must end on or after this date to be returned. Maximum search range is 1 month. */
		from_date?: string;
		/** Unavailabilities must end on or before this date to be returned. Maximum search range is 1 month. */
		to_date?: string;
		/** ID of the cost centre. If specified, only unavailabilities of members in this cost centre are returned. */
		location_id?: number;
		/** If set, only return unavailabilities of this member */
		member_id?: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'userInfo.list': Record<string, never>;
	'workLocations.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'workSites.create': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The name of the work site */
		name: string;
		address: {
			/** The first line of the address */
			line_1: string;
			/** The second line of the address */
			line_2?: string;
			/** The third line of the address */
			line_3?: string;
			/** The country of the address */
			country: string;
			/** The postcode of the address */
			postcode?: string;
			/** The city of the address */
			city?: string;
			/** The state of the address */
			state?: string;
			/** The suburb of the address */
			suburb?: string;
			geolocation: {
				/** The latitude of the address */
				latitude: number;
				/** The longitude of the address */
				longitude: number;
			};
		};
	};
	'workSites.disable': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the work site to disable. */
		work_site_id: string;
	};
	'workSites.enable': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the work site to enable. */
		work_site_id: string;
	};
	'workSites.list': {
		/** The ID of the organisation */
		organisation_id: string;
		/** Search by name */
		query?: string;
		/** Show archived (disabled) work sites */
		show_archived?: boolean;
		/** Filter by `work_site_id` */
		work_site_ids?: Array<string>;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'workSites.update': {
		/** The ID of the organisation */
		organisation_id: string;
		/** The ID of the work site */
		work_site_id: string;
		/** The name of the work site */
		name: string;
		address?: {
			/** The first line of the address */
			line_1?: string;
			/** The second line of the address */
			line_2?: string;
			/** The third line of the address */
			line_3?: string;
			/** The country of the address */
			country?: string;
			/** The postcode of the address */
			postcode?: string;
			/** The city of the address */
			city?: string;
			/** The state of the address */
			state?: string;
			/** The suburb of the address */
			suburb?: string;
			geolocation?: {
				/** The latitude of the address */
				latitude: number;
				/** The longitude of the address */
				longitude: number;
			};
		};
	};
	'workType.list': {
		/** The ID of the organisation to retrieve */
		organisation_id: string;
		/** Optional payroll info ID for filtering work types. If provided, returns work types associated with the specified payroll connection. */
		payroll_info_id?: string;
		/** Current page index */
		page_index?: number;
		/** Number of items per page */
		item_per_page?: number;
	};
	'workplaceIncident.close': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the workplace incident to close. */
		incident_id: string;
	};
	'workplaceIncident.create': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Whether the affected person is an internal employee, contractor, or external person. */
		affected_person_type:
			| 'internal_employee'
			| 'internal_contractor'
			| 'external_person';
		/** UUID of the affected member. Required when affected_person_type is internal_employee or internal_contractor. */
		member_id?: string;
		/** Name of the affected person. Required when affected_person_type is external_person. */
		name?: string;
		/** Date of birth of the affected person (YYYY-MM-DD). */
		date_of_birth?: string;
		/** Phone number of the affected person. */
		phone_number?: string;
		/** Job position of the affected person. */
		position?: string;
		/** Home address of the affected person. */
		worker_address?: string;
		/** Name of the affected person's manager. */
		manager?: string;
		/** Category of the incident. AU organisations support all values except "Harassment" and "Sexual harassment". UK organisations support all values except "Psychosocial hazard". */
		incident_type?:
			| 'Death'
			| 'Electrocution'
			| 'Fire'
			| 'Harassment'
			| 'Hazard'
			| 'Illness'
			| 'Injury'
			| 'Near Miss'
			| 'Non-conformance'
			| 'Property/equipment damage'
			| 'Psychosocial hazard'
			| 'Sexual harassment';
		/** Street address where the incident occurred. */
		incident_address?: string;
		/** Date and time the incident occurred. */
		date_and_time?: string;
		/** State or territory where the incident occurred. */
		state?: string;
		/** Location where the incident occurred. */
		location?: string;
		/** Detailed description of the incident. */
		description?: string;
		/** Body parts affected by the injury. */
		injured_body_parts?: string;
		/** Additional description of the injury. */
		injury_description?: string;
		/** Whether the affected person received medical treatment. */
		has_treatment?: boolean;
		/** Location where treatment was received. */
		treatment_location?: string;
		/** Name of the medical treatment provider. */
		treatment_provider?: string;
		/** Whether to submit the incident anonymously. */
		is_anonymous?: boolean;
		/** UUIDs of files to attach. Returned as short-lived presigned URLs in file_urls. */
		file_ids?: Array<{
			/** File UUID. */
			value?: string;
		}>;
		/** Witnesses to the incident. */
		witnesses?: Array<{
			/** Full name of the witness. */
			name?: string;
			/** Contact details for the witness. */
			contact_details?: string;
		}>;
		/** Answers to organisation-defined custom fields. */
		custom_field_answers?: Array<{
			/** ID of the custom field. */
			custom_field_id: string;
			/** Answer value (string or array of strings). */
			value: string;
		}>;
	};
	'workplaceIncident.delete': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the workplace incident to permanently delete. */
		incident_id: string;
	};
	'workplaceIncident.get': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the workplace incident. */
		incident_id: string;
	};
	'workplaceIncident.list': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** Filter incidents by affected person name, incident type, or submitter name. */
		query?: string;
		/** Include closed incidents in the results. Defaults to false. */
		show_closed_reports?: boolean;
		/** Include incidents for members who have left the organisation. Defaults to false. */
		show_terminated_members?: boolean;
		/** Page number (1-based). Defaults to 1. */
		page_index?: number;
		/** Number of results per page. Defaults to 20, maximum 100. */
		item_per_page?: number;
	};
	'workplaceIncident.update': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the workplace incident to update. */
		incident_id: string;
		/** Whether the affected person is an internal employee, contractor, or external person. */
		affected_person_type?:
			| 'internal_employee'
			| 'internal_contractor'
			| 'external_person';
		/** UUID of the affected member. Required when affected_person_type is internal_employee or internal_contractor. */
		member_id?: string;
		/** Name of the affected person. */
		name?: string;
		/** Date of birth of the affected person (YYYY-MM-DD). */
		date_of_birth?: string;
		/** Phone number of the affected person. */
		phone_number?: string;
		/** Job position of the affected person. */
		position?: string;
		/** Home address of the affected person. */
		worker_address?: string;
		/** Name of the affected person's manager. */
		manager?: string;
		/** Category of the incident. AU organisations support all values except "Harassment" and "Sexual harassment". UK organisations support all values except "Psychosocial hazard". */
		incident_type?:
			| 'Death'
			| 'Electrocution'
			| 'Fire'
			| 'Harassment'
			| 'Hazard'
			| 'Illness'
			| 'Injury'
			| 'Near Miss'
			| 'Non-conformance'
			| 'Property/equipment damage'
			| 'Psychosocial hazard'
			| 'Sexual harassment';
		/** Street address where the incident occurred. */
		incident_address?: string;
		/** Date and time the incident occurred. */
		date_and_time?: string;
		/** State or territory where the incident occurred. */
		state?: string;
		/** Location where the incident occurred. */
		location?: string;
		/** Detailed description of the incident. */
		description?: string;
		/** Body parts affected by the injury. */
		injured_body_parts?: string;
		/** Additional description of the injury. */
		injury_description?: string;
		/** Whether the affected person received medical treatment. */
		has_treatment?: boolean;
		/** Location where treatment was received. */
		treatment_location?: string;
		/** Name of the medical treatment provider. */
		treatment_provider?: string;
		/** External file URLs to attach. Merged with URLs resolved from file_ids. */
		file_urls?: Array<{
			/** Presigned or external URL. */
			value?: string;
		}>;
		/** UUIDs of files to attach. Resolved URLs are merged with file_urls. */
		file_ids?: Array<{
			/** File UUID. */
			value?: string;
		}>;
		/** Full replacement of all witnesses. Any previously saved witnesses not in this array are permanently removed. */
		witnesses?: Array<{
			/** Full name of the witness. */
			name?: string;
			/** Contact details for the witness. */
			contact_details?: string;
		}>;
		/** Answers to organisation-defined custom fields. */
		custom_field_answers?: Array<{
			/** ID of the custom field. */
			custom_field_id: string;
			/** Answer value (string or array of strings). */
			value: string;
		}>;
	};
	'workplaceIncident.updateReview': {
		/** The ID of the organisation. */
		organisation_id: string;
		/** The ID of the workplace incident to review. */
		incident_id: string;
		/** Whether the incident is notifiable to the Worksafe Authority. When true, short_term_recurrence_prevention is required. */
		notifiable_incident?: boolean;
		/** Short-term actions taken to prevent recurrence. Required when notifiable_incident is true. */
		short_term_recurrence_prevention?: string;
		/** Long-term actions planned to prevent recurrence. */
		long_term_recurrence_prevention?: string;
		/** Title of the Worksafe Authority reviewer. */
		wsa_title?: string;
		/** First name of the Worksafe Authority reviewer. */
		wsa_first_name?: string;
		/** Last name of the Worksafe Authority reviewer. */
		wsa_last_name?: string;
		/** Position of the Worksafe Authority reviewer. */
		wsa_position?: string;
		/** Contact number of the Worksafe Authority reviewer. */
		wsa_contact_number?: string;
		/** Email address of the Worksafe Authority reviewer. */
		wsa_email?: string;
	};
};

export type EmploymentheroOperationOutputs = {
	'asset.assign':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'asset.bulkAssign':
		| {
				data?: {
					/** The assigned assets with status updated to `in_use`. Returned in the same order as the request assignments. */
					items?: Array<Record<string, EmploymentheroJsonValue>> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'asset.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'asset.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'asset.dispose':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'asset.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'asset.getAssignmentHistory':
		| {
				data?: {
					items?: Array<{
						/** Display name of the member who held the asset during this assignment. */
						member_name?: string | null;
						/** Date the asset was assigned to the member, in ISO 8601 format (YYYY-MM-DD). */
						assigned_date?: string | null;
						/** Date the asset was returned, in ISO 8601 format (YYYY-MM-DD). Null if this is the current active assignment. */
						returned_date?: string | null;
						/** True if this record represents the current active assignment. */
						is_current?: boolean | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'asset.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier of the asset. */
						id?: string | null;
						/** Display name of the asset. */
						name?: string | null;
						/** Unique code used to identify the asset within the organisation. */
						asset_code?: string | null;
						/** Current lifecycle status of the asset. */
						status?: string | null;
						/** Details of the current assignment, or `null` if the asset is not currently assigned. */
						current_assignment?: {
							/** Unique identifier of the member the asset is assigned to. */
							member_id?: string | null;
							/** Display name of the assigned member. */
							member_name?: string | null;
							/** Date the asset was assigned, in ISO 8601 format (YYYY-MM-DD). */
							assigned_date?: string | null;
						} | null;
						/** List of URLs for files attached to the asset. */
						file_urls?: Array<string> | null;
						/** Date the asset was purchased, in ISO 8601 format (YYYY-MM-DD). */
						purchase_date?: string | null;
						/** Purchase price of the asset. */
						purchase_amount?: number | null;
						/** ISO 4217 currency code for the purchase amount (e.g. `AUD`, `USD`). */
						currency?: string | null;
						/** Free-text notes or additional details about the asset. */
						additional_details?: string | null;
						/** Date the asset was last returned by an assignee, in ISO 8601 format (YYYY-MM-DD). */
						last_returned_date?: string | null;
						/** Date the asset was disposed of, in ISO 8601 format (YYYY-MM-DD). */
						disposal_date?: string | null;
						/** Reason recorded for the asset disposal. */
						disposal_reason?: string | null;
						/** Additional notes recorded at the time of disposal. */
						disposal_additional_details?: string | null;
						/** Asset categories the asset belongs to. */
						categories?: Array<{
							/** Unique identifier of the category. */
							id?: string | null;
							/** Display name of the category. */
							name?: string | null;
						}> | null;
						/** Custom field values defined for the asset. */
						custom_fields?: Array<{
							/** Unique identifier of the custom field definition. */
							id?: string | null;
							/** Display name of the custom field. */
							name?: string | null;
							/** Data type of the custom field. */
							field_type?: string | null;
							/** Value stored for this custom field on the asset. */
							value?: string | null;
						}> | null;
						/** Timestamp when the asset was created, in ISO 8601 format. */
						created_at?: string | null;
						/** Timestamp when the asset was last updated, in ISO 8601 format. */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'asset.reassign':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'asset.return':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'asset.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'assetCategory.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'assetCategory.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'assetCategory.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier of the asset category. */
						id?: string | null;
						/** Display name of the asset category. */
						name?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'assetCategory.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'assetCustomField.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'assetCustomField.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'assetCustomField.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier of the asset custom field. */
						id?: string | null;
						/** Display name of the custom field. Unique within the organisation (case-insensitive). */
						name?: string | null;
						/** The data type of the custom field. Immutable after creation. */
						field_type?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'assetCustomField.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'awardClassification.list':
		| {
				data?: {
					/** List of awards and their associated classifications available for the organisation. */
					awards?: Array<{
						/** Unique identifier for the award. */
						award_id?: string | null;
						/** Name of the award (industrial instrument). */
						award_name?: string | null;
						/** List of classifications available under this award. */
						classifications?: Array<{
							/** Unique identifier for the classification. */
							classification_id?: string | null;
							/** Name of the classification. */
							classification_name?: string | null;
						}> | null;
					}> | null;
					/** Current page index */
					page_index?: number | null;
					/** Number of awards per page */
					item_per_page?: number | null;
					/** Total number of pages */
					total_pages?: number | null;
					/** Total number of awards */
					total_items?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'benefit.list':
		| {
				data?: {
					/** List of benefit definitions configured for the organisation. */
					items?: Array<{
						/** Unique identifier for the benefit definition. */
						id?: string | null;
						/** The name of the benefit (e.g. "Phone allowance", "Health insurance"). */
						name?: string | null;
						/** A description of the benefit. */
						description?: string | null;
						/** The ISO country code the benefit applies to (e.g. `"AU"`, `"GB"`). */
						country?: string | null;
						/** The ISO currency code derived from the benefit's country (e.g. `"AUD"`, `"GBP"`). */
						currency?: string | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'benefitsAndPerksOrder.get':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					name?: EmploymentheroJsonValue | null;
					status?: EmploymentheroJsonValue | null;
					created_at?: EmploymentheroJsonValue | null;
					updated_at?: EmploymentheroJsonValue | null;
					/** The unit price of the item before any discount, rounded to 2 decimals. `null` when the order has no items. */
					original_price?: number | null;
					/** The quantity of the item purchased. `null` when the order has no items. */
					quantity?: number | null;
					/** The discount (including promotions) applied to the item, rounded to 2 decimals. `null` when the order has no items. */
					amount_saved?: number | null;
					/** The transaction fee charged for the order, rounded to 2 decimals. */
					transaction_fee?: number | null;
					/** The total amount billed for the order, rounded to 2 decimals. */
					total?: number | null;
					/** The payment method of the order, taken from its successful transaction (or its first transaction if none succeeded). `null` when the order has no transactions. */
					payment_method?: string | null;
					/** The total discount across every item of the order, rounded to 2 decimals. */
					total_saving?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'benefitsAndPerksOrder.list':
		| {
				data?: {
					/** List of the employee's orders, newest first. */
					items?: Array<{
						/** Unique identifier for the order. */
						id?: string | null;
						/** The name of the purchased product (e.g. "Coles Gift Card"). `null` when the order has no items. */
						name?: string | null;
						/** The status of the order. An order that failed processing is reported as `processing`. `null` when the order has no items. */
						status?: string | null;
						/** When the order was created, in RFC 3339 format. */
						created_at?: string | null;
						/** When the order was last updated, in RFC 3339 format. */
						updated_at?: string | null;
					}> | null;
					/** Current page number. */
					page_index?: number | null;
					/** Number of items per page. */
					item_per_page?: number | null;
					/** Total number of orders across all pages. */
					total_items?: number | null;
					/** Total number of pages. */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'certification.create':
		| {
				data?: {
					/** A unique key used to poll for the status of the certification creation job. */
					polling_key?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'certification.delete':
		| {
				data?: {
					/** Polling key for tracking the async deletion status */
					polling_key?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'certification.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'certification.list':
		| {
				data?: {
					items?: Array<{
						/** The certification id */
						id?: string | null;
						/** The name of certification */
						name?: string | null;
						/** The type of certification */
						type?: string | null;
						/** Whether the certification is mandatory */
						mandatory?: boolean | null;
						/** The description of the certification */
						description?: string | null;
						/** Whether supporting documentation is required */
						supporting_documentation?: boolean | null;
						/** Whether a certification number is allowed */
						certification_number_allowed?: boolean | null;
						/** Additional info files attached to the certification. Empty array if none */
						additional_info_files?: Array<string> | null;
						/** Whether the certification uses an expiry date */
						use_expiry_date?: boolean | null;
						/** Number of days within which the certification is due */
						due_within_days?: number | null;
						/** Whether approval is required for the certification */
						approval_required?: boolean | null;
						/** Whether access to the certification is restricted */
						access_restricted?: boolean | null;
						/** Whether driving offenses confirmation is required */
						confirm_driving_offenses?: boolean | null;
						/** The county. Only included for UK organisations */
						county?: string | null;
						/** The state. Only included for AU organisations */
						state?: string | null;
						/** The territory. Only included for organisations outside AU and UK */
						territory?: string | null;
						/** Frequency attributes for the certification. Empty object if not set. */
						frequency_attributes?: {
							/** The frequency of the certification (e.g. "once", "renewing") */
							frequency?: string | null;
							/** The repeat unit for renewing certifications (e.g. "days", "weeks", "months"). Null if frequency is not "renewing" */
							repeat?: string | null;
							/** The timer value for renewing certifications (e.g. 12). Null if frequency is not "renewing" */
							timer?: number | null;
						} | null;
						/** Assignee configuration for the certification */
						assignees?: {
							assigned_to_all_employees?: boolean | null;
							assigned_to_all_contractors?: boolean | null;
							employee_ids?: Array<string> | null;
							work_location_ids?: Array<string> | null;
							group_ids?: Array<string> | null;
						} | null;
						/** Approver configuration for the certification */
						approvers?: {
							approvable_by_direct_managers?: boolean | null;
							approvable_by_indirect_managers?: boolean | null;
							employee_ids?: Array<string> | null;
							work_location_ids?: Array<string> | null;
							group_ids?: Array<string> | null;
						} | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'certification.listByPollingStatus':
		| {
				data?: {
					/** The polling key for tracking the async operation */
					polling_key?: string | null;
					/** The result data from the operation (null if still processing) */
					status?: string | null;
					/** Whether the operation is still processing */
					processing?: boolean | null;
					/** Error message if the operation failed (null if successful or still processing) */
					error?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'certification.update':
		| {
				data?: {
					/** Redis key for polling the async operation status */
					polling_key?: string | null;
					/** The certification id */
					certification_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'certification.updateMany':
		| {
				data?: {
					/** Indicates if the certification was successfully archived or unarchived */
					success?: boolean | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'clockEvent.clockIn':
		| {
				data?: {
					/** The time the employee clocked in, in ISO 8601 format. */
					clock_in_time?: string | null;
					/** The status of the clocking activity (e.g. clocked_in). */
					status?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'clockEvent.clockOut':
		| {
				data?: {
					/** Total working time for the shift in seconds. */
					total_working_time?: number | null;
					/** Total break time recorded during the shift in seconds. */
					total_break_time?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'complianceDocumentTag.archive':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'complianceDocumentTag.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'complianceDocumentTag.list':
		| {
				data?: {
					items?: Array<{
						/** The unique identifier of the compliance document tag. */
						id?: string | null;
						/** The display name of the compliance document tag. */
						name?: string | null;
						/** The timestamp when the tag was archived. Null when the tag is active. */
						archived_at?: string | null;
						/** The timestamp when the tag was created. */
						created_at?: string | null;
						/** The timestamp when the tag was last updated. */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'complianceDocumentTag.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contractorJobHistory.create':
		| {
				data?: {
					/** Unique identifier for the job history entry. */
					id?: string | null;
					/** The title of the job position. */
					job_title?: string | null;
					/** Description of the service or role performed. */
					service_description?: string | null;
					/** The date when the job position started. */
					start_date?: string | null;
					/** The date when the job position ended. */
					end_date?: string | null;
					/** The payment frequency for the position. */
					payment_term?: string | null;
					/** Additional description or notes about the job position. */
					description?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contractorJobHistory.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'contractorJobHistory.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the job history entry. */
						id?: string | null;
						/** The title of the job position. */
						job_title?: string | null;
						/** Description of the service or role performed. */
						service_description?: string | null;
						/** The date when the job position started. */
						start_date?: string | null;
						/** The date when the job position ended. */
						end_date?: string | null;
						/** The payment frequency for the position. */
						payment_term?: string | null;
						/** The name of the bank account. */
						account_name?: string | null;
						/** The BSB (Bank State Branch) code for the bank account. */
						bsb?: string | null;
						/** The bank account number. */
						account_number?: string | null;
						/** The name of the bank. */
						bank_name?: string | null;
						/** The bank code identifier. */
						bank_code?: string | null;
						/** Additional description or notes about the job position. */
						description?: string | null;
						/** The roll number for the bank account. */
						roll_number?: string | null;
						/** The country code where the bank is located (e.g., "AU" for Australia). */
						bank_country?: string | null;
						/** The specific branch of the bank. */
						bank_branch?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contractorJobHistory.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contractorUnavailability.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contractorUnavailability.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'contractorUnavailability.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contractorUnavailability.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier of the unavailability. Occurrences of a recurring unavailability share the same ID. */
						id?: string | null;
						/** ID of the contractor the unavailability belongs to. */
						member_id?: string | null;
						/** The full name of the contractor the unavailability belongs to. Null when the contractor cannot be found. This field is rolled out gradually and may not yet appear for every organisation. */
						member_name?: string | null;
						/** The first day of the unavailability in `YYYY-MM-DD` format. */
						start_date?: string | null;
						/** The last day of the unavailability in `YYYY-MM-DD` format (inclusive). */
						end_date?: string | null;
						/** `true` if the contractor is unavailable for the whole day. `false` for a partial-day unavailability, which runs from `start_time` to `end_time` on each day of the range. */
						all_day?: boolean | null;
						/** The time of day (`HH:MM`) when a partial-day unavailability begins. `null` when `all_day` is `true`. */
						start_time?: string | null;
						/** The time of day (`HH:MM`) when a partial-day unavailability ends. `null` when `all_day` is `true`. */
						end_time?: string | null;
						/** `true` if the record is, or is one occurrence of, a recurring unavailability. The recurrence pattern itself is not returned. */
						recurring?: boolean | null;
						/** Optional description of the unavailability. */
						description?: string | null;
						/** The status of the record. Always `unavailable`. */
						status?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contractorUnavailability.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'costCentres.create':
		| {
				data?: {
					/** The created cost centres, returned in the same order as the request. */
					items?: Array<Record<string, EmploymentheroJsonValue>> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'costCentres.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'costCentres.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the cost centre. */
						id?: string | null;
						/** Name of the cost centre. */
						name?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'costCentres.update':
		| {
				data?: {
					/** Unique identifier for the cost centre. */
					id?: string | null;
					/** Name of the cost centre. */
					name?: string | null;
					/** Whether the cost centre is enabled. Inactive cost centres are not offered as options for new assignments. */
					status?: string | null;
					/** Unique identifier of the parent cost centre. Null for root-level cost centres. */
					parent_id?: string | null;
					/** Name of the parent cost centre. Null for root-level cost centres. */
					parent_name?: string | null;
					/** Depth of the cost centre in the hierarchy. Root-level cost centres have a level of 0. */
					level?: number | null;
					/** The date and time the cost centre was created. */
					created_at?: string | null;
					/** The date and time the cost centre was last updated. */
					updated_at?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'costCentres.updateMany':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customField.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customField.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'customField.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customField.list':
		| {
				data?: {
					items?: Array<{
						/** The custom field ID */
						id?: string | null;
						/** The name of the custom field */
						name?: string | null;
						/** The hint of the custom field */
						hint?: string | null;
						/** The description of the custom field */
						description?: string | null;
						/** The type of the custom field */
						type?: string | null;
						/** Returns `true` if the custom field captured during onboarding */
						in_onboarding?: boolean | null;
						/** Returns `true` if the custom field is captured from the employer during onboarding */
						employer_onboarding?: boolean | null;
						/** Returns `true` if the custom field applies to employees */
						applies_to_employees?: boolean | null;
						/** Returns `true` if the custom field applies to contractors */
						applies_to_contractors?: boolean | null;
						/** Returns `true` if the custom field applies to volunteers */
						applies_to_volunteers?: boolean | null;
						/** Returns `true` if the custom field is mandatory */
						required?: boolean | null;
						/** Lists the permissions for the custom field */
						custom_field_permissions?: Array<{
							id?: string | null;
							permission?: string | null;
							role?: string | null;
						}> | null;
						/** Lists the options for the custom field when type is either `single_select` or `multi_select` */
						custom_field_options?: Array<{
							id?: string | null;
							value?: string | null;
						}> | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customField.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customSurvey.archive':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customSurvey.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customSurvey.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'customSurvey.get':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					name?: EmploymentheroJsonValue | null;
					status?: EmploymentheroJsonValue | null;
					is_anonymous?: EmploymentheroJsonValue | null;
					start_at?: EmploymentheroJsonValue | null;
					end_at?: EmploymentheroJsonValue | null;
					total_responses?: EmploymentheroJsonValue | null;
					author?: EmploymentheroJsonValue | null;
					created_at?: EmploymentheroJsonValue | null;
					updated_at?: EmploymentheroJsonValue | null;
					/** The questions of the survey, in display order. */
					questions?: Array<{
						/** The question text. */
						text?: string | null;
						/** The question type. */
						type?: string | null;
						/** The choices of a `single_choice` question, in order. `null` for `text` questions. */
						choices?: Array<string> | null;
					}> | null;
					/** Who the survey is sent to. */
					participants?: {
						/** Whether the survey is sent to all employees. */
						all_employees?: boolean | null;
						/** IDs of selected members. */
						member_ids?: Array<string> | null;
						/** IDs of selected teams. */
						team_ids?: Array<string> | null;
						/** IDs of selected work locations. */
						work_location_ids?: Array<string> | null;
					} | null;
					/** The number of participants the survey is sent to. */
					total_participants?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customSurvey.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier of the survey. */
						id?: string | null;
						/** The name of the survey. */
						name?: string | null;
						/** The status of the survey. */
						status?: string | null;
						/** Whether responses are anonymous. */
						is_anonymous?: boolean | null;
						/** When the survey starts, in RFC 3339 UTC. */
						start_at?: string | null;
						/** When the survey ends, in RFC 3339 UTC. */
						end_at?: string | null;
						/** The number of responses received. */
						total_responses?: number | null;
						/** The member who created the survey. */
						author?: {
							/** The ID of the author. */
							id?: string | null;
							/** The full name of the author. */
							full_name?: string | null;
						} | null;
						/** When the survey was created, in RFC 3339 UTC. */
						created_at?: string | null;
						/** When the survey was last updated, in RFC 3339 UTC. */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customSurvey.listByResponses':
		| {
				data?: {
					items?: Array<{
						/** Who responded. Not returned for anonymous surveys. */
						respondent?: {
							/** The ID of the member. */
							id?: string | null;
							/** The full name of the member. */
							full_name?: string | null;
						} | null;
						/** One entry per question, in display order. */
						answers?: Array<{
							/** The ID of the question. */
							question_id?: string | null;
							/** The question text. */
							question_text?: string | null;
							/** The answer. `null` if the question was not answered. */
							answer?: string | null;
						}> | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customSurvey.listByResults':
		| {
				data?: {
					/** The number of responses received. */
					total_responses?: number | null;
					/** The number of participants. */
					total_participants?: number | null;
					/** Whether the survey is anonymous. */
					is_anonymous?: boolean | null;
					/** Aggregated results for each question. */
					questions?: Array<{
						/** The ID of the question. */
						id?: string | null;
						/** The question text. */
						text?: string | null;
						/** The position of the question. */
						order?: number | null;
						/** The question type. */
						type?: string | null;
						/** Totals per choice. `null` for `text` questions. */
						options?: Array<{
							/** The choice text. */
							value?: string | null;
							/** Number of answers. */
							count?: number | null;
							/** Share of answers, as a percentage. */
							percentage?: number | null;
						}> | null;
						/** Free-text answers. Never include who wrote them. `null` for `single_choice` questions. */
						responses?: Array<{
							/** The answer text. */
							value?: string | null;
						}> | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customSurvey.publish':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customSurvey.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'departments.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'departments.disable':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'departments.enable':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'departments.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'departments.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the object. */
						id?: string | null;
						/** The name of the department. */
						name?: string | null;
						/** Whether the department is active or disabled. */
						status?: string | null;
						/** The number of employees assigned to this department. */
						assignment_count?: number | null;
						/** Notification settings for this department. */
						notification_settings?: {
							/** The check-in time for notifications (e.g., "09:00 AM", "9:00 AM"). */
							check_in_time?: string | null;
							/** The check-out time for notifications (e.g., "05:00 PM", "5:00 PM"). */
							check_out_time?: string | null;
							/** Array of days of the week for notifications. */
							days_of_week?: Array<string> | null;
						} | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'departments.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'disciplinarySummary.getSummary':
		| {
				data?: {
					/** The total number of disciplinaries in the specified date range. */
					total?: number | null;
					/** Breakdown of disciplinaries by a single `group_by` dimension. Present when `group_by` is supplied as a single string value. */
					breakdown?: Array<{
						/** The name of the group. */
						name?: string | null;
						/** The number of disciplinaries in this group. */
						count?: number | null;
					}> | null;
					/** Breakdown of disciplinaries grouped by manager. Present when `group_by` includes "manager". */
					breakdown_by_manager?: Array<{
						/** The manager's display name. */
						name?: string | null;
						/** The number of disciplinaries under this manager. */
						count?: number | null;
					}> | null;
					/** Breakdown of disciplinaries grouped by work location. Present when `group_by` includes "work_location". */
					breakdown_by_work_location?: Array<{
						/** The name of the work location. */
						name?: string | null;
						/** The number of disciplinaries at this work location. */
						count?: number | null;
					}> | null;
					/** Breakdown of disciplinaries grouped by employing entity. Present when `group_by` includes "entity". */
					breakdown_by_entity?: Array<{
						/** The name of the employing entity. */
						name?: string | null;
						/** The number of disciplinaries for this entity. */
						count?: number | null;
					}> | null;
					/** Breakdown of disciplinaries grouped by team. Present when `group_by` includes "team". */
					breakdown_by_team?: Array<{
						/** The name of the team. */
						name?: string | null;
						/** The number of disciplinaries for this team. */
						count?: number | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'document.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the document. */
						id?: string | null;
						/** The filename of the document. */
						name?: string | null;
						/** The display title of the document. */
						title?: string | null;
						/** The URL to access the document file. */
						url?: string | null;
						/** The ID of the employee this document belongs to. */
						member_id?: string | null;
						/** The full name of the employee this document belongs to. Null when the employee cannot be found. This field is rolled out gradually and may not yet appear for every organisation. */
						member_name?: string | null;
						/** The date and time when the document was uploaded. */
						created_at?: string | null;
						/** The date and time when the document was last modified. */
						updated_at?: string | null;
						/** Array of access permission levels. */
						access_permissions?: Array<string> | null;
						/** Array of tags associated with the document. */
						tag_list?: Array<string> | null;
						/** Whether the document is restricted to admin access only. */
						is_admin_only?: boolean | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'emergencyContact.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'emergencyContact.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'emergencyContact.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the emergency contact. */
						id?: string | null;
						/** The name of the emergency contact. */
						contact_name?: string | null;
						/** The phone number of the contact during the daytime. */
						daytime_contact_number?: string | null;
						/** The phone number of the contact after working hours. */
						after_hours_no?: string | null;
						/** The mobile number of the contact after working hours. */
						after_mobile_no?: string | null;
						/** The relationship between the contact and the employee. */
						relationship?: string | null;
						/** The type of the emergency contact. */
						contact_type?: string | null;
						/** The address of the emergency contact. */
						address?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'emergencyContact.listByEmergencyContacts':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the object. */
						id?: number | null;
						/** The name of contactor */
						contact_name?: string | null;
						/** The phone number of contactor in daytime */
						daytime_contact_number?: string | null;
						/** The phone number of contactor after working hours */
						after_hours_no?: string | null;
						/** the mobile number of contactor after working hours */
						after_mobile_no?: string | null;
						/** The relationship between contactor and the employee */
						relationship?: string | null;
						/** The type of contactor */
						contact_type?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'emergencyContact.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeBenefit.create':
		| {
				data?: {
					/** Unique identifier for the employee benefit assignment. */
					id?: string | null;
					/** The ID of the benefit definition that was assigned. */
					benefit_id?: string | null;
					/** The date the benefit assignment takes effect. */
					effective_from?: string | null;
					/** The date the benefit assignment ends. */
					effective_until?: string | null;
					/** The monetary amount for this benefit assignment. */
					amount?: number | null;
					/** An optional note about this benefit assignment. */
					comment?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeBenefit.delete':
		| {
				data?: {
					/** Returned when the organisation has a benefit approval workflow configured. */
					message?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeBenefit.list':
		| {
				data?: {
					/** List of benefit assignments for the employee. */
					items?: Array<{
						/** Unique identifier for the employee benefit assignment. */
						id?: string | null;
						/** The ID of the benefit definition that was assigned. */
						benefit_id?: string | null;
						/** The name of the benefit. */
						benefit_name?: string | null;
						/** The frequency at which the benefit is provided (e.g. monthly, annually). */
						frequency?: string | null;
						/** The date the benefit assignment takes effect. */
						effective_from?: string | null;
						/** The date the benefit assignment ends. */
						effective_until?: string | null;
						/** The monetary amount for this benefit assignment. */
						amount?: number | null;
						/** An optional note about this benefit assignment. */
						comment?: string | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeBenefit.listByEmployeeBenefits':
		| {
				data?: {
					/** List of benefit assignments across all employees in the organisation. */
					items?: Array<{
						/** The ID of the employee this benefit is assigned to. */
						employee_id?: string | null;
						id?: EmploymentheroJsonValue | null;
						benefit_id?: EmploymentheroJsonValue | null;
						benefit_name?: EmploymentheroJsonValue | null;
						frequency?: EmploymentheroJsonValue | null;
						effective_from?: EmploymentheroJsonValue | null;
						effective_until?: EmploymentheroJsonValue | null;
						amount?: EmploymentheroJsonValue | null;
						comment?: EmploymentheroJsonValue | null;
					}> | null;
					/** Current page number. */
					page?: number | null;
					/** Number of items per page. */
					per_page?: number | null;
					/** Total number of benefit assignments across all pages. */
					total_count?: number | null;
					/** Total number of pages. */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeBenefit.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeCertificationDetail.list':
		| {
				data?: {
					items?: Array<{
						/** The employee certification id */
						id?: string | null;
						/** The certification name of employee certification */
						name?: string | null;
						/** The certification id of employee certification */
						certification_id?: string | null;
						/** The certification type of employee certification */
						type?: string | null;
						/** The expiry date of employee certification */
						expiry_date?: string | null;
						/** The completion date of employee certification */
						completion_date?: string | null;
						/** The certification driver problem of employee certification */
						driver_problem?: boolean | null;
						/** The certification driver details of employee certification */
						driver_details?: string | null;
						/** The status of the certification. One of: `Outstanding`, `In review`, `Expired`. For approved/declined certifications, includes the acknowledger name and RFC3339 timestamp, e.g. `Approved by Jane Smith on 2025-01-01T00:00:00+00:00` or `Declined by Jane Smith on 2025-01-01T00:00:00+00:00` */
						status?: string | null;
						/** The certification reason of employee certification */
						reason?: string | null;
						/** The certification number of the employee certification */
						certification_number?: string | null;
						/** The previous status of the employee certification */
						previous_status?: string | null;
						/** The due date of the employee certification */
						due_date?: string | null;
						/** The date the certification was assigned. Null for legacy records */
						assigned_at?: string | null;
						/** The document signature id associated with the certification */
						document_signature_id?: number | null;
						/** The person who approved or declined the certification. Null if not yet approved or declined */
						acknowledger?: {
							acknowledger?: string | null;
							acknowledged_at?: string | null;
						} | null;
						/** Documents attached to the employee certification */
						documents?: Array<{
							id?: string | null;
							created_at?: string | null;
							remote_url?: string | null;
							identifier?: string | null;
						}> | null;
						/** Indicates who assigned this certification. Only present when the `heroforce_induction_flow_certifications_release` feature flag is enabled for the organisation. */
						source_badge?: string | null;
						/** The geographical area type for this certification, based on the user's organisation country. `county` for UK organisations, `state` for AU organisations, `territory` for all others. */
						area_type?: string | null;
						/** Actions the requester is permitted to perform on this certification. Null if no requester context */
						permissions?: {
							approve?: boolean | null;
							decline?: boolean | null;
							delete_documents?: boolean | null;
						} | null;
						/** The certification associated with this employee certification */
						licence?: {
							/** The certification id */
							id?: string | null;
							/** The name of certification */
							name?: string | null;
							/** Whether driving offenses confirmation is required */
							confirm_driving_offenses?: boolean | null;
							/** Whether the certification uses an expiry date */
							use_expiry_date?: boolean | null;
							/** Whether supporting documentation is required */
							supporting_documentation?: boolean | null;
							/** Additional info files attached to the certification. Empty array if none */
							additional_info_files?: Array<string> | null;
							/** The state associated with this certification. Only applicable for AU organisations. */
							state?: string | null;
							/** The territory associated with this certification. Only applicable for non-UK/AU organisations. */
							territory?: string | null;
							/** The county associated with this certification. Only applicable for UK organisations. */
							county?: string | null;
							/** The description of the certification */
							description?: string | null;
							/** Whether a certification number can be entered for this certification type */
							certification_number_allowed?: boolean | null;
							/** Whether the certification is mandatory */
							mandatory?: boolean | null;
						} | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeCertificationDetail.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeCustomField.bulk':
		| {
				data?: {
					/** Successfully updated custom field objects. */
					items?: Array<Record<string, EmploymentheroJsonValue>> | null;
					/** Counts of updated and failed fields. */
					summary?: {
						/** Number of fields successfully updated. */
						total_updated?: number | null;
						/** Number of fields that failed to update. */
						total_failed?: number | null;
					} | null;
					/** Validation errors for fields that failed. Empty when all fields succeed. */
					errors?: Array<{
						/** UUID of the custom field that failed. */
						custom_field_id?: string | null;
						/** Description of the validation failure. */
						message?: string | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeCustomField.list':
		| {
				data?: {
					items?: Array<{
						/** The id of the custom field */
						id?: string | null;
						/** The value of the custom field filled in by your employee, it is a `string` when type is `free_text` and an `array` when type is `single_select` or `multi_select` */
						value?:
							| string
							| Array<{
									/** The id of the custom field option */
									id?: string | null;
									/** The value of the custom field option */
									value?: string | null;
							  }>
							| null;
						/** The name of the custom field */
						name?: string | null;
						/** The description of the custom field */
						description?: string | null;
						/** The type of the custom field */
						type?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeCustomField.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeeDisciplinary.list':
		| {
				data?: {
					items?: Array<{
						/** The unique identifier of the disciplinary record. */
						id?: string | null;
						/** A brief description of the disciplinary incident. */
						incident?: string | null;
						/** The date the incident occurred (YYYY-MM-DD). */
						date_of_incident?: string | null;
						/** The current status of the disciplinary record. */
						status?: string | null;
						/** The outcome of the disciplinary process. Null if no outcome has been recorded yet. */
						outcome?: string | null;
						/** The current appeal status of the disciplinary record. */
						appeal_status?: string | null;
						/** The ISO-8601 timestamp when the disciplinary record was created. */
						created_at?: string | null;
						/** List of actions taken during the disciplinary process. Empty array if none recorded. */
						taken_actions?: Array<string> | null;
					}> | null;
					/** Current page index */
					page_index?: number | null;
					/** Number of items per page */
					item_per_page?: number | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeePolicy.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier of the policy. */
						id?: string | null;
						/** Name of the policy. */
						name?: string | null;
						/** Publication status of the policy. */
						status?: string | null;
						/** Whether acknowledgement of this policy is mandatory. */
						mandatory?: boolean | null;
						/** Whether the policy is archived. */
						archived?: boolean | null;
						/** Whether the policy content is an uploaded document. */
						uploaded_policy?: boolean | null;
						/** The member's acknowledgement status for this policy. */
						member_status?: string | null;
						/** ISO 8601 timestamp when the member acknowledged the policy. */
						acknowledged_at?: string | null;
						/** Due date for acknowledgement in YYYY-MM-DD format. */
						due_date?: string | null;
						/** ISO 8601 timestamp when the policy was created. */
						created_at?: string | null;
						/** ISO 8601 timestamp when the policy was last updated. */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.delete':
		| {
				data?: {
					message?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.get':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					account_email?: EmploymentheroJsonValue | null;
					title?: EmploymentheroJsonValue | null;
					role?: EmploymentheroJsonValue | null;
					first_name?: EmploymentheroJsonValue | null;
					last_name?: EmploymentheroJsonValue | null;
					middle_name?: EmploymentheroJsonValue | null;
					address?: EmploymentheroJsonValue | null;
					avatar_url?: EmploymentheroJsonValue | null;
					known_as?: EmploymentheroJsonValue | null;
					job_title?: EmploymentheroJsonValue | null;
					gender?: EmploymentheroJsonValue | null;
					country?: EmploymentheroJsonValue | null;
					date_of_birth?: EmploymentheroJsonValue | null;
					marital_status?: EmploymentheroJsonValue | null;
					personal_email?: EmploymentheroJsonValue | null;
					personal_mobile_number?: EmploymentheroJsonValue | null;
					home_phone?: EmploymentheroJsonValue | null;
					employing_entity?: EmploymentheroJsonValue | null;
					code?: EmploymentheroJsonValue | null;
					location?: EmploymentheroJsonValue | null;
					company_email?: EmploymentheroJsonValue | null;
					company_mobile?: EmploymentheroJsonValue | null;
					company_landline?: EmploymentheroJsonValue | null;
					start_date?: EmploymentheroJsonValue | null;
					termination_date?: EmploymentheroJsonValue | null;
					teams?: EmploymentheroJsonValue | null;
					primary_cost_centre?: EmploymentheroJsonValue | null;
					secondary_cost_centres?: EmploymentheroJsonValue | null;
					primary_manager?: EmploymentheroJsonValue | null;
					secondary_manager?: EmploymentheroJsonValue | null;
					external_id?: EmploymentheroJsonValue | null;
					status?: EmploymentheroJsonValue | null;
					termination_summary?: EmploymentheroJsonValue | null;
					employment_type?: EmploymentheroJsonValue | null;
					typical_work_day?: EmploymentheroJsonValue | null;
					roster?: EmploymentheroJsonValue | null;
					trial_or_probation_type?: EmploymentheroJsonValue | null;
					trial_length?: EmploymentheroJsonValue | null;
					probation_length?: EmploymentheroJsonValue | null;
					global_teams_start_date?: EmploymentheroJsonValue | null;
					global_teams_probation_end_date?: EmploymentheroJsonValue | null;
					independent_contractor?: EmploymentheroJsonValue | null;
					trading_name?: EmploymentheroJsonValue | null;
					abn?: EmploymentheroJsonValue | null;
					business_detail?: EmploymentheroJsonValue | null;
					uk_tax_and_national_insurance?: EmploymentheroJsonValue | null;
					email?: EmploymentheroJsonValue | null;
					full_legal_name?: EmploymentheroJsonValue | null;
					legal_name?: EmploymentheroJsonValue | null;
					full_name?: EmploymentheroJsonValue | null;
					pronouns?: EmploymentheroJsonValue | null;
					display_mobile_in_staff_directory?: EmploymentheroJsonValue | null;
					aboriginal_torres_strait_islander?: EmploymentheroJsonValue | null;
					previous_surname?: EmploymentheroJsonValue | null;
					biography?: EmploymentheroJsonValue | null;
					instapay_referral_opted_out?: EmploymentheroJsonValue | null;
					work_country?: EmploymentheroJsonValue | null;
					payroll_type?: EmploymentheroJsonValue | null;
					time_zone?: EmploymentheroJsonValue | null;
					nationality?: EmploymentheroJsonValue | null;
					residential_address?: EmploymentheroJsonValue | null;
					postal_address?: EmploymentheroJsonValue | null;
					updated_at?: EmploymentheroJsonValue | null;
					/** The onboarding progress of the employee or contractor. Returned by Get employee only. `null` when there is no onboarding in progress. Follows the same access as the rest of the employee record: returned when the API key can view the member Personal Details or Employment Details, or the… */
					onboarding_progress?: {
						/** Whether the member is an employee or a contractor */
						member_type?: string | null;
						/** The onboarding step most recently completed. `null` when no step has been completed yet */
						completed_step?: string | null;
						/** The next onboarding step. `null` when onboarding is finished */
						next_step?: string | null;
						/** The onboarding progress as a percentage */
						progress_percentage?: number | null;
						/** Whether onboarding is waiting for an approval */
						pending_approval?: boolean | null;
					} | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the object. */
						id?: string | null;
						/** The account name of employee */
						account_email?: string | null;
						/** The title of employee */
						title?: string | null;
						/** The role of employee */
						role?: string | null;
						/** The first name of employee */
						first_name?: string | null;
						/** The last name of employee */
						last_name?: string | null;
						/** The middle name of employee */
						middle_name?: string | null;
						/** The address of employee */
						address?: string | null;
						/** The avatar url of employee */
						avatar_url?: string | null;
						/** The preferred name of the employee */
						known_as?: string | null;
						/** The job title of the employee */
						job_title?: string | null;
						/** The gender of the employee */
						gender?: string | null;
						/** The country of the employee */
						country?: string | null;
						/** The date of birth of employee */
						date_of_birth?: string | null;
						/** The marital status of employee */
						marital_status?: string | null;
						/** The personal email of employee */
						personal_email?: string | null;
						/** The personal mobile number of employee */
						personal_mobile_number?: string | null;
						/** The home phone of employee */
						home_phone?: string | null;
						/** The employing entity of employee */
						employing_entity?: string | null;
						/** The code of employee */
						code?: string | null;
						/** The location of employee */
						location?: string | null;
						/** The company email of employee */
						company_email?: string | null;
						/** The company mobile of employee */
						company_mobile?: string | null;
						/** The company landline of employee */
						company_landline?: string | null;
						/** The start date of employee */
						start_date?: string | null;
						/** The termination day of employee */
						termination_date?: string | null;
						/** The teams of employee<Callout type="info" title="Note">This field corresponds to 'Groups' in the Employment Hero UI.</Callout> */
						teams?: Array<{
							id?: string | null;
							name?: string | null;
						}> | null;
						/** The primary cost centre of employee */
						primary_cost_centre?: {
							id?: string | null;
							name?: string | null;
						} | null;
						/** The secondary cost centre of employee */
						secondary_cost_centres?: Array<{
							id?: string | null;
							name?: string | null;
						}> | null;
						/** The primary manager of employee */
						primary_manager?: {
							id?: string | null;
							name?: string | null;
						} | null;
						/** The secondary manager of employee */
						secondary_manager?: {
							id?: string | null;
							name?: string | null;
						} | null;
						/** The external id of employee (ID of payroll system) */
						external_id?: string | null;
						/** The status of employee */
						status?: string | null;
						/** The detailed termination summary of a terminated employee, including reason, date, and actioning user */
						termination_summary?: string | null;
						/** The employment type of employee. Valid types depend on the employee's region. Common values: `Full-time`, `Part-time`, `Casual` */
						employment_type?: string | null;
						/** Typical hours worked per day. */
						typical_work_day?: string | null;
						/** Work-hours {{employee.roster}} type. */
						roster?: string | null;
						/** The trial or probation period type of employee. Supported values are `trial_period` and `probation_period` */
						trial_or_probation_type?: string | null;
						/** The trial period length in days of employee when `trial_or_probation_type` is `trial_period` */
						trial_length?: number | null;
						/** The probation period length in months of an employee when `trial_or_probation_type` is `probation_period` */
						probation_length?: number | null;
						/** The start date of the Global Teams employee */
						global_teams_start_date?: string | null;
						/** The probation end date of the Global Teams employee */
						global_teams_probation_end_date?: string | null;
						/** Indicates if the member is an independent contractor */
						independent_contractor?: boolean | null;
						/** Contractor trading name */
						trading_name?: string | null;
						/** Australian Business Number of the contractor */
						abn?: string | null;
						/** Contractor business registration details */
						business_detail?: {
							country?: string | null;
							number?: string | null;
							business_type?: string | null;
						} | null;
						/** UK–specific tax and national-insurance information */
						uk_tax_and_national_insurance?: {
							id?: string | null;
							unique_taxpayer_reference?: string | null;
							national_insurance_number?: string | null;
						} | null;
						/** Primary email address of the employee (alias of `account_email`). */
						email?: string | null;
						/** Employee's complete registered legal name. */
						full_legal_name?: string | null;
						/** Registered (legal) name of the employee, excluding preferred or known-as names. */
						legal_name?: string | null;
						/** Convenience field that concatenates first, middle and last name. */
						full_name?: string | null;
						/** Employee-provided pronouns (e.g. `she/her`, `they/them`). */
						pronouns?: string | null;
						/** Whether the employee's mobile number is visible in the staff directory. */
						display_mobile_in_staff_directory?: boolean | null;
						/** Identifies as Aboriginal and/or Torres Strait Islander. */
						aboriginal_torres_strait_islander?: boolean | null;
						/** The previous family name of the employee. */
						previous_surname?: string | null;
						/** Short bio or "about me" text shown in company directory. */
						biography?: string | null;
						/** Indicates the employee has opted out of Instapay referral communications. */
						instapay_referral_opted_out?: boolean | null;
						/** Country in which the employee primarily works. */
						work_country?: string | null;
						/** Payroll engine / product the employee belongs to (e.g. `KeyPay`, `Xero`, `Global Teams`). */
						payroll_type?: string | null;
						/** IANA time-zone identifier for the employee (e.g. `Asia/Singapore`). */
						time_zone?: string | null;
						/** Nationality of the employee (ISO-3166 alpha-2 code). */
						nationality?: string | null;
						/** Residential address of the employee */
						residential_address?: {
							address_type?: string | null;
							line_1?: string | null;
							line_2?: string | null;
							line_3?: string | null;
							block_number?: string | null;
							level_number?: string | null;
							unit_number?: string | null;
							city?: string | null;
							postcode?: string | null;
							state?: string | null;
							suburb?: string | null;
							country?: string | null;
							is_residential?: boolean | null;
							street_name?: string | null;
							is_manually_entered?: boolean | null;
						} | null;
						/** Postal address of the employee */
						postal_address?: {
							address_type?: string | null;
							line_1?: string | null;
							line_2?: string | null;
							line_3?: string | null;
							block_number?: string | null;
							level_number?: string | null;
							unit_number?: string | null;
							city?: string | null;
							postcode?: string | null;
							state?: string | null;
							suburb?: string | null;
							country?: string | null;
							is_residential?: boolean | null;
							street_name?: string | null;
							is_manually_entered?: boolean | null;
						} | null;
						/** The date and time the employee record was last changed, in ISO 8601 UTC. Includes changes to the employee, employment details, personal details and employment history. Use it with `updated_since` on the list endpoint to fetch only changed employees. */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.listByPollingStatus':
		| {
				data?: {
					/** Status of the onboarding process */
					status?: string | null;
					/** Array of error objects if status is failed, null in the case of success */
					errors?: Array<{
						/** Error message */
						error?: string | null;
					}> | null;
					/** ID of the onboarded employee if status is success, null otherwise */
					member_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.offboard':
		| {
				data?: {
					message?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.pollingOnboardEmployee':
		| {
				data?: {
					/** Success message */
					message?: string | null;
					/** Polling key to track the onboarding process status */
					polling_key?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.quickAdd':
		| {
				data?: {
					/** Success message */
					message?: string | null;
					/** The ID of the newly created employee */
					employee_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.quickAddContractor':
		| {
				data?: {
					/** Success message */
					message?: string | null;
					/** The ID of the newly created contractor */
					contractor_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.updateMany':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.updateManyByContractorDetails':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employingEntity.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the employing entity. */
						id?: string | null;
						/** Name of the employing entity. */
						name?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employmentHistory.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employmentHistory.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'employmentHistory.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the object. */
						id?: string | null;
						/** The title of employee */
						title?: string | null;
						/** The start date of employment history */
						start_date?: string | null;
						/** The end date of employment history */
						end_date?: string | null;
						/** The employment type of employee. Valid types depend on the employee's region. Common values: `Full-time`, `Part-time`, `Casual` */
						employment_type?: string | null;
						/** The contract type of employee */
						contract_type?: string | null;
						/** The industry standard job title */
						industry_standard_job_title?: string | null;
						/** The reason for the employment history change. Null when no reason has been recorded. */
						reason_for_change?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employmentHistory.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'exitInterview.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'exitInterview.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'exitInterview.get':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					name?: EmploymentheroJsonValue | null;
					status?: EmploymentheroJsonValue | null;
					total_responses?: EmploymentheroJsonValue | null;
					start_at?: EmploymentheroJsonValue | null;
					author?: EmploymentheroJsonValue | null;
					members?: EmploymentheroJsonValue | null;
					created_at?: EmploymentheroJsonValue | null;
					updated_at?: EmploymentheroJsonValue | null;
					/** The questions of the exit interview, in order. */
					questions?: Array<{
						/** Unique identifier of the question. */
						id?: string | null;
						/** The question text. */
						text?: string | null;
						/** The question type. `text` takes a free-text answer. `single_choice` takes one answer from `options`. */
						type?: string | null;
						/** The position of the question in the exit interview. */
						order?: number | null;
						/** The choices of a `single_choice` question. Not returned for `text` questions. */
						options?: Array<{
							/** Unique identifier of the option. */
							id?: string | null;
							/** The text of the option. */
							value?: string | null;
						}> | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'exitInterview.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier of the exit interview. */
						id?: string | null;
						/** The name of the exit interview. */
						name?: string | null;
						/** The status of the exit interview. */
						status?: string | null;
						/** The number of responses received. */
						total_responses?: number | null;
						/** The date and time the exit interview starts, in ISO 8601 format. Publishing sets it to the time of publishing. */
						start_at?: string | null;
						/** The member who created the exit interview. */
						author?: {
							/** The ID of the author member. `null` for exit interviews created by a workflow. */
							id?: string | null;
							/** The full name of the author. */
							full_name?: string | null;
						} | null;
						/** The members the exit interview is sent to. */
						members?: Array<{
							/** The ID of the member. */
							member_id?: string | null;
							/** The name of the member. */
							member_name?: string | null;
						}> | null;
						/** The date and time the exit interview was created, in ISO 8601 format. */
						created_at?: string | null;
						/** The date and time the exit interview was last updated, in ISO 8601 format. */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'exitInterview.publish':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'exitInterview.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.approve':
		| {
				data?: {
					/** Indicates if the response was successfully approved */
					success?: boolean | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.archive':
		| {
				data?: {
					/** Indicates the form was archived successfully. */
					success?: boolean | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.assign':
		| {
				data?: {
					/** Indicates the assignment was created successfully. */
					success?: boolean | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.close':
		| {
				data?: {
					/** Indicates the form was closed successfully. */
					success?: boolean | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.decline':
		| {
				data?: {
					/** Indicates if the response was successfully declined */
					success?: boolean | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'form.get':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					name?: EmploymentheroJsonValue | null;
					status?: EmploymentheroJsonValue | null;
					form_type?: EmploymentheroJsonValue | null;
					category_id?: EmploymentheroJsonValue | null;
					category_name?: EmploymentheroJsonValue | null;
					description?: EmploymentheroJsonValue | null;
					created_at?: EmploymentheroJsonValue | null;
					updated_at?: EmploymentheroJsonValue | null;
					board_id?: EmploymentheroJsonValue | null;
					board_name?: EmploymentheroJsonValue | null;
					notification_policy?: EmploymentheroJsonValue | null;
					public_sharing_enabled?: EmploymentheroJsonValue | null;
					public_url?: EmploymentheroJsonValue | null;
					show_in_employee_file?: EmploymentheroJsonValue | null;
					default_priority?: EmploymentheroJsonValue | null;
					/** Who is allowed to submit the form. Always includes `self`. Only present when `form_type` is `basic_form`. */
					submission_policies?: Array<string> | null;
					/** Who can view the submitted response in the employee file. Only present when `form_type` is `basic_form`. */
					employee_file_view_policies?: Array<string> | null;
					/** The sections and questions of the form. */
					sections?: Array<{
						/** Unique identifier for the section. */
						id?: string | null;
						/** The name of the section. */
						name?: string | null;
						/** The description of the section. */
						description?: string | null;
						/** The questions within the section. */
						questions?: Array<{
							/** Unique identifier for the question. */
							id?: string | null;
							/** The question text. */
							text?: string | null;
							/** Additional description or instructions for the question. Empty string if not set. */
							description?: string | null;
							/** The type of the question. */
							type?: string | null;
							/** Whether the question is required. */
							required?: boolean | null;
							/** The consumer-assigned stable identifier for the question. Referenced by `visibility_condition.source_question_key` on other questions. `null` when no key was set. */
							key?: string | null;
							/** The condition that controls whether this question is shown. `null` when the question is always visible. */
							visibility_condition?: {
								/** The `key` of the question whose answer is evaluated. */
								source_question_key?: string | null;
								/** The comparison operator applied to the source question's answer. */
								operator?: string | null;
								/** The value the source question's answer is compared against. */
								value?: string | null;
							} | null;
							/** The selectable options for the question. Only present for `multiple_choice`, `dropdown`, `checkboxes` and `yes_no` question types. For `yes_no` questions the options are always `Yes` and `No`. */
							options?: Array<{
								/** Unique identifier for the option. */
								id?: string | null;
								/** The display text of the option. */
								text?: string | null;
							}> | null;
						}> | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.getByResponses':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					form_id?: EmploymentheroJsonValue | null;
					member_id?: EmploymentheroJsonValue | null;
					member_name?: EmploymentheroJsonValue | null;
					submitter_id?: EmploymentheroJsonValue | null;
					submitter_name?: EmploymentheroJsonValue | null;
					status?: EmploymentheroJsonValue | null;
					submitted_at?: EmploymentheroJsonValue | null;
					form_type?: EmploymentheroJsonValue | null;
					/** The answers for all questions in the form. Includes empty answers for unanswered questions. */
					answers?: Array<{
						/** The ID of the question. */
						question_id?: string | null;
						/** The text of the question. */
						text?: string | null;
						/** Additional description or instructions for the question. Empty string if not set. */
						description?: string | null;
						/** The type of the question. */
						question_type?: string | null;
						/** The submitted answer values. For `file_upload` questions, contains a pre-signed URL to the uploaded file. For `yes_no` questions, contains `"Yes"` or `"No"`, or is empty when the question was not answered (an unanswered question is never reported as `"No"`). Not present for `signature` questions. */
						answer_value?: Array<string> | null;
						/** Whether the signature question was signed. Only present for `signature` questions. */
						signed?: boolean | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the custom form. */
						id?: string | null;
						/** The name of the custom form. */
						name?: string | null;
						/** The current status of the custom form. */
						status?: string | null;
						/** The type of the form. `basic_form` is a standard custom form; `request_form` is a request form managed from the Employment Hero platform. */
						form_type?: string | null;
						/** Unique identifier of the category the form belongs to. Only present when `form_type` is `basic_form`. */
						category_id?: string | null;
						/** The name of the category the form belongs to. Only present when `form_type` is `basic_form`. */
						category_name?: string | null;
						/** A description of the custom form. */
						description?: string | null;
						/** The date and time the form was created. */
						created_at?: string | null;
						/** The date and time the form was last updated. */
						updated_at?: string | null;
						/** The ID of the request board that submitted requests are sent to. Only present when `form_type` is `request_form`. */
						board_id?: string | null;
						/** The name of the request board that submitted requests are sent to. Only present when `form_type` is `request_form`. */
						board_name?: string | null;
						/** When the handling team is notified about submitted requests. Only present when `form_type` is `request_form`. */
						notification_policy?: string | null;
						/** Whether the request form can be submitted through a public link. Only present when `form_type` is `request_form`. */
						public_sharing_enabled?: boolean | null;
						/** The path of the public submission link. `null` unless `public_sharing_enabled` is `true`. Only present when `form_type` is `request_form`. */
						public_url?: string | null;
						/** Whether submitted requests appear in the employee file of the requester. Only present when `form_type` is `request_form`. */
						show_in_employee_file?: boolean | null;
						/** The priority given to requests submitted through this form by default. Only present when `form_type` is `request_form`. */
						default_priority?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.listByAssignments':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the member. */
						member_id?: string | null;
						/** Full name of the member. */
						member_name?: string | null;
						/** The date and time the form was assigned to the member. */
						assigned_at?: string | null;
						/** The completion status of the form assignment. */
						status?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.listByFormResponses':
		| {
				data?: {
					items?: Array<{
						/** The ID of the custom form. */
						form_id?: string | null;
						/** The name of the custom form. */
						form_name?: string | null;
						/** The type of the form: `basic_form` or `request_form`. */
						form_type?: string | null;
						/** The ID of the form response. */
						response_id?: string | null;
						/** The approval status of the form response. */
						status?: string | null;
						/** The date and time the response was submitted (RFC3339). */
						submitted_at?: string | null;
						/** The date and time the response was last updated (RFC3339). */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.listByResponses':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the form response. */
						id?: string | null;
						/** The ID of the custom form this response belongs to. */
						form_id?: string | null;
						/** The ID of the member the response is about (the affected employee). */
						member_id?: string | null;
						/** The full name of the member the response is about (the affected employee). Null when the employee cannot be found. This field is rolled out gradually and may not yet appear for every organisation. */
						member_name?: string | null;
						/** The ID of the member who submitted the response. May differ from `member_id` when submitted on behalf of another member. */
						submitter_id?: string | null;
						/** The full name of the member who submitted the response. Null when the employee cannot be found. This field is rolled out gradually and may not yet appear for every organisation. */
						submitter_name?: string | null;
						/** The approval status of the response. */
						status?: string | null;
						/** The date and time the response was submitted. */
						submitted_at?: string | null;
						/** The type of the form this response belongs to: `basic_form` or `request_form`. */
						form_type?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.publish':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'form.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'formCategory.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'formCategory.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'formCategory.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the form category. */
						id?: string | null;
						/** The name of the form category. */
						name?: string | null;
						/** Whether this is a built-in system category. System categories cannot be modified or deleted. */
						is_system?: boolean | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'formCategory.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'formTemplate.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'formTemplate.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'formTemplate.get':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					name?: EmploymentheroJsonValue | null;
					description?: EmploymentheroJsonValue | null;
					category_id?: EmploymentheroJsonValue | null;
					category_name?: EmploymentheroJsonValue | null;
					is_system?: EmploymentheroJsonValue | null;
					created_at?: EmploymentheroJsonValue | null;
					updated_at?: EmploymentheroJsonValue | null;
					/** Who is allowed to submit the form. Always includes `self`. */
					submission_policies?: Array<string> | null;
					/** Who can view the submitted response in the employee file. */
					employee_file_view_policies?: Array<string> | null;
					/** The sections and questions of the form template. */
					sections?: Array<{
						/** Unique identifier for the section. */
						id?: string | null;
						/** The name of the section. */
						name?: string | null;
						/** The description of the section. */
						description?: string | null;
						/** The questions within the section. */
						questions?: Array<{
							/** The immutable unique identifier for the question object. Use this to reference the question record itself (e.g. for fetching or updating the question). Unlike `key`, this value never changes. */
							id?: string | null;
							/** A stable identifier for the question, used to define conditional logic between questions (e.g. making this question required when another question's answer meets a condition). Unlike `id`, the `key` is mutable and meaningful within the form's rule engine — for example, a question with `key`… */
							key?: string | null;
							/** The question text. */
							text?: string | null;
							/** Additional description or instructions for the question. */
							description?: string | null;
							/** The type of the question. */
							type?: string | null;
							/** Whether the question is required. */
							required?: boolean | null;
							/** A condition that controls whether this question is shown to the submitter. `null` if no condition is set. */
							visibility_condition?: {
								/** The `key` of the question whose answer drives this condition. */
								source_question_key?: string | null;
								/** The comparison operator. */
								operator?: string | null;
								/** The value to compare against. For the `is_one_of` and `includes` operators this is an array of strings. */
								value?: string | null;
							} | null;
							/** The acknowledgment statement text. Only present for `acknowledgment` question types. */
							statement?: string | null;
							/** Whether the employee picker defaults to the form submitter. Only present for `employee_picker` question types. */
							default_to_submitter?: boolean | null;
							/** The selectable options for the question. Only present for `multiple_choice`, `dropdown`, `checkboxes` and `yes_no` question types. For `yes_no` questions the options are always `Yes` and `No`. */
							options?: Array<{
								/** Unique identifier for the option. */
								id?: string | null;
								/** The display text of the option. */
								text?: string | null;
							}> | null;
						}> | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'formTemplate.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the form template. */
						id?: string | null;
						/** The name of the form template. */
						name?: string | null;
						/** A description of the form template. */
						description?: string | null;
						/** Unique identifier of the category the form template belongs to. */
						category_id?: string | null;
						/** The name of the category the form template belongs to. */
						category_name?: string | null;
						/** Whether this is a system-managed template. System templates cannot be updated or deleted. */
						is_system?: boolean | null;
						/** The date and time the form template was created. */
						created_at?: string | null;
						/** The date and time the form template was last updated. */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'formTemplate.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'goal.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'goal.createByKeyResults':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'goal.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'goal.deleteByGoals':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'goal.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'goal.getByKeyResults':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'goal.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the goal. */
						id?: string | null;
						/** The name of the goal. */
						name?: string | null;
						/** The type of the goal. */
						goal_type?: string | null;
						/** The description of the goal. */
						description?: string | null;
						/** The UUID of the employee who owns the goal. */
						owner_id?: string | null;
						/** The full name of the employee who owns the goal. */
						owner_name?: string | null;
						/** The UUID of the employee who created the goal. */
						creator_id?: string | null;
						/** The full name of the employee who created the goal. */
						creator_name?: string | null;
						/** The due date of the goal in ISO 8601 format (`YYYY-MM-DD`). */
						due_date?: string | null;
						/** The health status of the goal. */
						health_status?: string | null;
						/** Who can see the goal. `everyone` is visible to all organisation members; `participants` is visible only to the owner and key result collaborators; `groups` is visible only to members of the associated group (only valid for `goal_type=group`). */
						visibility_type?: string | null;
						/** The UUID of the parent goal this goal is aligned to. */
						parent_id?: string | null;
						/** The name of the parent goal this goal is aligned to. */
						parent_name?: string | null;
						/** Whether progress on this goal feeds into the parent goal's progress. */
						feed_to_parent?: boolean | null;
						/** How often the goal repeats. Only returned when repeating goals are enabled for the organisation. */
						repeat_frequency?: string | null;
						/** The UUID of the goal this goal was repeated from, or `null` if it was not created by repeating another goal. Only returned when repeating goals are enabled for the organisation. */
						repeated_from_id?: string | null;
						/** The UUID of the group associated with this goal. Only populated for `goal_type=group`. */
						group_id?: string | null;
						/** The name of the group associated with this goal. Only populated for `goal_type=group`. */
						group_name?: string | null;
						/** Whether the goal is active or archived. */
						status?: string | null;
						/** The percentage completion of the goal (0 to 100), rounded to two decimal places. */
						progress?: number | null;
						/** The number of active key results on this goal. */
						key_results_count?: number | null;
						/** The number of active child goals aligned to this goal. */
						children_count?: number | null;
						/** Files attached to the goal. */
						attachments?: Array<{
							/** The ID of the attachment. */
							id?: number | null;
							/** The file name of the attachment. */
							name?: string | null;
							/** The download URL for the attachment. */
							url?: string | null;
						}> | null;
						/** The date and time the goal was created in RFC 3339 format. */
						created_at?: string | null;
						/** The date and time the goal was last updated in RFC 3339 format. */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'goal.listByComments':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the comment. */
						id?: string | null;
						/** The text content of the comment. */
						content?: string | null;
						/** The UUID of the employee who authored the comment. */
						creator_id?: string | null;
						/** The full name of the employee who authored the comment. */
						creator_name?: string | null;
						/** The date and time the comment was created in RFC 3339 format. */
						created_at?: string | null;
						/** The date and time the comment was last updated in RFC 3339 format. */
						updated_at?: string | null;
						/** The check-in update associated with this comment. Omitted for plain text comments. */
						checkin_changes?: {
							/** Whether the check-in updated the goal itself or a specific key result. */
							target_type?: string | null;
							/** The name of the goal or key result that was updated. */
							title?: string | null;
							/** The health status change recorded in this check-in. */
							health_status?: {
								/** Health status before the check-in. */
								from?: string | null;
								/** Health status after the check-in. */
								to?: string | null;
							} | null;
							/** The metric progress change recorded in this check-in. */
							metric?: {
								/** The metric value before the check-in, rounded to 2 decimal places. */
								from?: number | null;
								/** The metric value after the check-in, rounded to 2 decimal places. */
								to?: number | null;
								/** The unit type of the metric. */
								unit_type?: string | null;
								/** The display unit symbol (e.g. `%` or a currency code). */
								unit?: string | null;
							} | null;
						} | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'goal.listByKeyResults':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the key result. */
						id?: string | null;
						/** The name of the key result. */
						name?: string | null;
						/** The unit type used to measure this key result. */
						unit_type?: string | null;
						/** The display unit symbol (e.g. `%` or a currency code like `AUD`). Only present when `unit_type` is `percentage` or `currency`. */
						unit?: string | null;
						/** The starting value of the key result. */
						start_value?: number | null;
						/** The target value to achieve. */
						target_value?: number | null;
						/** The current value of the key result. Omitted when no check-in has been recorded. */
						current_value?: number | null;
						/** The due date of the key result in ISO 8601 format (`YYYY-MM-DD`). */
						due_date?: string | null;
						/** The health status of the key result. Omitted when no status has been set. */
						health_status?: string | null;
						/** Whether the key result is active or archived. */
						status?: string | null;
						/** The percentage completion of the key result (0 to 100), rounded to two decimal places. */
						progress?: number | null;
						/** The UUID of the employee who owns the key result. Omitted when no owner is set. */
						owner_id?: string | null;
						/** The full name of the employee who owns the key result. Omitted when no owner is set. */
						owner_name?: string | null;
						/** The UUID of the employee who created the key result. Omitted when no creator is recorded. */
						creator_id?: string | null;
						/** The full name of the employee who created the key result. Omitted when no creator is recorded. */
						creator_name?: string | null;
						/** The UUID of the goal this key result belongs to. */
						goal_id?: string | null;
						/** The name of the goal this key result belongs to. */
						goal_name?: string | null;
						/** Employees collaborating on this key result. */
						collaborators?: Array<{
							/** The UUID of the collaborator. */
							id?: string | null;
							/** The full name of the collaborator. */
							name?: string | null;
						}> | null;
						/** The date and time the key result was created in RFC 3339 format. */
						created_at?: string | null;
						/** The date and time the key result was last updated in RFC 3339 format. */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'goal.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'goal.updateByKeyResults':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'goal.updateMany':
		| {
				data?: {
					/** `true` when the archive status was updated successfully. */
					success?: boolean | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'goal.updateManyByArchiveStatus':
		| {
				data?: {
					/** `true` when the archive status was updated successfully. */
					success?: boolean | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'goal.updateManyByStatus':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'goal.updateManyByStatusPatch':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'happinessSurvey.configuration':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'happinessSurvey.get':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					send_date?: EmploymentheroJsonValue | null;
					end_date?: EmploymentheroJsonValue | null;
					status?: EmploymentheroJsonValue | null;
					average_score?: EmploymentheroJsonValue | null;
					response_rate?: EmploymentheroJsonValue | null;
					/** The questions of the survey period. */
					questions?: Array<{
						/** The question text. */
						question_text?: string | null;
						/** The question type. */
						question_type?: string | null;
						/** Rating questions only. The number of responses for each score from `1` to `10`. Each is `0` when there are none. */
						score_counts?: {
							/** The number of responses with a score of 1. `0` when none. */
							'1'?: number | null;
							/** The number of responses with a score of 2. `0` when none. */
							'2'?: number | null;
							/** The number of responses with a score of 3. `0` when none. */
							'3'?: number | null;
							/** The number of responses with a score of 4. `0` when none. */
							'4'?: number | null;
							/** The number of responses with a score of 5. `0` when none. */
							'5'?: number | null;
							/** The number of responses with a score of 6. `0` when none. */
							'6'?: number | null;
							/** The number of responses with a score of 7. `0` when none. */
							'7'?: number | null;
							/** The number of responses with a score of 8. `0` when none. */
							'8'?: number | null;
							/** The number of responses with a score of 9. `0` when none. */
							'9'?: number | null;
							/** The number of responses with a score of 10. `0` when none. */
							'10'?: number | null;
						} | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'happinessSurvey.getConfiguration':
		| {
				data?: {
					/** Whether the happiness survey is on. */
					status?: string | null;
					/** How often the survey is sent. */
					frequency_type?: string | null;
					/** The next or current send date. */
					send_date?: string | null;
					/** Calculated by Employment Hero from the send date and duration. */
					end_date?: string | null;
					/** The whole number of days the survey stays open. */
					survey_duration?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'happinessSurvey.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier of the survey period. */
						id?: string | null;
						/** The date the survey is sent. */
						send_date?: string | null;
						/** The date the survey period closes. */
						end_date?: string | null;
						/** The status of the survey period. */
						status?: string | null;
						/** Overall average on a scale of 1 to 10. `null` when the period has no responses. */
						average_score?: number | null;
						/** The percentage of invited employees who responded, from 0 to 100, rounded to 2 decimal places. */
						response_rate?: number | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'happinessSurvey.listByAnswers':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier of the answer. Answers are anonymous and never include a name, email, employee ID or team. */
						id?: string | null;
						/** The date and time the answer was submitted, in ISO 8601 format. */
						submitted_at?: string | null;
						/** The score given, from 1 to 10. */
						score?: number | null;
						/** The comment left with the answer. `null` when there is no comment. */
						comment?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'inductionContent.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'inductionContent.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'inductionContent.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'inductionContent.list':
		| {
				data?: {
					items?: Array<{
						/** The unique identifier of the induction content item. */
						id?: string | null;
						/** The name of the induction content item. */
						name?: string | null;
						/** The type of the induction content item. */
						type?: string | null;
						/** Whether employee acknowledgement is required for this item. */
						required?: boolean | null;
						/** The renewal cadence. Only present when `required` is `true`. */
						renewal_type?: string | null;
						/** Whether this item is shared with all members of the organisation. */
						shared_all?: boolean | null;
						/** A human-readable description of who the item is shared with (e.g. "All employees" or a list of group names). */
						shared_to_text?: string | null;
						/** The individual sharing records for this item. */
						shared_induction_contents?: Array<{
							/** The type of resource this item is shared with (e.g. Team, WorkLocation, EmployingEntity, Member). */
							resource_type?: string | null;
							/** The unique identifier of the resource this item is shared with. */
							resource_id?: string | null;
						}> | null;
						/** Whether the authenticated caller can edit this item. */
						editable?: boolean | null;
						/** Whether the authenticated caller can delete this item. */
						deletable?: boolean | null;
						/** Whether the authenticated caller can share this item. */
						shareable?: boolean | null;
						/** Additional metadata about the item. */
						metadata?: {
							/** Whether this is a CEIS (Casual Employment Information Statement) document managed by Employment Hero. CEIS documents can only have their `required` flag updated via the API. */
							is_ceis_document?: boolean | null;
						} | null;
						/** File content details. Only present for `FileInductionContent` items; `null` for `VideoInductionContent` and `LinkInductionContent`. */
						content?: {
							/** A presigned URL to download the file. Valid for approximately 15 minutes. */
							url?: string | null;
							/** The original filename of the uploaded file. */
							file_name?: string | null;
						} | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'inductionContent.share':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'inductionContent.update':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					name?: EmploymentheroJsonValue | null;
					type?: EmploymentheroJsonValue | null;
					required?: EmploymentheroJsonValue | null;
					renewal_type?: EmploymentheroJsonValue | null;
					shared_all?: EmploymentheroJsonValue | null;
					shared_to_text?: EmploymentheroJsonValue | null;
					shared_induction_contents?: EmploymentheroJsonValue | null;
					editable?: EmploymentheroJsonValue | null;
					deletable?: EmploymentheroJsonValue | null;
					shareable?: EmploymentheroJsonValue | null;
					metadata?: EmploymentheroJsonValue | null;
					content?: EmploymentheroJsonValue | null;
					/** The number of employee acknowledgements cleared by replacing the file. Zero when the file was not replaced or the item has no prior acknowledgements. */
					acknowledgements_cleared?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'kioskMember.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier of the member */
						member_id?: string | null;
						/** Full name of the member */
						name?: string | null;
						/** Email address of the member */
						email?: string | null;
						/** The Hero Time Clock access status of the member */
						kiosk_access_status?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'kioskMember.updateMany':
		| {
				data?: {
					/** IDs of the members that were granted Kiosk access */
					member_ids?: Array<string> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'kioskMember.updateManyByBulkRevokeAccess':
		| {
				data?: {
					/** IDs of members whose Hero Time Clock access was successfully revoked */
					member_ids?: Array<string> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'labourRule.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'labourRule.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'labourRule.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'labourRule.list':
		| {
				/** Paginated list of labour rules. */
				data?: {
					/** Array of labour rule objects. */
					items?: Array<{
						/** Unique identifier for the labour rule. */
						id?: string | null;
						/** Name of the labour rule. Must be unique within the organisation. */
						name?: string | null;
						/** How headcount coverage is determined. "linear" adds headcount in steps as the metric value grows; "range" picks headcount from a step table. */
						coverage_type?: string | null;
						/** The sales metric used to calculate required headcount. */
						metric_type?: string | null;
						/** ID of the reporting type (e.g. a specific sales category or order type). Required when metric_type is "category" or "order_type". */
						metric_reporting_type_id?: string | null;
						/** Whether the metric uses forecasted data rather than actual data. */
						metric_forecasted?: boolean | null;
						/** Definition of coverage requirements. Shape depends on coverage_type — see create/update docs for details. */
						coverage_definition?: EmploymentheroJsonValue | null;
						/** When the labour rule is active. "any_time" applies at any time; "within_operating_hours" applies only within the work site's operating hours. */
						run_time_type?: string | null;
						/** Buffer duration (in hours, in 0.5-hour increments) before the start of operating hours. Only valid when run_time_type is "within_operating_hours". */
						start_buffer_amount?: number | null;
						/** Whether the start buffer extends before or after the operating hours start. Only valid when run_time_type is "within_operating_hours". */
						start_buffer_direction?: string | null;
						/** Buffer duration (in hours, in 0.5-hour increments) after the end of operating hours. Only valid when run_time_type is "within_operating_hours". */
						end_buffer_amount?: number | null;
						/** Whether the end buffer extends before or after the operating hours end. Only valid when run_time_type is "within_operating_hours". */
						end_buffer_direction?: string | null;
						/** The work site this labour rule belongs to. */
						work_site?: {
							/** Work site ID. */
							id?: string | null;
							/** Work site name. */
							name?: string | null;
						} | null;
						/** Positions currently assigned to this labour rule. */
						hr_positions?: Array<{
							/** HR position ID. */
							id?: string | null;
							/** HR position name. */
							name?: string | null;
						}> | null;
						/** Whether the labour rule currently cannot take effect — either its work site is archived, or every position assigned to it is archived/deleted. Disabled rules remain readable, updatable and deletable. */
						disabled?: boolean | null;
						/** Reason the rule is disabled. Null when the rule is active. */
						disabled_reason?: string | null;
					}> | null;
					/** Number of items per page. */
					item_per_page?: number | null;
					/** Current page number. */
					page_index?: number | null;
					/** Total number of matching labour rules. */
					total_items?: number | null;
					/** Total number of pages. */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'labourRule.listByMetrics':
		| {
				/** List of metrics available for building a labour rule at the work site. */
				data?: Array<{
					/** The metric type. Use as `metric_type` when creating or updating a labour rule. */
					type?: string | null;
					/** Set for `category` metrics — the POS category ID. Use as `metric_reporting_type_id` when creating or updating a labour rule. */
					reporting_type_id?: string | null;
					/** Whether this metric uses forecasted data rather than actual data. Use as `metric_forecasted`. */
					forecasted?: boolean | null;
					/** Human-readable label for the metric. */
					label?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'labourRule.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaveBalance.bulk':
		| {
				data?: {
					/** The updated {{leaveBalance.name | lower}} objects, returned in the same order as the request updates. */
					items?: Array<Record<string, EmploymentheroJsonValue>> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaveBalance.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the {{leaveBalance.name | lower}}. */
						id?: string | null;
						/** The ID of the associated leave category. */
						leave_category_id?: string | null;
						/** The name of the associated leave category (e.g. "Annual Leave"). */
						leave_category_name?: string | null;
						/** The unit type for this {{leaveBalance.name | lower}} (e.g. `days`, `hours`). */
						unit_type?: string | null;
						/** The total accrued leave amount for this category. */
						accrued_amount?: number | null;
						/** The total amount of approved leave taken against this balance. */
						approved_leave?: number | null;
						/** The total amount of pending (not yet approved) leave requests. */
						pending_leave?: number | null;
						/** The available leave balance, calculated as the accrued amount minus approved leave. */
						available_balance?: number | null;
						/** The ID of the employee the {{leaveBalance.name | lower}} belongs to. */
						employee_id?: string | null;
						/** The full name of the employee the {{leaveBalance.name | lower}} belongs to. Null when the employee cannot be found. This field is rolled out gradually and may not yet appear for every organisation. */
						employee_name?: string | null;
						/** When the {{leaveBalance.name | lower}} was last updated (RFC 3339). */
						updated_at?: string | null;
						/** The leave accrued since the last payslip, projected to `projection_as_at_date`. `null` when a projection does not apply to the employee or could not be calculated. */
						projected_accrual?: number | null;
						/** The date the `projected_accrual` was calculated for (`YYYY-MM-DD` format), or `null` when there is no projection. */
						projection_as_at_date?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaveBalance.update':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					leave_category_id?: EmploymentheroJsonValue | null;
					leave_category_name?: EmploymentheroJsonValue | null;
					unit_type?: EmploymentheroJsonValue | null;
					accrued_amount?: EmploymentheroJsonValue | null;
					approved_leave?: EmploymentheroJsonValue | null;
					pending_leave?: EmploymentheroJsonValue | null;
					available_balance?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaveCategories.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the {{leaveCategory.name | lower}}. */
						id?: string | null;
						/** The name of the {{leaveCategory.name | lower}}. */
						name?: string | null;
						/** The unit type for this {{leaveCategory.name | lower}} (e.g., `days`, `hours`). */
						unit_type?: string | null;
						/** The external identifier of the {{leaveCategory.name | lower}}, or `null` if it has none. */
						external_id?: string | null;
						/** The type of the {{leaveCategory.name | lower}}, or `null` when no specific type applies. */
						leave_category_type?: string | null;
						/** Whether leave balances are not tracked for this {{leaveCategory.name | lower}}. May be `null` if not set. */
						balance_untracked?: boolean | null;
						/** Whether the leave balance is hidden for this {{leaveCategory.name | lower}}. */
						hide_balance?: boolean | null;
						/** Whether the {{leaveCategory.name | lower}} is paid leave. May be `null` if not set. */
						paid?: boolean | null;
						/** Whether a reason is required when requesting this {{leaveCategory.name | lower}}. */
						requires_leave_reason?: boolean | null;
						/** Whether open-ended leave requests are allowed for this {{leaveCategory.name | lower}}. */
						is_open_ended_leave_request_allowed?: boolean | null;
						/** Whether leave requests that would take the balance below zero are prevented. */
						prevent_negative_leave_balance?: boolean | null;
						/** What counts towards the balance when `prevent_negative_leave_balance` is `true`. Not used when `prevent_negative_leave_balance` is `false`. */
						negative_leave_balance_prevention_mode?: string | null;
						/** Whether a note is required when requesting this {{leaveCategory.name | lower}}. May be `null` if not set. */
						require_note?: boolean | null;
						/** Whether an attachment is optional, recommended or mandatory when requesting this {{leaveCategory.name | lower}}. */
						attachment_requirement?: string | null;
						/** Whether non-working days within the leave period count towards the leave. */
						include_non_workdays?: boolean | null;
						/** When the {{leaveCategory.name | lower}} or its settings were last updated (RFC 3339), whichever is later. */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaveRequests.approve':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaveRequests.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaveRequests.decline':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaveRequests.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'leaveRequests.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaveRequests.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the object. */
						id?: string | null;
						/** The start date of your employee {{leaveRequest.name | lower}}. */
						start_date?: string | null;
						/** The end date of your employee {{leaveRequest.name | lower}}. */
						end_date?: string | null;
						/** The total hours of {{leaveRequest.name | lower}}. */
						total_hours?: number | null;
						/** The total amount of {{leaveRequest.name | lower}}, expressed in the unit specified by `unit_type`. */
						total_units?: number | null;
						/** The unit used to measure the {{leaveRequest.name | lower}}. */
						unit_type?: string | null;
						/** The comment of the {{leaveRequest.name | lower}} if an owner or admin has entered a notation */
						comment?: string | null;
						/** The status of {{leaveRequest.name | lower}}. */
						status?: string | null;
						/** The leave balance amount of {{leaveRequest.name | lower}}. */
						leave_balance_amount?: number | null;
						/** The category name of {{leaveRequest.name | lower}} object. I.E "Annual Leave" */
						leave_category_name?: string | null;
						/** The reason of employee's {{leaveRequest.name | lower}}. */
						reason?: string | null;
						/** The ID of employee who {{leaveRequest.requestedToLeave | lower}}. */
						employee_id?: string | null;
						/** The full name of the employee who {{leaveRequest.requestedToLeave | lower}}. */
						employee_name?: string | null;
						/** Array of objects specifying custom hours for specific dates */
						hours_per_day?: Array<{
							/** The date in `YYYY-MM-DD` format */
							date?: string | null;
							/** The number of hours for this specific date */
							hours?: number | null;
						}> | null;
						/** Supporting files attached to the leave request. */
						file_uploads?: Array<{
							/** The ID of the uploaded file. */
							id?: string | null;
							/** The original filename of the uploaded file. */
							name?: string | null;
							/** The URL to download the uploaded file. */
							url?: string | null;
						}> | null;
						/** The ID of the leave category of the {{leaveRequest.name | lower}}. `null` when the {{leaveRequest.name | lower}} is masked because it belongs to a sensitive leave category the caller cannot view, and for requests recorded against a payroll pay category. */
						leave_category_id?: string | null;
						/** When the {{leaveRequest.name | lower}} was created (RFC 3339). */
						created_at?: string | null;
						/** When the {{leaveRequest.name | lower}} was last updated (RFC 3339). */
						updated_at?: string | null;
						/** When the {{leaveRequest.name | lower}} was last edited (RFC 3339), or `null` if it has never been edited. */
						edited_at?: string | null;
						/** Whether the {{leaveRequest.name | lower}} is open-ended. */
						is_open_ended?: boolean | null;
						/** Which half of the day a half-day {{leaveRequest.name | lower}} covers, or `null` when it is not a half-day request. */
						day_part?: string | null;
						/** The start time of a part-day {{leaveRequest.name | lower}} in `HH:MM` format, or `null` when none is set. */
						start_time?: string | null;
						/** The end time of a part-day {{leaveRequest.name | lower}} in `HH:MM` format, or `null` when none is set. */
						end_time?: string | null;
						/** Whether the {{leaveRequest.name | lower}} has been processed through payroll. */
						processed?: boolean | null;
						/** When the {{leaveRequest.name | lower}} was processed through payroll (RFC 3339), or `null` if no processed time is recorded. */
						processed_at?: string | null;
						/** The members who approved the {{leaveRequest.name | lower}}, ordered by approval time with duplicates removed. Empty when nobody has approved it and when the {{leaveRequest.name | lower}} is masked. */
						approvers?: Array<{
							/** The ID of the approving member. */
							id?: string | null;
							/** The name of the approving member. */
							name?: string | null;
						}> | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaveRequests.listByLeaveRequests':
		| {
				data?: {
					items?: Array<{
						id?: EmploymentheroJsonValue | null;
						start_date?: EmploymentheroJsonValue | null;
						end_date?: EmploymentheroJsonValue | null;
						total_hours?: EmploymentheroJsonValue | null;
						total_units?: EmploymentheroJsonValue | null;
						unit_type?: EmploymentheroJsonValue | null;
						comment?: EmploymentheroJsonValue | null;
						status?: EmploymentheroJsonValue | null;
						leave_balance_amount?: EmploymentheroJsonValue | null;
						leave_category_name?: EmploymentheroJsonValue | null;
						reason?: EmploymentheroJsonValue | null;
						employee_id?: EmploymentheroJsonValue | null;
						employee_name?: EmploymentheroJsonValue | null;
						hours_per_day?: EmploymentheroJsonValue | null;
						file_uploads?: EmploymentheroJsonValue | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaveRequests.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'oneOnOne.cancel':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'oneOnOne.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'oneOnOne.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'oneOnOne.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'oneOnOne.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the 1:1 meeting. */
						id?: string | null;
						/** The title of the 1:1 meeting. */
						title?: string | null;
						/** The UUID of the member who organises the meeting. */
						organiser_id?: string | null;
						/** The name of the member who organises the meeting. */
						organiser_name?: string | null;
						/** The UUID of the member invited as the guest of the meeting. */
						guest_id?: string | null;
						/** The name of the member invited as the guest of the meeting. */
						guest_name?: string | null;
						/** The members collaborating on the meeting (up to 3). */
						collaborators?: Array<{
							/** The UUID of the collaborator. */
							id?: string | null;
							/** The name of the collaborator. */
							name?: string | null;
						}> | null;
						/** The date and time the first session is planned for in RFC 3339 format. */
						planned_at?: string | null;
						/** The time zone the meeting is scheduled in. */
						time_zone?: string | null;
						/** The duration of each session in minutes. */
						duration_minutes?: number | null;
						/** How often the meeting repeats. */
						frequency?: string | null;
						/** The unit of the custom recurrence. Only set when `frequency=custom`. */
						recurring_type?: string | null;
						/** The number of `recurring_type` units between sessions. Only set when `frequency=custom`. */
						interval?: number | null;
						/** Whether the meeting is synced to the organiser's calendar. */
						calendar_sync_enabled?: boolean | null;
						/** Whether the meeting agenda is synced to the calendar event. */
						calendar_agenda_sync_enabled?: boolean | null;
						/** How the meeting link is provided. */
						meeting_link_mode?: string | null;
						/** The custom meeting link. Only set when `meeting_link_mode=custom`. */
						custom_meeting_link?: string | null;
						/** Whether the AI note taker is enabled for the meeting. */
						ai_note_taker_enabled?: boolean | null;
						/** Whether sessions with AI notes are automatically marked as held. */
						ai_notes_auto_held_enabled?: boolean | null;
						/** The status of the meeting. */
						status?: string | null;
						/** The status of the most recent session of the meeting. */
						latest_session_status?: string | null;
						/** A summary (id, status and scheduled time) of the current session of the meeting, if there is one. */
						current_session?: {
							/** Unique identifier for the session. */
							id?: string | null;
							/** The status of the session. */
							status?: string | null;
							/** The date and time the session is scheduled for in RFC 3339 format. */
							scheduled_at?: string | null;
						} | null;
						/** The date and time of the next upcoming session in RFC 3339 format. */
						next_session_at?: string | null;
						/** The date and time the meeting was archived in RFC 3339 format. */
						archived_at?: string | null;
						/** The date and time the meeting was created in RFC 3339 format. */
						created_at?: string | null;
						/** The date and time the meeting was last updated in RFC 3339 format. */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'oneOnOne.listBySessions':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the session. */
						id?: string | null;
						/** The UUID of the 1:1 meeting the session belongs to. */
						one_on_one_id?: string | null;
						/** The status of the session. */
						status?: string | null;
						/** The date and time the session is scheduled for in RFC 3339 format. */
						scheduled_at?: string | null;
						/** The date and time the session was originally scheduled for in RFC 3339 format. */
						original_scheduled_at?: string | null;
						/** The reason the session was cancelled. */
						cancellation_reason?: string | null;
						/** Whether the session can currently be cancelled using the cancel endpoint. */
						cancelable?: boolean | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'oneOnOne.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'organisations.get':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					name?: EmploymentheroJsonValue | null;
					phone?: EmploymentheroJsonValue | null;
					country?: EmploymentheroJsonValue | null;
					logo_url?: EmploymentheroJsonValue | null;
					/** The organisation's address. */
					primary_address?: string | null;
					/** The end of week day for the organisation */
					end_of_week?: string | null;
					/** The typical work day of your organisation (Ex: 8.0 hours). */
					typical_work_day?: string | null;
					/** The list of all your payroll admin emails. */
					payroll_admin_emails?: Array<string> | null;
					/** The organisation's subscription plan. */
					subscription_plan?: string | null;
					/** The name of your organisation superfund */
					superfund_name?: string | null;
					/** The number of your organisation employees */
					employees_count?: number | null;
					/** The number of active employees */
					active_employees_count?: number | null;
					/** The number of pending employees */
					pending_employees_count?: number | null;
					/** The organisation's time zone */
					time_zone?: string | null;
					/** Time at which the organisation was created */
					created_at?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'organisations.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the object. */
						id?: string | null;
						/** The name of the organisation to retrieve */
						name?: string | null;
						/** The phone number of your organisation */
						phone?: string | null;
						/** Two-letter ISO code representing the country of your organisation */
						country?: string | null;
						/** The publicly accessible URL to fetch the your organisation logo. */
						logo_url?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payCategory.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the pay category. */
						id?: string | null;
						/** Name of the pay category. */
						name?: string | null;
						/** The unit of measurement used for this pay category. */
						rate_unit?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payDetail.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payDetail.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the object. */
						id?: string | null;
						/** The effect date of the pay detail. */
						effective_from?: string | null;
						/** The name of the classification. */
						classification?: string | null;
						/** The name of the industrial instrument. */
						industrial_instrument?: string | null;
						/** The name of the pay rate template. */
						pay_rate_template?: string | null;
						/** The anniversary date of the pay detail. */
						anniversary_date?: string | null;
						/** The salary amount. */
						salary?: number | null;
						/** The type of salary. */
						salary_type?: string | null;
						/** The unit of pay rate. */
						pay_unit?: string | null;
						/** The name of the pay category. */
						pay_category?: string | null;
						/** The name of the leave allowance template. */
						leave_allowance_template?: string | null;
						/** The reason of changing pay detail. */
						change_reason?: string | null;
						/** The comments. */
						comments?: string | null;
						/** The currency. */
						currency?: string | null;
						/** Hours worked per week. */
						hours_per_week?: string | null;
						/** Days worked per week. */
						days_per_week?: string | null;
						/** Full-time equivalent units. */
						full_time_equivalent_units?: string | null;
						/** Work hours configuration for the employee. */
						employee_work_hours?: string | null;
						/** Indicates if the pay detail is under review. */
						in_review?: boolean | null;
						/** Indicates the employee is on a zero-hour contract. */
						zero_hour_based?: boolean | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payDetail.updateMany':
		| {
				data?: {
					/** Total hours worked per week. */
					hours_per_week?: number | null;
					/** Average hours per working day. */
					typical_work_day?: number | null;
					/** Days worked per week (derived from `hours_per_week / typical_work_day`). */
					days_per_week?: number | null;
					/** The "full time" hours denominator used for FTE calculation. */
					full_time_equivalent_units?: number | null;
					/** Indicates the employee is on a zero-hour contract. */
					zero_hour_based?: boolean | null;
					/** Work hours mode applied. `standard_daily` for aggregate mode; `custom_work` for per-day schedule mode. */
					employee_work_hours?: string | null;
					/** Per-day schedule entries. Only present when `employee_work_hours` is `custom_work`. All 7 days per week are returned, ordered by week then day. */
					work_hour_schedules?: Array<{
						/** Day of the week. */
						day?: string | null;
						/** Hours worked on this day. */
						hours?: number | null;
						/** Week number. */
						week?: string | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'performanceReview.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'performanceReview.delete':
		| {
				data?: {
					/** Whether the deletion was accepted. */
					success?: boolean | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'performanceReview.get':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					title?: EmploymentheroJsonValue | null;
					fixed_date?: EmploymentheroJsonValue | null;
					archived?: EmploymentheroJsonValue | null;
					start_date?: EmploymentheroJsonValue | null;
					end_date?: EmploymentheroJsonValue | null;
					lock_out_date?: EmploymentheroJsonValue | null;
					reviewer_start_date?: EmploymentheroJsonValue | null;
					manager_end_date?: EmploymentheroJsonValue | null;
					manager_lock_out_date?: EmploymentheroJsonValue | null;
					employee_period_months?: EmploymentheroJsonValue | null;
					employee_period_days?: EmploymentheroJsonValue | null;
					manager_period_months?: EmploymentheroJsonValue | null;
					manager_period_days?: EmploymentheroJsonValue | null;
					templates?: EmploymentheroJsonValue | null;
					employee_completion?: EmploymentheroJsonValue | null;
					manager_completion?: EmploymentheroJsonValue | null;
					employee_completion_ratio?: EmploymentheroJsonValue | null;
					manager_completion_ratio?: EmploymentheroJsonValue | null;
					/** The review description (HTML). */
					description?: string | null;
					/** Controls what employees can see of review responses. */
					employee_response_visibility?: string | null;
					/** The date responses are released to employees (ISO 8601). Used with `visibility_all_responses_on_specific_date`. */
					employee_responses_release_date?: string | null;
					/** Whether draft responses are published when the review locks out. */
					publish_responses?: boolean | null;
					/** Whether primary managers review. */
					primary_manager_enabled?: boolean | null;
					/** Whether secondary managers review. */
					secondary_manager_enabled?: boolean | null;
					/** Whether an overall score is used. */
					use_overall_score?: boolean | null;
					/** Whether weighted questions are used. */
					use_weighted_questions?: boolean | null;
					/** Manager roles allowed to view the review. */
					allowed_manager_roles?: Array<string> | null;
					/** IDs of additional members who can view the review. */
					additional_viewer_member_ids?: Array<string> | null;
					/** Files attached to the review. */
					files?: Array<{
						/** The file handle. */
						file_id?: string | null;
						/** The file name. */
						filename?: string | null;
						/** The file URL. */
						url?: string | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'performanceReview.list':
		| {
				data?: {
					items?: Array<{
						/** The unique identifier of the review period. */
						id?: string | null;
						/** The title of the review period. */
						title?: string | null;
						/** `true` for a fixed date review, `false` for a continuous review. */
						fixed_date?: boolean | null;
						/** Whether the review period is archived. */
						archived?: boolean | null;
						/** The employee review start date (ISO 8601). */
						start_date?: string | null;
						/** The employee review end date (ISO 8601). */
						end_date?: string | null;
						/** The employee lock out date (ISO 8601). */
						lock_out_date?: string | null;
						/** The reviewer (manager) review start date (ISO 8601). */
						reviewer_start_date?: string | null;
						/** The reviewer (manager) review end date (ISO 8601). */
						manager_end_date?: string | null;
						/** The reviewer (manager) lock out date (ISO 8601). */
						manager_lock_out_date?: string | null;
						/** Continuous reviews: months in the employee review period. */
						employee_period_months?: number | null;
						/** Continuous reviews: days in the employee review period. */
						employee_period_days?: number | null;
						/** Continuous reviews: months in the reviewer review period. */
						manager_period_months?: number | null;
						/** Continuous reviews: days in the reviewer review period. */
						manager_period_days?: number | null;
						/** The review templates used by the review period. */
						templates?: Array<{
							/** The template ID. */
							id?: string | null;
							/** The template name. */
							name?: string | null;
						}> | null;
						/** The overall completion status of employee (self) reviews. */
						employee_completion?: string | null;
						/** The overall completion status of reviewer reviews. */
						manager_completion?: string | null;
						/** Completed over total employee reviews, e.g. `3/10`. */
						employee_completion_ratio?: string | null;
						/** Completed over total reviewer reviews, e.g. `2/10`. */
						manager_completion_ratio?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'performanceReview.listByParticipants':
		| {
				data?: {
					items?: Array<{
						/** The ID of the employee being reviewed. */
						employee_id?: string | null;
						/** The name of the employee being reviewed. */
						employee_name?: string | null;
						/** The status of the employee self review. */
						self_review_status?: string | null;
						/** The path of the results endpoint for this employee, relative to the API host. */
						results_url?: string | null;
						/** The reviewers assigned to the employee. */
						reviewers?: Array<{
							/** The ID of the reviewer. */
							id?: string | null;
							/** The reviewer name. */
							name?: string | null;
							/** The reviewer type. */
							type?: string | null;
							/** The status of the reviewer review. */
							status?: string | null;
						}> | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'performanceReview.listByResults':
		| {
				data?: {
					/** The ID of the review period. */
					review_id?: string | null;
					/** The ID of the employee being reviewed. */
					employee_id?: string | null;
					/** The name of the employee being reviewed. */
					employee_name?: string | null;
					/** The status of the employee self review. */
					self_review_status?: string | null;
					/** The overall score given by the primary manager, rounded to 2 decimals. `null` when the review period does not use an overall score or the primary manager review is not published. */
					overall_score?: number | null;
					/** The review questions with the employee answer and the published reviewer answers. */
					questions?: Array<{
						/** The question text. */
						title?: string | null;
						/** The answer type of the question, e.g. `rating`. */
						question_type?: string | null;
						/** The employee self review answer. */
						employee_answer?: {
							/** The rating given. */
							rating?: number | null;
							/** The explanation given with the rating. */
							explanation?: string | null;
						} | null;
						/** The answers of reviewers whose review is published. Reviewers are primary managers, secondary managers and individual reviewers. */
						reviewer_answers?: Array<{
							/** The ID of the reviewer. */
							reviewer_id?: string | null;
							/** The reviewer name. */
							name?: string | null;
							/** The reviewer type. */
							type?: string | null;
							/** The rating given. */
							rating?: number | null;
							/** The explanation given with the rating. */
							explanation?: string | null;
						}> | null;
					}> | null;
					/** The overall rating of each review template. Private template answers are never returned. */
					template_ratings?: Array<{
						/** The template name. */
						template_name?: string | null;
						/** The ID of the reviewer. `null` for the self review. */
						reviewer_id?: string | null;
						/** Who gave the rating: `self`, `primary_manager`, `secondary_manager` or `individual`. */
						type?: string | null;
						/** The overall rating of the template. */
						overall_rating?: number | null;
					}> | null;
					/** The next steps recorded for the employee. */
					next_steps?: Array<{
						/** The next step ID. */
						id?: number | null;
						/** The type of the linked item. */
						item_type?: string | null;
						/** The ID of the linked item. */
						item_id?: number | null;
						/** The display name of the linked item. */
						name?: string | null;
						/** When the next step was created (ISO 8601). */
						created_at?: string | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'performanceReview.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'policy.archive':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'policy.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'policy.get':
		| {
				data?: {
					/** Unique identifier of the policy. */
					id?: string | null;
					/** Name of the policy. */
					name?: string | null;
					/** Publication status of the policy. */
					status?: string | null;
					/** Whether acknowledgement of this policy is mandatory for assigned members. */
					induction?: boolean | null;
					/** Whether the policy is archived. */
					archived?: boolean | null;
					/** Whether the policy content is an uploaded document. */
					uploaded_policy?: boolean | null;
					/** How often members must acknowledge the policy: `one_off` (once) or `yearly` (every year). */
					renewal_type?: string | null;
					/** Due date configuration for this policy. */
					due_date_setting?: string | null;
					/** Full sharing configuration — which member types, members, teams, locations, and employing entities this policy is assigned to. */
					shared_to?: {
						/** Whether shared with all employees. */
						all_employees?: boolean | null;
						/** Whether shared with all contractors. */
						all_contractors?: boolean | null;
						/** Whether shared with all volunteers. */
						all_volunteers?: boolean | null;
						/** UUIDs of individually assigned members. */
						member_ids?: Array<string> | null;
						/** UUIDs of assigned groups. */
						group_ids?: Array<string> | null;
						/** UUIDs of assigned work locations. */
						location_ids?: Array<string> | null;
						/** UUIDs of assigned employing entities. */
						employing_entity_ids?: Array<string> | null;
					} | null;
					/** Member responsible for maintaining this policy. */
					responsible_owner?: {
						/** UUID of the responsible owner member. */
						id?: string | null;
						/** Display name of the responsible owner. */
						name?: string | null;
					} | null;
					/** ISO 8601 timestamp when the policy was created. */
					created_at?: string | null;
					/** ISO 8601 timestamp when the policy was last updated. */
					updated_at?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'policy.list':
		| {
				data?: {
					items?: Array<{
						/** The policy id */
						id?: string | null;
						/** The name of policy */
						name?: string | null;
						/** Determine policy is mandatory or not */
						induction?: boolean | null;
						/** Time at which the policy was created */
						created_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'policy.listByAcknowledgements':
		| {
				data?: {
					items?: Array<{
						/** UUID of the policy. */
						policy_id?: string | null;
						/** Name of the policy. */
						policy_name?: string | null;
						/** UUID of the member. */
						member_id?: string | null;
						/** Display name of the member. */
						member_name?: string | null;
						/** Acknowledgement status of this member–policy pair. */
						status?: string | null;
						/** ISO 8601 timestamp when the member acknowledged the policy. */
						acknowledged_at?: string | null;
						/** Due date for acknowledgement in YYYY-MM-DD format. */
						due_date?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'policy.remind':
		| {
				data?: {
					/** One result per unique policy–member pair, in request order. A pair sent more than once in the request is returned once. */
					items?: Array<{
						/** UUID of the policy. */
						policy_id?: string | null;
						/** UUID of the member. */
						member_id?: string | null;
						/** `queued` if a reminder email was queued for the member, `skipped` if no reminder was sent for this pair, or `failed` if the reminder could not be queued (safe to retry). */
						status?: string | null;
						/** Why the pair was skipped: `not_assigned` (the policy is not assigned to the member), `already_acknowledged` (the member has already acknowledged the policy) or `recently_reminded` (the member was already reminded about this policy in the last 24 hours). `internal_error` when `status` is… */
						reason?: string | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'policy.remindAll':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'policy.share':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'policy.unarchive':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'positions.create':
		| {
				data?: {
					/** Unique identifier for the HR position. */
					id?: string | null;
					/** The status of the HR position. */
					status?: string | null;
					/** The HR position title details. */
					hr_position_title?: {
						/** Unique identifier for the HR position title. */
						id?: string | null;
						/** The name of the HR position title. */
						name?: string | null;
					} | null;
					/** The number of roster positions for this HR position. */
					roster_positions_count?: number | null;
					/** The cost centre associated with this HR position. */
					cost_centre?: {
						/** Unique identifier for the cost centre. */
						id?: string | null;
						/** The name of the cost centre. */
						name?: string | null;
					} | null;
					/** The color associated with this HR position. */
					color?: string | null;
					/** The team assign mode of this HR position */
					team_assign_mode?: string | null;
					/** Array of unique identifiers for members assigned to this HR position. */
					member_ids?: Array<string> | null;
					/** Array of unique identifiers for teams assigned to this HR position.<Callout type="info" title="Note">This field corresponds to 'Groups' in the Employment Hero UI.</Callout> */
					team_ids?: Array<string> | null;
					/** Array of active roster positions assigned to this HR position. */
					roster_positions?: Array<{
						/** Unique identifier for the roster position. */
						id?: number | null;
						/** Unique identifier of the member assigned to this roster position. */
						member_id?: string | null;
						/** The full name of the member assigned to this roster position. Null when the member cannot be found. This field is rolled out gradually and may not yet appear for every organisation. */
						member_name?: string | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'positions.disable':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'positions.enable':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'positions.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'positions.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the HR position. */
						id?: string | null;
						/** The status of the HR position. */
						status?: string | null;
						/** The HR position title details. */
						hr_position_title?: {
							/** Unique identifier for the HR position title. */
							id?: string | null;
							/** The name of the HR position title. */
							name?: string | null;
						} | null;
						/** The number of active roster positions for this HR position. */
						roster_positions_count?: number | null;
						/** The cost centre associated with this HR position. */
						cost_centre?: {
							/** Unique identifier for the cost centre. */
							id?: string | null;
							/** The name of the cost centre. */
							name?: string | null;
						} | null;
						/** The color associated with this HR position. */
						color?: string | null;
						/** The team assign mode of this HR position. */
						team_assign_mode?: string | null;
						/** Array of unique identifiers for members assigned to this HR position. */
						member_ids?: Array<string> | null;
						/** Array of unique identifiers for teams assigned to this HR position.<Callout type="info" title="Note">This field corresponds to 'Groups' in the Employment Hero UI.</Callout> */
						team_ids?: Array<string> | null;
						/** Array of active roster positions assigned to this HR position. */
						roster_positions?: Array<{
							/** Unique identifier for the roster position. */
							id?: number | null;
							/** Unique identifier of the member assigned to this roster position. */
							member_id?: string | null;
							/** The full name of the member assigned to this roster position. Null when the member cannot be found. This field is rolled out gradually and may not yet appear for every organisation. */
							member_name?: string | null;
						}> | null;
						/** The work site associated with this HR position. */
						work_site?: {
							/** Unique identifier for the work site. */
							id?: string | null;
							/** The name of the work site. */
							name?: string | null;
						} | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'positions.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'primaryContacts.list':
		| {
				data?: {
					/** Payroll admin email addresses */
					payroll_admin_emails?: Array<string> | null;
					/** HR manager email addresses */
					hr_champion_emails?: Array<string> | null;
					/** UUIDs of the employees who are safety contacts */
					worksafe_assignees?: Array<string> | null;
					/** UUIDs of the employees who are superannuation admins */
					superannuation_admins?: Array<string> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'primaryContacts.updateMany':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'publicHolidayCalendar.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'publicHolidayCalendar.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'publicHolidayCalendar.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'publicHolidayCalendar.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the public holiday calendar. */
						id?: string | null;
						/** Name of the public holiday calendar. */
						name?: string | null;
						/** The year the calendar covers. */
						year?: number | null;
						/** Whether the calendar is created from a template (`standard`) or has holidays defined by you (`custom`). */
						type?: string | null;
						/** Unique identifier of the template the calendar was created from. Null for custom calendars. */
						template_id?: string | null;
						/** Whether part-time employees are excluded from the public holidays in this calendar. */
						exclude_part_time_employee?: boolean | null;
						/** Work locations the calendar applies to. */
						work_locations?: Array<{
							/** Unique identifier for the work location. */
							id?: string | null;
							/** Name of the work location. */
							name?: string | null;
							/** Country of the work location. */
							country?: string | null;
						}> | null;
						/** Work sites the calendar applies to. */
						work_sites?: Array<{
							/** Unique identifier for the work site. */
							id?: string | null;
							/** Name of the work site. */
							name?: string | null;
						}> | null;
						/** Public holidays in the calendar. */
						public_holidays?: Array<{
							/** Unique identifier for the public holiday. */
							id?: string | null;
							/** Name of the public holiday. */
							name?: string | null;
							/** Date of the public holiday as an ISO-8601 `YYYY-MM-DD` string. */
							date?: string | null;
						}> | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'publicHolidayCalendar.listByTemplates':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the template. */
						id?: string | null;
						/** Name of the template. */
						name?: string | null;
						/** The year the template covers. */
						year?: number | null;
						/** Public holidays in the template. */
						public_holidays?: Array<{
							/** Unique identifier for the public holiday. */
							id?: string | null;
							/** Name of the public holiday. */
							name?: string | null;
							/** Date of the public holiday as an ISO-8601 `YYYY-MM-DD` string. */
							date?: string | null;
						}> | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'publicHolidayCalendar.update':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					name?: EmploymentheroJsonValue | null;
					year?: EmploymentheroJsonValue | null;
					type?: EmploymentheroJsonValue | null;
					template_id?: EmploymentheroJsonValue | null;
					exclude_part_time_employee?: EmploymentheroJsonValue | null;
					work_locations?: EmploymentheroJsonValue | null;
					work_sites?: EmploymentheroJsonValue | null;
					public_holidays?: EmploymentheroJsonValue | null;
					/** The leave review started by this save. Only returned when the save affects existing leave and `notify_approvers` is `true`. */
					public_holiday_change?: {
						/** Unique identifier for the leave review. */
						uuid?: string | null;
						/** Dates sent for leave review, as ISO-8601 `YYYY-MM-DD` strings in ascending order. Pending and approved leave on these dates is sent to approvers for review. */
						changed_dates?: Array<string> | null;
					} | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'publicHolidayCalendar.updateByPublicHolidayCalendars':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosterTemplate.apply':
		| {
				data?: {
					/** ID of the apply job. Use it to poll the job status with the Get Roster Template Job Status API */
					job_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosterTemplate.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosterTemplate.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'rosterTemplate.get':
		| {
				data?: {
					/** Current status of the apply job. `pending`: the job is still processing. `success`: all shifts were created. `failed`: the job failed with an unrecoverable error. `conflict`: the job stopped because some shifts could not be created without conflict resolution */
					status?: string | null;
					/** Number of rostered shifts created. Returned when `status` is `success` or `conflict`; `null` otherwise */
					shifts_created_count?: number | null;
					/** Error details. Returned when `status` is `failed` */
					error?: {
						/** Description of the error */
						message?: string | null;
						/** The reason for the failure, when available */
						reason?: string | null;
					} | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosterTemplate.list':
		| {
				data?: {
					items?: Array<{
						/** ID of the roster template */
						id?: string | null;
						/** Name of the roster template */
						name?: string | null;
						/** Description of the roster template */
						description?: string | null;
						/** Total rostered time of the template, in seconds */
						time_cost?: number | null;
						/** Number of shifts in the template */
						shift_count?: number | null;
						/** Number of distinct members rostered in the template */
						staff_count?: number | null;
						/** Names of the work sites referenced by the template shifts */
						work_sites?: Array<string> | null;
						/** Names of the positions referenced by the template shifts */
						positions?: Array<string> | null;
						/** Names of the locations referenced by the template shifts */
						locations?: Array<string> | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosteredShifts.bulkCreate':
		| {
				data?: {
					/** ID of the {{rosteredShift.rostered | lower}} shift bulk job */
					id?: string | null;
					/** Status of the {{rosteredShift.rostered | lower}} shift bulk job */
					status?: string | null;
					/** Errors of the {{rosteredShift.rostered | lower}} shift bulk job */
					job_errors?: Array<string> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosteredShifts.bulkDestroy':
		| {
				data?: {
					/** ID of the background job. Use it with the [Get {{rosteredShift.rostered}} Shifts Bulk Job Status API](#get-rostered-shifts-bulk-create-status) to poll for the result. */
					job_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosteredShifts.bulkPublish':
		| {
				data?: {
					/** ID of the background job. Use it with the [Get {{rosteredShift.rostered}} Shifts Bulk Job Status API](#get-rostered-shifts-bulk-create-status) to poll for the result. */
					job_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosteredShifts.bulkUnpublish':
		| {
				data?: {
					/** ID of the background job. Use it with the [Get {{rosteredShift.rostered}} Shifts Bulk Job Status API](#get-rostered-shifts-bulk-create-status) to poll for the result. */
					job_id?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosteredShifts.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosteredShifts.getByJobStatus':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosteredShifts.getCost':
		| {
				data?: {
					/** Costs of the {{rosteredShift.rostered | lower}} shifts */
					costs?: Array<{
						/** Costs of the {{rosteredShift.rostered | lower}} shifts, separated by currency */
						total_cost?: number | null;
						/** Unit of the currency */
						unit?: string | null;
						/** IDs of the {{rosteredShift.rostered | lower}} shifts */
						shift_ids?: Array<string> | null;
					}> | null;
					/** Open (unassigned) shifts. Not included in cost calculation */
					open_shifts?: Array<{
						/** The ID of the open shift */
						shift_id?: string | null;
						/** Start time of the open shift */
						start_time?: string | null;
						/** End time of the open shift */
						end_time?: string | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosteredShifts.list':
		| {
				data?: {
					items?: Array<{
						/** ID of the {{rosteredShift.rostered | lower}} shift */
						id?: string | null;
						/** Shift start time */
						start_time?: string | null;
						/** Shift end time */
						end_time?: string | null;
						/** Status of the {{rosteredShift.rostered | lower}} shift */
						status?: string | null;
						/** Notes for the {{rosteredShift.rostered | lower}} shift */
						notes?: string | null;
						/** Whether the shift is open */
						is_open_shift?: boolean | null;
						/** ID of the location where the shift is {{rosteredShift.rostered | lower}} */
						location_id?: string | null;
						/** Name of the location where the shift is {{rosteredShift.rostered | lower}} */
						location_name?: string | null;
						/** ID of the work site where the shift is {{rosteredShift.rostered | lower}} */
						work_site_id?: string | null;
						/** Name of the work site where the shift is {{rosteredShift.rostered | lower}} */
						work_site_name?: string | null;
						/** The status of the work site where the shift is {{rosteredShift.rostered | lower}} */
						work_site_status?: string | null;
						/** ID of the position for which the shift is {{rosteredShift.rostered | lower}} */
						position_id?: string | null;
						/** Name of the position for which the shift is {{rosteredShift.rostered | lower}} */
						position_name?: string | null;
						/** The status of the position for which the shift is {{rosteredShift.rostered | lower}} */
						position_status?: string | null;
						/** ID of the member {{rosteredShift.rostered | lower}} for the shift */
						member_id?: string | null;
						/** Full name of the member {{rosteredShift.rostered | lower}} for the shift */
						member_full_name?: string | null;
						/** Time after which shift swap is not allowed */
						shift_swap_cutoff_time?: string | null;
						/** Type of the shift */
						type?: string | null;
						/** ID of the work type for the shift */
						work_type_id?: string | null;
						/** Name of the work type for the shift */
						work_type_name?: string | null;
						/** ID of the role assigned to the shift */
						role_id?: string | null;
						/** Name of the role assigned to the shift */
						role_name?: string | null;
						/** IDs of the certifications (licences) required for the shift */
						certification_ids?: Array<string> | null;
						/** Details of the shift swap */
						shift_swap?: {
							/** ID of the shift swap */
							id?: string | null;
							/** ID of the requesting shift */
							requesting_shift_id?: string | null;
							/** ID of the receiving shift */
							receiving_shift_id?: string | null;
							/** Status of the shift swap */
							status?: string | null;
							/** Notes for the shift swap */
							requesting_notes?: string | null;
						} | null;
						/** Breaks during the shift */
						breaks?: Array<{
							/** Start time of the break */
							start_time?: string | null;
							/** End time of the break */
							end_time?: string | null;
						}> | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosteredShifts.listByRoles':
		| {
				data?: {
					items?: Array<{
						/** ID of the role */
						id?: string | null;
						/** Name of the role */
						name?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rosteredShifts.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'salesData.create':
		| {
				data?: {
					items?: Array<{
						/** ID of the work site the sales data record belongs to */
						work_site_id?: string | null;
						/** Start time of the sales data record */
						start_time?: string | null;
						/** Type of the sales data record */
						type?: string | null;
						/** Sales amount for the record */
						sales_amount?: number | null;
						/** Transaction ID supplied for an actual sales record. Always `null` for forecast records */
						transaction_id?: string | null;
						/** Name of the sales category the record belongs to. Defaults to `Gross Sales` when not supplied */
						category_name?: string | null;
					}> | null;
					/** Current page index */
					page_index?: number | null;
					/** Number of items per page */
					item_per_page?: number | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'salesData.list':
		| {
				data?: {
					items?: Array<Record<string, EmploymentheroJsonValue>> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'surveyTemplate.create':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'surveyTemplate.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'surveyTemplate.get':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					name?: EmploymentheroJsonValue | null;
					system?: EmploymentheroJsonValue | null;
					created_at?: EmploymentheroJsonValue | null;
					updated_at?: EmploymentheroJsonValue | null;
					/** The questions of the survey template, in display order. */
					questions?: Array<{
						/** Unique identifier for the question. */
						id?: string | null;
						/** The question text. */
						text?: string | null;
						/** The type of the question. */
						type?: string | null;
						/** The position of the question in the template. */
						order?: number | null;
						/** The choices for a `single_choice` question, in display order. `null` for `text` questions. */
						choices?: Array<{
							/** Unique identifier for the choice. */
							id?: string | null;
							/** The text of the choice. */
							value?: string | null;
						}> | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'surveyTemplate.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the survey template. */
						id?: string | null;
						/** The name of the survey template. */
						name?: string | null;
						/** Whether this is a system template. System templates cannot be updated or deleted. */
						system?: boolean | null;
						/** The date and time the survey template was created, in RFC 3339 format (UTC). */
						created_at?: string | null;
						/** The date and time the survey template was last updated, in RFC 3339 format (UTC). */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'surveyTemplate.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'talentAssessment.create':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					employee_id?: EmploymentheroJsonValue | null;
					reviewer_id?: EmploymentheroJsonValue | null;
					reviewer_name?: EmploymentheroJsonValue | null;
					performance_rating?: EmploymentheroJsonValue | null;
					potential_rating?: EmploymentheroJsonValue | null;
					category?: EmploymentheroJsonValue | null;
					scores_visible_to_employee?: EmploymentheroJsonValue | null;
					comment_visible_to_employee?: EmploymentheroJsonValue | null;
					manager_comment?: EmploymentheroJsonValue | null;
					assessed_at?: EmploymentheroJsonValue | null;
					updated_at?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'talentAssessment.list':
		| {
				data?: {
					items?: Array<{
						/** The UUID of the employee being assessed. */
						employee_id?: string | null;
						/** The UUID of the employee who submitted the assessment. */
						reviewer_id?: string | null;
						/** The full name of the reviewer, as recorded when the assessment was submitted. */
						reviewer_name?: string | null;
						/** The performance rating, from 1 to 3. A rating of 3 is the highest. */
						performance_rating?: number | null;
						/** The potential rating, from 1 to 3. A rating of 3 is the highest. */
						potential_rating?: number | null;
						/** The 9-box talent category for the combination of performance and potential ratings. Null when either rating is 0. */
						category?: string | null;
						/** Whether the employee can see the ratings. */
						scores_visible_to_employee?: boolean | null;
						/** Whether the employee can see the manager comment. */
						comment_visible_to_employee?: boolean | null;
						/** The comment from the reviewer. Null when there is no comment. */
						manager_comment?: string | null;
						/** The date and time the assessment was made in RFC 3339 format. */
						assessed_at?: string | null;
						/** The date and time the assessment was last updated in RFC 3339 format. */
						updated_at?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'talentAssessment.listByTalentAssessment':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'talentAssessment.listByTalentAssessments':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the talent assessment. */
						id?: string | null;
						employee_id?: EmploymentheroJsonValue | null;
						reviewer_id?: EmploymentheroJsonValue | null;
						reviewer_name?: EmploymentheroJsonValue | null;
						performance_rating?: EmploymentheroJsonValue | null;
						potential_rating?: EmploymentheroJsonValue | null;
						category?: EmploymentheroJsonValue | null;
						scores_visible_to_employee?: EmploymentheroJsonValue | null;
						comment_visible_to_employee?: EmploymentheroJsonValue | null;
						manager_comment?: EmploymentheroJsonValue | null;
						assessed_at?: EmploymentheroJsonValue | null;
						updated_at?: EmploymentheroJsonValue | null;
						/** The date and time the manager comment was last updated. This value is not tracked yet, so it is always null. */
						comment_updated_at?: string | null;
						/** The performance rating from the assessment made immediately before this one. Null for the first assessment. */
						previous_performance_rating?: number | null;
						/** The potential rating from the assessment made immediately before this one. Null for the first assessment. */
						previous_potential_rating?: number | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'talentAssessment.update':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					employee_id?: EmploymentheroJsonValue | null;
					reviewer_id?: EmploymentheroJsonValue | null;
					reviewer_name?: EmploymentheroJsonValue | null;
					performance_rating?: EmploymentheroJsonValue | null;
					potential_rating?: EmploymentheroJsonValue | null;
					category?: EmploymentheroJsonValue | null;
					scores_visible_to_employee?: EmploymentheroJsonValue | null;
					comment_visible_to_employee?: EmploymentheroJsonValue | null;
					manager_comment?: EmploymentheroJsonValue | null;
					assessed_at?: EmploymentheroJsonValue | null;
					updated_at?: EmploymentheroJsonValue | null;
					comment_updated_at?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the object. */
						id?: string | null;
						/** The name of the team to retrieve */
						name?: string | null;
						/** The status of your team */
						status?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.listByEmployees':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the object. */
						id?: string | null;
						/** The account name of employee */
						account_email?: string | null;
						/** The title of employee */
						title?: string | null;
						/** The role of employee */
						role?: string | null;
						/** The first name of employee */
						first_name?: string | null;
						/** The last name of employee */
						last_name?: string | null;
						/** The middle name of employee */
						middle_name?: string | null;
						/** The address of employee */
						address?: string | null;
						/** The avatar url of employee */
						avatar_url?: string | null;
						/** The preferred name of the employee */
						known_as?: string | null;
						/** The job title of the employee */
						job_title?: string | null;
						/** The gender of the employee */
						gender?: string | null;
						/** The country of the employee */
						country?: string | null;
						/** The date of birth of employee */
						date_of_birth?: string | null;
						/** The marital status of employee */
						marital_status?: string | null;
						/** The personal email of employee */
						personal_email?: string | null;
						/** The personal mobile number of employee */
						personal_mobile_number?: string | null;
						/** The home phone of employee */
						home_phone?: string | null;
						/** The employing entity of employee */
						employing_entity?: string | null;
						/** The code of employee */
						code?: string | null;
						/** The location of employee */
						location?: string | null;
						/** The company email of employee */
						company_email?: string | null;
						/** The company mobile of employee */
						company_mobile?: string | null;
						/** The company landline of employee */
						company_landline?: string | null;
						/** The start date of employee */
						start_date?: string | null;
						/** The termination day of employee */
						termination_date?: string | null;
						/** The teams of employee<Callout type="info" title="Note">This field corresponds to 'Groups' in the Employment Hero UI.</Callout> */
						teams?: Array<{
							id?: string | null;
							name?: string | null;
						}> | null;
						/** The primary cost centre of employee */
						primary_cost_centre?: {
							id?: string | null;
							name?: string | null;
						} | null;
						/** The secondary cost centre of employee */
						secondary_cost_centres?: Array<{
							id?: string | null;
							name?: string | null;
						}> | null;
						/** The primary manager of employee */
						primary_manager?: {
							id?: string | null;
							name?: string | null;
						} | null;
						/** The external id of employee (ID of payroll system) */
						external_id?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					total_items?: EmploymentheroJsonValue | null;
					total_pages?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.approve':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.bulkApprove':
		| {
				data?: {
					/** Array of successfully approved timesheet entry objects. */
					items?: Array<{
						id?: string | null;
						date?: string | null;
						start_time?: string | null;
						end_time?: string | null;
						status?: string | null;
						units?: number | null;
						unit_type?: string | null;
						break_units?: number | null;
						breaks?: Array<{
							start_time?: string | null;
							end_time?: string | null;
							paid?: boolean | null;
						}> | null;
						reason?: string | null;
						comment?: string | null;
						time?: number | null;
						cost_centre?: {
							id?: string | null;
							name?: string | null;
						} | null;
						work_site_id?: string | null;
						work_site_name?: string | null;
						position_id?: string | null;
						position_name?: string | null;
					}> | null;
					/** Summary counts for the bulk approve operation. */
					summary?: {
						total_approved?: number | null;
						total_failed?: number | null;
					} | null;
					/** Array of per-entry error objects for entries that could not be approved. */
					errors?: Array<{
						id?: string | null;
						errors?: Array<string> | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.bulkDecline':
		| {
				data?: {
					/** Array of successfully declined timesheet entry objects. */
					items?: Array<{
						id?: string | null;
						date?: string | null;
						start_time?: string | null;
						end_time?: string | null;
						status?: string | null;
						units?: number | null;
						unit_type?: string | null;
						break_units?: number | null;
						breaks?: Array<{
							start_time?: string | null;
							end_time?: string | null;
							paid?: boolean | null;
						}> | null;
						reason?: string | null;
						comment?: string | null;
						time?: number | null;
						cost_centre?: {
							id?: string | null;
							name?: string | null;
						} | null;
						work_site_id?: string | null;
						work_site_name?: string | null;
						position_id?: string | null;
						position_name?: string | null;
					}> | null;
					/** Summary counts for the bulk decline operation. */
					summary?: {
						total_declined?: number | null;
						total_failed?: number | null;
					} | null;
					/** Array of per-entry error objects for entries that could not be declined. */
					errors?: Array<{
						id?: string | null;
						errors?: Array<string> | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.create':
		| {
				data?: {
					items?: Array<Record<string, EmploymentheroJsonValue>> | null;
					/** Summary of the timesheet entries creation */
					summary?: {
						/** The total number of timesheet entries created */
						total_created?: number | null;
						/** The total number of timesheet entries failed to create */
						total_failed?: number | null;
					} | null;
					/** Array of failed timesheet entries with error details */
					errors?: Array<Record<string, EmploymentheroJsonValue>> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.decline':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'timesheets.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the object. */
						id?: string | null;
						/** The ID of the employee the timesheet belongs to. */
						employee_id?: string | null;
						/** The full name of the employee the timesheet belongs to. Null when the employee cannot be found. This field is rolled out gradually and may not yet appear for every organisation. */
						employee_name?: string | null;
						/** The date of your employee timesheet object. */
						date?: string | null;
						/** The start time of timesheet. */
						start_time?: string | null;
						/** The end time of timesheet. */
						end_time?: string | null;
						/** The status of timesheet */
						status?: string | null;
						/** The number of productive working hours for this timesheet record. This represents actual work time and excludes any break periods. */
						units?: number | null;
						/** The unit type for this timesheet */
						unit_type?: string | null;
						/** The total number of break hours for this timesheet record */
						break_units?: number | null;
						/** Array of break objects containing `start_time`, `end_time`, and `paid` for each break */
						breaks?: Array<{
							start_time?: string | null;
							end_time?: string | null;
							paid?: boolean | null;
						}> | null;
						/** The reason of timesheet. */
						reason?: string | null;
						/** The comment of timesheet */
						comment?: string | null;
						/** The time of timesheet (milliseconds), if `start_time` is empty or `end_time` is empty then this field will have the value */
						time?: number | null;
						/** The cost centre associated with the timesheet */
						cost_centre?: {
							/** Unique identifier for the cost centre */
							id?: string | null;
							/** The name of the cost centre */
							name?: string | null;
						} | null;
						/** ID of the work site associated with the timesheet */
						work_site_id?: string | null;
						/** Name of the work site associated with the timesheet */
						work_site_name?: string | null;
						/** ID of the position associated with the timesheet */
						position_id?: string | null;
						/** Name of the position associated with the timesheet */
						position_name?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.listByTimesheetEntries':
		| {
				/** The page of timesheet entries and its pagination details. */
				data?: {
					/** The timesheet entries on this page, ordered by date. */
					items?: Array<{
						/** The ID of the timesheet entry. */
						id?: string | null;
						/** The ID of the employee the timesheet entry belongs to. */
						employee_id?: string | null;
						/** The date of the timesheet entry, returned as an ISO-8601 timestamp at midnight with a `+00:00` offset. */
						date?: string | null;
						/** The start time of the timesheet entry. */
						start_time?: string | null;
						/** The end time of the timesheet entry. */
						end_time?: string | null;
						/** The approval status of the timesheet entry. */
						status?: string | null;
						/** The units recorded for the timesheet entry. The value is in hours when `unit_type` is `hours`, and a count when `unit_type` is `units`. */
						units?: number | null;
						/** The unit type of the timesheet entry. */
						unit_type?: string | null;
						/** The hours worked for the timesheet entry. Null when `unit_type` is `units`. */
						total_hours?: number | null;
						/** The total length of the breaks in hours. */
						break_units?: number | null;
						/** The breaks recorded for the timesheet entry. */
						breaks?: Array<{
							/** The start time of the break. */
							start_time?: string | null;
							/** The end time of the break. */
							end_time?: string | null;
							/** Whether the break is paid. */
							paid?: boolean | null;
						}> | null;
						/** The reason recorded for the timesheet entry. */
						reason?: string | null;
						/** The comment recorded for the timesheet entry. */
						comment?: string | null;
						/** The duration of the timesheet entry in seconds, calculated as `units` multiplied by 3600. */
						time?: number | null;
						/** The cost centre the timesheet entry is recorded against. */
						cost_centre?: {
							/** The ID of the cost centre. */
							id?: string | null;
							/** The name of the cost centre. */
							name?: string | null;
						} | null;
						/** The ID of the work site of the position the timesheet entry is recorded against. */
						work_site_id?: string | null;
						/** The name of the work site of the position the timesheet entry is recorded against. */
						work_site_name?: string | null;
						/** The ID of the position the timesheet entry is recorded against. */
						position_id?: string | null;
						/** The name of the position the timesheet entry is recorded against. */
						position_name?: string | null;
						/** The ID of the work type of the timesheet entry. */
						work_type_id?: string | null;
						/** The name of the work type of the timesheet entry. */
						work_type_name?: string | null;
						/** The ID of the classification of the timesheet entry. */
						classification_id?: string | null;
						/** The name of the classification of the timesheet entry. */
						classification_name?: string | null;
						/** The shift conditions attached to the timesheet entry. */
						shift_condition?: Array<{
							/** The ID of the shift condition. */
							id?: string | null;
							/** The name of the shift condition. */
							name?: string | null;
						}> | null;
					}> | null;
					/** Number of timesheet entries per page. */
					item_per_page?: number | null;
					/** Current page number. */
					page_index?: number | null;
					/** Total number of timesheet entries in the date range across all pages. */
					total_items?: number | null;
					/** Total number of pages. */
					total_pages?: number | null;
					/** Same value as `total_items`. */
					total_count?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timesheets.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'unavailability.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'unavailability.list':
		| {
				data?: {
					items?: Array<{
						/** ID of the unavailability */
						id?: string | null;
						/** ID of the member being unavailable */
						member_id?: string | null;
						/** Reason for the unavailability */
						description?: string | null;
						/** `true` if the person is unavailable for the whole day. If `false`, the unavailable time range will be specified by `start_time_a_day` and `end_time_a_day`. */
						all_day?: boolean | null;
						/** The start date of the unavailability in ISO-8601 format (inclusive) */
						start_date?: string | null;
						/** The end date of the unavailable in ISO-8601 format (inclusive) */
						end_date?: string | null;
						/** The time within a day (in `HH:mm` format) when the person unavailability begins. Before this time, the person is considered available. If `start_time_a_day` is `06:00`, that person is considered available from `00:00` to `05:59`. If `all_day` is `true`, this field will be `null`. */
						start_time_a_day?: string | null;
						/** The time within a day (in `HH:mm` format) when the person unavailability ends. After this time, the person is considered available. If `end_time_a_day` is `18:00`, that person is considered available from `18:01` to `23:59`. If `all_day` is `true`, this field will be `null`. */
						end_time_a_day?: string | null;
						/** If `null`, it represents a single-day unavailability, so `start_date` and `end_date` are the same. If present, this specifies which days in the date range is unavailable. For example: With `2024-01-01` (Monday) and `2024-01-08` as `start_date` and `end_date` respectively, a recurring pattern… */
						recurring_pattern?: EmploymentheroJsonValue | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'userInfo.list':
		| {
				data?: {
					/** Unique identifier of the authenticated user. */
					id?: string | null;
					/** The active memberships the authenticated user holds across organisations. */
					memberships?: Array<{
						/** Unique identifier of the membership (employee). */
						member_id?: string | null;
						/** Unique identifier of the organisation of the membership. */
						organisation_id?: string | null;
						/** The name of the organisation of the membership. */
						organisation_name?: string | null;
						/** The role of the user in the organisation, e.g. owner. */
						role?: string | null;
						/** The email address of the user. */
						email?: string | null;
						/** The name of the member in the organisation. */
						name?: string | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workLocations.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the work location. */
						id?: string | null;
						/** Name of the work location. */
						name?: string | null;
						/** Country code for the work location (ISO-3166 alpha-2 format, e.g., `AU`, `SG`). */
						country?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workSites.create':
		| {
				data?: {
					/** Unique identifier for the object. */
					id?: string | null;
					/** The name of the work site. */
					name?: string | null;
					/** The address of the work site. */
					address?: {
						/** The first line of the address. */
						line_1?: string | null;
						/** The second line of the address. */
						line_2?: string | null;
						/** The third line of the address. */
						line_3?: string | null;
						/** The country of the address. */
						country?: string | null;
						/** The postcode of the address. */
						postcode?: string | null;
						/** The city of the address. */
						city?: string | null;
						/** The state of the address. */
						state?: string | null;
						/** The suburb of the address. */
						suburb?: string | null;
						/** The geolocation of the address. */
						geolocation?: {
							/** The latitude of the address. */
							latitude?: number | null;
							/** The longitude of the address. */
							longitude?: number | null;
						} | null;
					} | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workSites.disable':
		| {
				data?: {
					id?: EmploymentheroJsonValue | null;
					name?: EmploymentheroJsonValue | null;
					/** The status of the work site. */
					status?: string | null;
					address?: EmploymentheroJsonValue | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workSites.enable':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workSites.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the work site. */
						id?: string | null;
						/** The name of the work site. */
						name?: string | null;
						/** The status of the work site. */
						status?: string | null;
						/** The number of roster positions at this work site. */
						roster_positions_count?: number | null;
						/** Array of HR positions at this work site. */
						hr_positions?: Array<{
							/** Unique identifier for the HR position. */
							id?: string | null;
							/** The status of the HR position. */
							status?: string | null;
							/** The HR position title details. */
							hr_position_title?: {
								/** Unique identifier for the HR position title. */
								id?: string | null;
								/** The name of the HR position title. */
								name?: string | null;
							} | null;
							/** The number of roster positions for this HR position. */
							roster_positions_count?: number | null;
							/** The cost centre associated with this HR position. */
							cost_centre?: {
								/** Unique identifier for the cost centre. */
								id?: string | null;
								/** The name of the cost centre. */
								name?: string | null;
							} | null;
							/** The color associated with this HR position. */
							color?: string | null;
							/** The team assign mode of this HR position */
							team_assign_mode?: string | null;
							/** Array of unique identifiers for members assigned to this HR position. */
							member_ids?: Array<string> | null;
							/** Array of unique identifiers for teams assigned to this HR position.<Callout type="info" title="Note">This field corresponds to 'Groups' in the Employment Hero UI.</Callout> */
							team_ids?: Array<string> | null;
							/** Array of active roster positions assigned to this HR position. */
							roster_positions?: Array<{
								/** Unique identifier for the roster position. */
								id?: string | null;
								/** Unique identifier for the member assigned to this roster position. */
								member_id?: string | null;
								/** The full name of the member assigned to this roster position. Null when the member cannot be found. This field is rolled out gradually and may not yet appear for every organisation. */
								member_name?: string | null;
							}> | null;
						}> | null;
						/** The address of the work site. */
						address?: {
							/** The type of address. */
							address_type?: string | null;
							/** The first line of the address. */
							line_1?: string | null;
							/** The second line of the address. */
							line_2?: string | null;
							/** The third line of the address. */
							line_3?: string | null;
							/** The block number of the address. */
							block_number?: string | null;
							/** The level number of the address. */
							level_number?: string | null;
							/** The unit number of the address. */
							unit_number?: string | null;
							/** The city of the address. */
							city?: string | null;
							/** The postcode of the address. */
							postcode?: string | null;
							/** The state of the address. */
							state?: string | null;
							/** The suburb of the address. */
							suburb?: string | null;
							/** The country of the address. */
							country?: string | null;
							/** Whether the address is residential. */
							is_residential?: boolean | null;
							/** The street name of the address. */
							street_name?: string | null;
						} | null;
						/** Array of departments at this work site. Each entry contains workforce visibility information. */
						departments?: Array<{
							/** Unique identifier for the department. */
							id?: string | null;
							/** The name of the department. */
							name?: string | null;
							/** The number of assignments for this department. */
							assignment_count?: number | null;
							/** Notification settings for this department. */
							notification_settings?: {
								/** The check-in time for notifications. */
								check_in_time?: string | null;
								/** The check-out time for notifications. */
								check_out_time?: string | null;
								/** Array of days of the week for notifications. */
								days_of_week?: Array<string> | null;
							} | null;
						}> | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workSites.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workType.list':
		| {
				data?: {
					items?: Array<{
						/** Unique identifier for the work type. */
						id?: string | null;
						/** Name of the work type. */
						name?: string | null;
						/** External identifier for the work type in the payroll system. */
						external_id?: string | null;
						/** Indicates whether the work type is enabled. */
						enable?: boolean | null;
						/** The category type this work type maps to in the payroll system. */
						mapping_type?: string | null;
						/** Name of the associated pay category in the payroll system. */
						pay_category_name?: string | null;
						/** Name of the associated leave category in the payroll system. */
						leave_category_name?: string | null;
						/** The unit of measurement for the rate (e.g., "hour", "day"). */
						rate_unit?: string | null;
						/** Comma-separated list of employment types this work type applies to. */
						employment_types?: string | null;
					}> | null;
					page_index?: EmploymentheroJsonValue | null;
					item_per_page?: EmploymentheroJsonValue | null;
					/** Total items */
					total_items?: number | null;
					/** Total pages */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workplaceIncident.close':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'workplaceIncident.create':
		| {
				data?: {
					/** Unique identifier for the workplace incident. */
					id?: string | null;
					/** Category of the incident. AU organisations support all values except "Harassment" and "Sexual harassment". UK organisations support all values except "Psychosocial hazard". */
					incident_type?: string | null;
					/** Date and time the incident occurred. */
					date_and_time?: string | null;
					/** Full name of the person who submitted the incident report. Returns "Anonymous" when the incident was submitted anonymously. */
					submitter_name?: string | null;
					/** Full name of the affected person. */
					name?: string | null;
					/** Location where the incident occurred. */
					location?: string | null;
					/** Current status of the incident. */
					approval_status?: string | null;
					/** Full name of the member who last edited the incident. */
					last_editor?: string | null;
					/** Timestamp of the most recent edit. */
					last_edited_at?: string | null;
					/** Timestamp when the incident report was created. */
					created_at?: string | null;
					/** Full name of the member who closed the incident. */
					closed_by?: string | null;
					/** Timestamp when the incident was closed. */
					closed_at?: string | null;
					/** Whether the incident was submitted anonymously. */
					is_anonymous?: boolean | null;
					/** Indicates who raised the incident. Null when the incident is anonymous. */
					raised_by?: string | null;
					/** Whether the affected person is an internal employee, internal contractor, or external person. */
					affected_person_type?: string | null;
					/** UUID of the affected member. Null when the affected person is external. */
					member_id?: string | null;
					/** The full name of the affected member. Null when the affected person is external. Also null when the member cannot be found. This field is rolled out gradually and may not yet appear for every organisation. */
					member_name?: string | null;
					/** Phone number of the affected person. */
					phone_number?: string | null;
					/** Job position of the affected person. */
					position?: string | null;
					/** Date of birth of the affected person (YYYY-MM-DD). */
					date_of_birth?: string | null;
					/** Home address of the affected person. */
					worker_address?: string | null;
					/** Name of the affected person's manager. */
					manager?: string | null;
					/** Street address where the incident occurred. */
					incident_address?: string | null;
					/** State or territory where the incident occurred. */
					state?: string | null;
					/** Detailed description of the incident. */
					description?: string | null;
					/** Outcome or consequence of the incident. */
					outcome?: string | null;
					/** Nature of injury sustained. */
					nature_of_injury?: string | null;
					/** Body parts affected by the injury. */
					injured_body_parts?: string | null;
					/** Additional description of the injury. */
					injury_description?: string | null;
					/** Whether the affected person received medical treatment. */
					has_treatment?: boolean | null;
					/** Location where treatment was received. */
					treatment_location?: string | null;
					/** Name of the medical treatment provider. */
					treatment_provider?: string | null;
					/** Short-lived presigned download URLs for attached files. Do not cache — re-fetch on each request. */
					file_urls?: Array<{
						/** Presigned download URL for the file. */
						url?: string | null;
						/** Original file name. */
						file_name?: string | null;
					}> | null;
					/** Title of the Worksafe Authority reviewer. */
					wsa_title?: string | null;
					/** First name of the Worksafe Authority reviewer. */
					wsa_first_name?: string | null;
					/** Last name of the Worksafe Authority reviewer. */
					wsa_last_name?: string | null;
					/** Position of the Worksafe Authority reviewer. */
					wsa_position?: string | null;
					/** Contact number of the Worksafe Authority reviewer. */
					wsa_contact_number?: string | null;
					/** Email address of the Worksafe Authority reviewer. */
					wsa_email?: string | null;
					/** Whether the incident was deemed notifiable to the Worksafe Authority. */
					notifiable_incident?: boolean | null;
					/** Short-term actions taken to prevent recurrence. Required when notifiable_incident is true. */
					short_term_recurrence_prevention?: string | null;
					/** Long-term actions planned to prevent recurrence. */
					long_term_recurrence_prevention?: string | null;
					/** Display hints for the caller. Not a server-side access control gate. */
					permissions?: {
						/** Hint indicating whether the caller should display PII fields for the affected person. */
						show_affected_person_details?: boolean | null;
					} | null;
					/** Witnesses to the incident. */
					witnesses?: Array<{
						/** Full name of the witness. */
						name?: string | null;
						/** Contact details for the witness. */
						contact_details?: string | null;
					}> | null;
					/** Answers to organisation-defined custom fields. */
					custom_field_answers?: Array<{
						/** ID of the custom field. */
						custom_field_id?: string | null;
						/** Display name of the custom field. */
						custom_field_name?: string | null;
						/** Raw answer value. */
						value?: string | null;
						/** Formatted answer value for display. */
						display_value?: string | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workplaceIncident.delete':
		| Record<string, EmploymentheroJsonValue>
		| { ok: true; status: number; body?: unknown };
	'workplaceIncident.get':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workplaceIncident.list':
		| {
				/** Paginated list of workplace incidents. */
				data?: {
					/** Array of incident summary objects. */
					items?: Array<{
						/** Unique identifier for the workplace incident. */
						id?: string | null;
						/** Category of the incident. AU organisations support all values except "Harassment" and "Sexual harassment". UK organisations support all values except "Psychosocial hazard". */
						incident_type?: string | null;
						/** Date and time the incident occurred. */
						date_and_time?: string | null;
						/** Full name of the person who submitted the incident report. Returns "Anonymous" when the incident was submitted anonymously. */
						submitter_name?: string | null;
						/** Full name of the affected person. */
						name?: string | null;
						/** Location where the incident occurred. */
						location?: string | null;
						/** Current status of the incident. */
						approval_status?: string | null;
						/** Full name of the member who last edited the incident. */
						last_editor?: string | null;
						/** Timestamp of the most recent edit. */
						last_edited_at?: string | null;
						/** Timestamp when the incident report was created. */
						created_at?: string | null;
						/** Full name of the member who closed the incident. */
						closed_by?: string | null;
						/** Timestamp when the incident was closed. */
						closed_at?: string | null;
						/** Whether the incident was submitted anonymously. */
						is_anonymous?: boolean | null;
						/** Indicates who raised the incident. Null when the incident is anonymous. */
						raised_by?: string | null;
					}> | null;
					/** Current page number. */
					page_index?: number | null;
					/** Total number of matching incidents. */
					total_items?: number | null;
					/** Total number of pages. */
					total_pages?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workplaceIncident.update':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workplaceIncident.updateReview':
		| {
				data?: Record<string, EmploymentheroJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
