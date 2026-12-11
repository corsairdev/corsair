// Generated from Factorial's OpenAPI spec (https://api.factorialhr.com/oas/?version=2026-10-01,
// fetched 2026-12-11); factorial-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type FactorialJsonValue =
	| null
	| boolean
	| number
	| string
	| FactorialJsonValue[]
	| { [key: string]: FactorialJsonValue | undefined };

export const FACTORIAL_OPERATION_IDS = [
	'absences.get',
	'absences.list',
	'accountingSettings.get',
	'accountingSettings.list',
	'accountingSettings.upsert',
	'accounts.create',
	'accounts.get',
	'accounts.list',
	'accounts.update',
	'additionalCompensations.create',
	'additionalCompensations.delete',
	'additionalCompensations.get',
	'additionalCompensations.list',
	'additionalCompensations.update',
	'agreements.bulkInitiate',
	'agreements.get',
	'agreements.initiate',
	'agreements.list',
	'allowanceIncidences.create',
	'allowanceIncidences.delete',
	'allowanceIncidences.get',
	'allowanceIncidences.list',
	'allowanceIncidences.update',
	'allowanceStats.get',
	'allowanceStats.list',
	'allowances.create',
	'allowances.delete',
	'allowances.deleteWithAltAllowance',
	'allowances.get',
	'allowances.list',
	'allowances.update',
	'answers.create',
	'answers.get',
	'answers.list',
	'applicationPhases.get',
	'applicationPhases.list',
	'applications.apply',
	'applications.create',
	'applications.delete',
	'applications.get',
	'applications.list',
	'applications.moveToPhase',
	'applications.update',
	'assetCategories.get',
	'assetCategories.list',
	'bankAccounts.createManual',
	'bankAccounts.get',
	'bankAccounts.list',
	'blockedPeriods.create',
	'blockedPeriods.delete',
	'blockedPeriods.get',
	'blockedPeriods.list',
	'blockedPeriods.update',
	'breakConfigurations.create',
	'breakConfigurations.get',
	'breakConfigurations.list',
	'breakConfigurations.update',
	'budgetOptions.get',
	'budgetOptions.list',
	'budgetStrategies.create',
	'budgetStrategies.delete',
	'budgetStrategies.get',
	'budgetStrategies.list',
	'budgetStrategies.update',
	'candidateSources.get',
	'candidateSources.list',
	'candidates.create',
	'candidates.delete',
	'candidates.get',
	'candidates.list',
	'candidates.update',
	'cardPayments.get',
	'cardPayments.list',
	'categories.get',
	'categories.list',
	'codes.create',
	'codes.delete',
	'codes.list',
	'codes.update',
	'comments.create',
	'comments.delete',
	'comments.get',
	'comments.list',
	'comments.update',
	'companyEmployeeScoreScales.get',
	'companyEmployeeScoreScales.list',
	'companyEmployeeScoreScales.set',
	'companyHolidays.get',
	'companyHolidays.list',
	'compensations.create',
	'compensations.delete',
	'compensations.get',
	'compensations.list',
	'compensations.update',
	'concepts.create',
	'concepts.get',
	'concepts.list',
	'concepts.update',
	'contacts.create',
	'contacts.get',
	'contacts.list',
	'contacts.update',
	'contractActivityPeriods.list',
	'contractChanges.get',
	'contractChanges.list',
	'contractTemplates.get',
	'contractTemplates.list',
	'contractVersionHistories.get',
	'contractVersionHistories.list',
	'contractVersionMetaData.list',
	'contractVersions.create',
	'contractVersions.delete',
	'contractVersions.get',
	'contractVersions.list',
	'contractVersions.update',
	'contracts.get',
	'contracts.list',
	'costCenterMemberships.bulkCreateUpdate',
	'costCenterMemberships.list',
	'costCenters.create',
	'costCenters.delete',
	'costCenters.edit',
	'costCenters.get',
	'costCenters.list',
	'credentials.list',
	'customResourcesValues.create',
	'customResourcesValues.get',
	'customResourcesValues.list',
	'cycles.get',
	'cycles.list',
	'dayConfigurations.bulkCud',
	'dayConfigurations.get',
	'dayConfigurations.list',
	'documents.delete',
	'documents.get',
	'documents.list',
	'documents.moveToTrashBin',
	'documents.restoreFromTrashBin',
	'documents.update',
	'editTimesheetRequests.create',
	'editTimesheetRequests.delete',
	'editTimesheetRequests.get',
	'editTimesheetRequests.list',
	'editTimesheetRequests.update',
	'employeeScoreScales.get',
	'employeeScoreScales.list',
	'employees.createWithContract',
	'employees.get',
	'employees.invite',
	'employees.list',
	'employees.setRegularAccessStartDate',
	'employees.terminate',
	'employees.unterminate',
	'employees.update',
	'employeesCompensations.create',
	'employeesCompensations.delete',
	'employeesCompensations.get',
	'employeesCompensations.list',
	'employeesCompensations.update',
	'estimatedTimes.list',
	'evaluationForms.get',
	'evaluationForms.list',
	'evaluationForms.saveAsTemplate',
	'expensables.bulkSetToPaid',
	'expensables.get',
	'expensables.list',
	'expensables.updateReimbursableAmount',
	'expenseRecords.get',
	'expenseRecords.list',
	'expenses.get',
	'expenses.list',
	'exportableExpenses.list',
	'familySituations.create',
	'familySituations.list',
	'familySituations.update',
	'feedbacks.create',
	'feedbacks.delete',
	'feedbacks.get',
	'feedbacks.list',
	'feedbacks.update',
	'fields.create',
	'fields.delete',
	'fields.get',
	'fields.list',
	'financialDocuments.get',
	'financialDocuments.list',
	'financialDocuments.update',
	'folders.create',
	'folders.get',
	'folders.list',
	'folders.update',
	'frenchContractTypes.get',
	'frenchContractTypes.list',
	'frenchLeaveDayCounts.list',
	'germanContractTypes.get',
	'germanContractTypes.list',
	'germanEmployeeData.create',
	'germanEmployeeData.get',
	'germanEmployeeData.list',
	'germanEmployeeData.update',
	'groups.archive',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.update',
	'hiringStages.get',
	'hiringStages.list',
	'identifiers.create',
	'identifiers.delete',
	'identifiers.get',
	'identifiers.list',
	'identifiers.update',
	'imputableProjects.get',
	'imputableProjects.list',
	'incidences.get',
	'incidences.list',
	'incidences.update',
	'installationSettings.list',
	'installations.create',
	'itAssetModels.create',
	'itAssetModels.get',
	'itAssetModels.list',
	'itAssetModels.update',
	'itAssets.create',
	'itAssets.delete',
	'itAssets.get',
	'itAssets.list',
	'itAssets.update',
	'jobPostings.create',
	'jobPostings.delete',
	'jobPostings.duplicate',
	'jobPostings.get',
	'jobPostings.list',
	'jobPostings.update',
	'journalEntries.create',
	'journalEntries.get',
	'journalEntries.list',
	'journalLines.get',
	'journalLines.list',
	'leaveTypes.create',
	'leaveTypes.get',
	'leaveTypes.list',
	'leaveTypes.update',
	'leaves.approve',
	'leaves.approveAll',
	'leaves.bulkDelete',
	'leaves.create',
	'leaves.delete',
	'leaves.get',
	'leaves.list',
	'leaves.reject',
	'leaves.update',
	'ledgerAccountResources.get',
	'ledgerAccountResources.list',
	'ledgerAccountResources.upsert',
	'legalEntities.create',
	'legalEntities.get',
	'legalEntities.list',
	'legalEntityChanges.create',
	'levels.get',
	'levels.list',
	'locations.create',
	'locations.delete',
	'locations.get',
	'locations.list',
	'locations.update',
	'materializedApprovalsFlows.approveResource',
	'materializedApprovalsFlows.rejectResource',
	'materializedProcesses.create',
	'materializedTemplates.list',
	'memberships.create',
	'memberships.delete',
	'memberships.get',
	'memberships.list',
	'memberships.move',
	'memberships.update',
	'messages.get',
	'messages.list',
	'mileages.get',
	'mileages.list',
	'newHires.get',
	'newHires.list',
	'nodeAttributes.list',
	'openShifts.list',
	'options.create',
	'options.get',
	'options.list',
	'overlapPeriods.create',
	'overlapPeriods.delete',
	'overlapPeriods.get',
	'overlapPeriods.list',
	'overlapPeriods.update',
	'overtimeRequests.approve',
	'overtimeRequests.create',
	'overtimeRequests.delete',
	'overtimeRequests.get',
	'overtimeRequests.list',
	'overtimeRequests.reject',
	'overtimeRequests.update',
	'payrollResults.bulkCreate',
	'payrollResults.get',
	'payrollResults.list',
	'payrollRunEmployeesCompensations.get',
	'payrollRunEmployeesCompensations.list',
	'payrollRuns.get',
	'payrollRuns.list',
	'perDiems.get',
	'perDiems.list',
	'personalChanges.get',
	'personalChanges.list',
	'plannedBreaks.bulkCreate',
	'plannedBreaks.get',
	'plannedBreaks.list',
	'plannedRecords.bulkCreate',
	'plannedRecords.delete',
	'plannedRecords.get',
	'plannedRecords.list',
	'plannedRecords.update',
	'planningVersions.bulkCreate',
	'planningVersions.create',
	'planningVersions.delete',
	'planningVersions.list',
	'planningVersions.update',
	'poFieldValues.get',
	'poFieldValues.list',
	'poLineItems.get',
	'poLineItems.list',
	'poTemplateFieldDefinitions.get',
	'poTemplateFieldDefinitions.list',
	'poTemplateVersions.get',
	'poTemplateVersions.list',
	'poTemplates.get',
	'poTemplates.list',
	'policies.create',
	'policies.delete',
	'policies.get',
	'policies.list',
	'policies.update',
	'policyAssignments.create',
	'policyAssignments.delete',
	'policyAssignments.get',
	'policyAssignments.list',
	'policyAssignments.update',
	'policyPeriods.changeStatus',
	'policyTimelines.list',
	'portugueseContractTypes.get',
	'portugueseContractTypes.list',
	'posts.create',
	'posts.delete',
	'posts.get',
	'posts.list',
	'posts.update',
	'processes.get',
	'processes.list',
	'projectTasks.bulkDestroy',
	'projectTasks.bulkDuplicate',
	'projectTasks.get',
	'projectTasks.list',
	'projectWorkers.bulkAssign',
	'projectWorkers.bulkCreate',
	'projectWorkers.create',
	'projectWorkers.get',
	'projectWorkers.list',
	'projectWorkers.unassign',
	'projects.activate',
	'projects.changeAssignment',
	'projects.changeStatus',
	'projects.close',
	'projects.create',
	'projects.get',
	'projects.list',
	'projects.softDelete',
	'projects.update',
	'purchaseOrders.create',
	'purchaseOrders.get',
	'purchaseOrders.list',
	'purchaseOrders.update',
	'purchaseRequests.get',
	'purchaseRequests.list',
	'questions.create',
	'questions.delete',
	'questions.get',
	'questions.list',
	'questions.update',
	'rates.get',
	'rates.list',
	'referenceContracts.list',
	'rejectionReasons.get',
	'rejectionReasons.list',
	'resourceFields.create',
	'resourceFields.get',
	'resourceFields.list',
	'resources.get',
	'resources.list',
	'reviewEvaluationAnswers.list',
	'reviewEvaluationScores.get',
	'reviewEvaluationScores.list',
	'reviewEvaluations.get',
	'reviewEvaluations.list',
	'reviewEvaluations.replaceReviewer',
	'reviewOwners.bulkCreate',
	'reviewOwners.delete',
	'reviewOwners.list',
	'reviewProcessCustomTemplates.get',
	'reviewProcessCustomTemplates.list',
	'reviewProcessEstimatedTargets.list',
	'reviewProcessTargets.addPeers',
	'reviewProcessTargets.bulkCreate',
	'reviewProcessTargets.delete',
	'reviewProcessTargets.get',
	'reviewProcessTargets.list',
	'reviewProcessTargets.removePeerEvaluations',
	'reviewProcesses.create',
	'reviewProcesses.createFromTemplate',
	'reviewProcesses.delete',
	'reviewProcesses.duplicate',
	'reviewProcesses.get',
	'reviewProcesses.list',
	'reviewProcesses.remindInBulk',
	'reviewProcesses.removeSchedule',
	'reviewProcesses.reopen',
	'reviewProcesses.schedule',
	'reviewProcesses.start',
	'reviewProcesses.stop',
	'reviewProcesses.toggleArchive',
	'reviewProcesses.updateAgreementsConfiguration',
	'reviewProcesses.updateBasicInfo',
	'reviewProcesses.updateCompetenciesAssessmentsConfiguration',
	'reviewProcesses.updateDeadline',
	'reviewProcesses.updateEmployeeScoreConfiguration',
	'reviewProcesses.updateReviewerStrategies',
	'reviewProcesses.updateSchedule',
	'reviewProcesses.updateTargetStrategy',
	'reviewQuestionnaireByStrategies.get',
	'reviewQuestionnaireByStrategies.list',
	'reviewQuestionnaireByStrategies.updateDefaultRatingScale',
	'reviewQuestionnaireByStrategies.updateQuestionnaireForStrategy',
	'reviewVisibilitySettings.list',
	'reviewVisibilitySettings.update',
	'reviews.bulkCreate',
	'reviews.bulkDestroy',
	'reviews.list',
	'roles.get',
	'roles.list',
	'schedules.create',
	'schedules.get',
	'schedules.list',
	'schedules.toggleArchive',
	'schedules.update',
	'schemas.create',
	'schemas.get',
	'schemas.list',
	'sessionAccessMemberships.bulkCreate',
	'sessionAccessMemberships.bulkDestroy',
	'sessionAccessMemberships.get',
	'sessionAccessMemberships.list',
	'sessionAttendances.bulkUpdate',
	'sessionAttendances.get',
	'sessionAttendances.list',
	'sessions.create',
	'sessions.delete',
	'sessions.get',
	'sessions.list',
	'sessions.update',
	'shiftManagementShifts.bulkCreate',
	'shiftManagementShifts.bulkDelete',
	'shiftManagementShifts.create',
	'shiftManagementShifts.delete',
	'shiftManagementShifts.get',
	'shiftManagementShifts.list',
	'shifts.autofill',
	'shifts.breakEnd',
	'shifts.breakStart',
	'shifts.clockIn',
	'shifts.clockOut',
	'shifts.create',
	'shifts.delete',
	'shifts.get',
	'shifts.list',
	'shifts.toggleClock',
	'shifts.update',
	'spanishContractTypes.create',
	'spanishContractTypes.get',
	'spanishContractTypes.list',
	'spanishEducationLevels.create',
	'spanishEducationLevels.get',
	'spanishEducationLevels.list',
	'spanishProfessionalCategories.create',
	'spanishProfessionalCategories.get',
	'spanishProfessionalCategories.list',
	'spanishWorkingDayTypes.create',
	'spanishWorkingDayTypes.get',
	'spanishWorkingDayTypes.list',
	'splitCustomTimeRangeCategories.get',
	'splitCustomTimeRangeCategories.list',
	'subprojects.create',
	'subprojects.delete',
	'subprojects.get',
	'subprojects.list',
	'subprojects.rename',
	'subprojects.update',
	'summaries.get',
	'summaries.list',
	'supplements.create',
	'supplements.delete',
	'supplements.get',
	'supplements.list',
	'supplements.update',
	'syncRuns.create',
	'syncRuns.get',
	'syncRuns.list',
	'syncableStates.get',
	'syncableStates.list',
	'syncableSyncRuns.bulkUpsert',
	'syncableSyncRuns.get',
	'syncableSyncRuns.list',
	'syncableSyncRuns.update',
	'targetManagers.get',
	'targetManagers.list',
	'taskFiles.delete',
	'taskFiles.get',
	'taskFiles.list',
	'tasks.bulkCreate',
	'tasks.bulkDelete',
	'tasks.bulkUpdate',
	'tasks.copy',
	'tasks.create',
	'tasks.createComment',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.update',
	'taxRates.create',
	'taxRates.get',
	'taxRates.list',
	'taxRates.update',
	'taxTypes.create',
	'taxTypes.get',
	'taxTypes.list',
	'taxTypes.update',
	'taxonomies.get',
	'taxonomies.list',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.move',
	'teams.update',
	'terminations.get',
	'terminations.list',
	'timeRecords.bulkDelete',
	'timeRecords.bulkProcess',
	'timeRecords.create',
	'timeRecords.delete',
	'timeRecords.get',
	'timeRecords.list',
	'timeRecords.updateObservations',
	'timeRecords.updateProjectWorker',
	'timeSettingsBreakConfigurations.create',
	'timeSettingsBreakConfigurations.get',
	'timeSettingsBreakConfigurations.list',
	'timeSettingsBreakConfigurations.update',
	'trainingClasses.create',
	'trainingClasses.delete',
	'trainingClasses.get',
	'trainingClasses.list',
	'trainingClasses.update',
	'trainingMemberships.bulkCreate',
	'trainingMemberships.bulkDestroy',
	'trainingMemberships.get',
	'trainingMemberships.list',
	'trainingMemberships.update',
	'trainings.bulkDelete',
	'trainings.bulkUpdateCatalog',
	'trainings.create',
	'trainings.delete',
	'trainings.get',
	'trainings.list',
	'trainings.update',
	'trainings.updateStatus',
	'trainingsCategories.create',
	'trainingsCategories.delete',
	'trainingsCategories.get',
	'trainingsCategories.list',
	'transactions.get',
	'transactions.list',
	'treeNodes.list',
	'types.get',
	'types.list',
	'values.create',
	'values.get',
	'values.list',
	'values.update',
	'webhookSubscriptions.create',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.get',
	'webhookSubscriptions.list',
	'webhookSubscriptions.update',
	'workAreas.archive',
	'workAreas.create',
	'workAreas.get',
	'workAreas.list',
	'workAreas.unarchive',
	'workAreas.update',
	'workedTimes.get',
	'workedTimes.list',
] as const;

export type FactorialOperationId = (typeof FACTORIAL_OPERATION_IDS)[number];

export type FactorialPagedIndexMeta = {
	start_cursor?: string | null;
	end_cursor?: string | null;
	has_previous_page?: boolean | null;
	has_next_page?: boolean | null;
	limit?: number | null;
	total?: number | null;
};

export type FactorialApiPublicCredential = {
	/** company id for all kind of accesses */
	company_id?: string | null;
	/** id of the credential prefixed by the type of credential */
	id?: string | null;
	/** Only for Access Oauth token */
	email?: string | null;
	/** Only for Access Oauth token */
	login_email?: string | null;
	full_name?: string | null;
	/** Only for Access Oauth token */
	first_name?: string | null;
	/** Only for Access Oauth token */
	last_name?: string | null;
	/** Id for hte employee related. Only for Access Oauth token */
	employee_id?: string | null;
	/** Employee role in the Company. Only for Access Oauth token */
	role?: string | null;
	/** Only for Company Oauth or API key */
	gdpr_tos?: boolean | null;
	/** Only for Company Oauth or API key */
	legal_name?: string | null;
	/** Only for Company Oauth or API key */
	locale?: string | null;
	/** Only for Company Oauth or API key */
	logo?: string | null;
	/** Only for Company Oauth or API key */
	name?: string | null;
	/** Only for Company Oauth or API key */
	onboarded_on?: string | null;
	/** Only for Company Oauth or API key */
	subscription_plan?: string | null;
	/** Only for Company Oauth or API key */
	tin?: string | null;
	/** Only for Company Oauth or API key */
	to_be_deleted?: string | null;
	/** Only for Company Oauth or API key */
	tos?: boolean | null;
};

export type FactorialApiPublicWebhookSubscription = {
	/** Identifier of the webhook subscription */
	id?: string | null;
	/** URL where the webhook payload will be sent */
	target_url?: string | null;
	/** Type of the webhook subscription */
	type?: string | null;
	/** Company identifier of the webhook subscription */
	company_id?: string | null;
	/** Name of the webhook subscription */
	name?: string | null;
	/** String to verify the subscription */
	challenge?: string | null;
	/** Boolean to enable/disable the subscription */
	enabled?: boolean | null;
	/** API version of the webhook subscription that determines the schema of the payload */
	api_version?: string | null;
};

export type FactorialApprovalsMaterializedApprovalsFlow = {
	id?: string | null;
	author_id?: string | null;
	author_employee_id?: string | null;
	owner_id?: string | null;
	owner_employee_id?: string | null;
	resource_type?: string | null;
	resource_id?: string | null;
	resource_url?: string | null;
	status?: string | null;
	expires_at?: string | null;
	final_decision_at?: string | null;
	approval_flow_id?: string | null;
	approvers?: Array<{
		id?: string | null;
		access_id?: string | null;
		employee_id?: string | null;
		materialized_approval_step_id?: string | null;
		approval_step_approver_id?: string | null;
		status?: string | null;
		selection_criteria?: string | null;
		updated_at?: string | null;
	}> | null;
	email_detail_blocks?: Array<string> | null;
	override_approver_id?: string | null;
	override_approver_employee_id?: string | null;
	rules_decision?: string | null;
	auto_approval_description?: string | null;
	action_type?: string | null;
	reason?: string | null;
};

export type FactorialAtsAnswer = {
	/** Identifier of the answer */
	id?: string | null;
	/** Identifier of the question */
	ats_question_id?: string | null;
	/** Identifier of the application */
	ats_application_id?: string | null;
	/** Question label of the answer */
	original_question_label?: string | null;
	/** Value of the answer */
	value?: string | null;
	/** Original type of the question */
	original_question_type?: string | null;
	/** Created date of the answer */
	created_at?: string | null;
	/** Last updated date of the answer */
	updated_at?: string | null;
};

export type FactorialAtsApplication = {
	/** Id of the application */
	id?: string | null;
	/** Company id of the application */
	company_id?: string | null;
	/** Job posting id of the application */
	ats_job_posting_id?: string | null;
	/** Candidate id of the application */
	ats_candidate_id?: string | null;
	/** Employee id of the application */
	employee_id?: string | null;
	/** Candidate phone of the application */
	phone?: string | null;
	/** Qualified of the application */
	qualified?: boolean | null;
	/** Application phase id */
	ats_application_phase_id?: string | null;
	/** Application created at date */
	created_at?: string | null;
	/** Application cover letter */
	cover_letter?: string | null;
	/** CV file attachment of the application (includes filename, url, byte_size, content_type, created_at) */
	cv?: {
		filename?: string | null;
		url?: string | null;
		byte_size?: number | null;
		content_type?: string | null;
		created_at?: string | null;
	} | null;
	/** Application conversation id */
	ats_conversation_id?: string | null;
	/** Application medium */
	medium?: string | null;
	/** Application average rating */
	rating_average?: number | null;
	/** Application rejection reason id */
	ats_rejection_reason_id?: string | null;
	/** Application source id */
	source_id?: string | null;
};

export type FactorialAtsApplicationPhase = {
	/** Identifier of the application Phase */
	id?: string | null;
	/** Job posting of the application phase */
	ats_job_posting_id?: string | null;
	/** Name of the application phase */
	name?: string | null;
	/** Position of the application phase */
	position?: number | null;
	/** If the application phase is editable */
	editable?: boolean | null;
	/** Application phase type */
	phase_type?: string | null;
	/** Active application count */
	applications_count?: number | null;
	active_applications_count?: number | null;
	/** Hiring stage identifier */
	ats_hiring_stage_id?: string | null;
};

export type FactorialAtsCandidate = {
	/** identifier of the candidate. */
	id?: string | null;
	/** company identifier. */
	company_id?: string | null;
	/** name of the candidate. */
	first_name?: string | null;
	/** last name of the candidate. */
	last_name?: string | null;
	/** full name of the candidate. */
	full_name?: string | null;
	/** email of the candidate. */
	email?: string | null;
	/** is the candidate part of talent pool? */
	talent_pool?: boolean | null;
	/** phone number of the candidate. */
	phone_number?: string | null;
	/** creation date of the candidate. */
	created_at?: string | null;
	/** last update of the candidate. */
	updated_at?: string | null;
	/** date when the consent was given. */
	consent_given_at?: string | null;
	/** date when the candidate became inactive. */
	inactive_since?: string | null;
	/** list of job posting identifiers. */
	ats_job_posting_ids?: Array<string> | null;
	/** personal web resource from the candidate. */
	personal_url?: string | null;
	/** date when the consent expires. */
	consent_expiration_date?: string | null;
	/** consent to talent pool. */
	consent_to_talent_pool?: boolean | null;
	/** specifies additional details related to the source of the candidate, such as the referrer name for example if the source is referred. */
	medium?: string | null;
	/** candidate source identifier, refers to ats/candidate_sources endpoint. */
	source_id?: string | null;
	/** gender of the candidate. */
	gender?: string | null;
	/** score of the candidate. */
	score?: number | null;
};

export type FactorialAtsCandidateSource = {
	/** identifier of the source. */
	id?: string | null;
	/** identifier of the company. */
	company_id?: string | null;
	/** category of the source. */
	category?: string | null;
	/** name of the source. */
	name?: string | null;
	/** Translated label of the source if it is a default one, or name otherwise */
	label?: string | null;
};

export type FactorialAtsEvaluationForm = {
	/** Id of the evaluation form. */
	id?: string | null;
	/** Id of the company that the evaluation form belongs to. */
	company_id?: string | null;
	/** Id of the job posting that the evaluation form is associated with. */
	ats_job_posting_id?: string | null;
	/** Name of the evaluation form. */
	name?: string | null;
	/** Id of the evaluation form that this evaluation form is related. */
	based_on_id?: string | null;
	/** List of questions in the evaluation form. */
	questions?: Array<{
		id?: string | null;
		text?: string | null;
		description?: string | null;
	}> | null;
	/** date and time when the evaluation form was created. */
	created_at?: string | null;
	/** date and time when the evaluation form was last updated. */
	updated_at?: string | null;
};

export type FactorialAtsFeedback = {
	/** the ID of the feedback entry. */
	id?: string | null;
	/** the overall rating from 1 to 5 for the candidate's application. */
	rating?: number | null;
	/** the description of the feedback provided. */
	description?: string | null;
	/** the ID of the application related to the feedback. */
	ats_application_id?: string | null;
	/** the ID of the phase within the application related to the feedback. */
	ats_application_phase_id?: string | null;
	/** the date and time when the feedback entry was created. */
	created_at?: string | null;
	/** the ID of the candidate to whom the feedback is associated. */
	ats_candidate_id?: string | null;
	/** the ID of the evaluation form to which the feedback belongs if the evaluation forms feature is active. */
	ats_evaluation_forms_id?: string | null;
	/** the answers from the evaluation form, if this feedback is related to an evaluation form. */
	evaluation_form_answers?: Array<{
		question_id?: string | null;
		score?: number | null;
		note?: string | null;
	}> | null;
};

export type FactorialAtsHiringStage = {
	/** Identifier of the hiring stage */
	id?: string | null;
	/** Name of the hiring stage */
	name?: string | null;
	/** Label of the hiring stage */
	label?: string | null;
	/** Company identifier of the hiring stage */
	company_id?: string | null;
	/** Position of the hiring stage */
	position?: number | null;
};

export type FactorialAtsJobPosting = {
	/** Unique identifier for the job posting */
	id?: string | null;
	/** Identifier of the company associated with the job posting */
	company_id?: string | null;
	/** Identifier of the ATS company associated with the job posting */
	ats_company_id?: string | null;
	/** Title of the job posting */
	title?: string | null;
	/** Description of the job posting */
	description?: string | null;
	contract_type?: string | null;
	category?: string | null;
	workplace_type?: string | null;
	/** Indicates if the job posting is remote */
	remote?: boolean | null;
	/** The current status of the job posting (e.g., draft, published, archived) */
	status?: string | null;
	/** The schedule type of the job posting (e.g., full_time, part_time) */
	schedule_type?: string | null;
	/** Identifier of the team associated with the job posting */
	team_id?: string | null;
	/** Identifier of the location associated with the job posting */
	location_id?: string | null;
	/** Identifier of the legal entity associated with the job posting */
	legal_entity_id?: string | null;
	/** The format of the salary (e.g., range, fixed_amount) */
	salary_format?: string | null;
	/** The minimum salary amount in cents */
	salary_from_amount_in_cents?: number | null;
	/** The maximum salary amount in cents */
	salary_to_amount_in_cents?: number | null;
	/** Indicates whether the salary information for the job posting should be hidden from applicants. */
	hide_salary?: boolean | null;
	/** Requirement for the CV (e.g, mandatory, optional, do_not_ask) */
	cv_requirement?: string | null;
	/** Requirement for the cover letter (e.g, mandatory, optional, do_not_ask) */
	cover_letter_requirement?: string | null;
	/** Requirement for the phone number (e.g, mandatory, optional, do_not_ask) */
	phone_requirement?: string | null;
	/** Requirement for the phone number (e.g, mandatory, optional, do_not_ask) */
	photo_requirement?: string | null;
	/** Requirement for the personal URL (e.g, mandatory, optional, do_not_ask) */
	personal_url_requirement?: string | null;
	/** If published, the public URL of the job posting. Otherwise will be null */
	url?: string | null;
	/** The period of the salary (e.g., annual, monthly, daily) */
	salary_period?: string | null;
	/** Published date in ISO 8601 format of the job. If never been published the value will be null */
	published_at?: string | null;
	/** Date in ISO 8601 format when the job posting was created */
	created_at?: string | null;
};

export type FactorialAtsMessage = {
	id?: string | null;
	content?: string | null;
	ats_conversation_id?: string | null;
	sent_by_id?: string | null;
	sent_by_type?: string | null;
	created_at?: string | null;
	attachments?: Array<{
		filename?: string | null;
		url?: string | null;
		byte_size?: number | null;
		content_type?: string | null;
		created_at?: string | null;
	}> | null;
	topic?: string | null;
	delayed_until?: string | null;
	sent_at?: string | null;
	delivered_at?: string | null;
	opened_at?: string | null;
	last_error_at?: string | null;
};

export type FactorialAtsQuestion = {
	/** question identifier */
	id?: string | null;
	/** job posting identifier. */
	ats_job_posting_id?: string | null;
	/** text of the question. */
	label?: string | null;
	/** position of the question in the list. */
	position?: number | null;
	/** is the question mandatory or not */
	mandatory?: boolean | null;
	/** if the question autodisqualifies the candidate depending on it's response. */
	auto_disqualify?: boolean | null;
	/** type of the question. */
	question_type?: string | null;
	/** creation date */
	created_at?: string | null;
	/** last update date */
	updated_at?: string | null;
	/** options for the question. */
	options?: Array<{
		text?: string | null;
		disqualifies?: boolean | null;
	}> | null;
};

export type FactorialAtsRejectionReason = {
	/** Rejection reason identifier */
	id?: string | null;
	/** Company identifier of the rejection reason */
	company_id?: string | null;
	/** Decision maker of the rejection reason */
	decision_maker?: string | null;
	/** Reason of the rejection */
	reason?: string | null;
	/** Rejection reason created date */
	created_at?: string | null;
	/** Rejection reason updated date */
	updated_at?: string | null;
};

export type FactorialAttendanceBreakConfiguration = {
	id?: string | null;
	/** Id of the attendance employee setting */
	attendance_employees_setting_id?: string | null;
	/** Id of the time settings break configuration */
	time_settings_break_configuration_id?: string | null;
	/** Status of the break configuration if enabled or not */
	enabled?: boolean | null;
	/** Name of the break configuration */
	name?: string | null;
	/** Check the break configuration is paid or not */
	paid?: boolean | null;
};

export type FactorialAttendanceEditTimesheetRequest = {
	/** Unique identifier for the edit timesheet request */
	id?: string | null;
	/** Tri-state approval status — true = approved, false = rejected, null = pending approval */
	approved?: boolean | null;
	/** What the request asks to do — one of `create_shift`, `update_shift`, `delete_shift` */
	request_type?: string | null;
	/** Id of the shift's employee */
	employee_id?: string | null;
	/** Indicates if the shift is workable or a break */
	workable?: boolean | null;
	/** Clock in of the shift */
	clock_in?: string | null;
	/** Clock out of the shift */
	clock_out?: string | null;
	/** Location of the shift */
	location_type?: string | null;
	/** Approve or reject reason */
	reason?: string | null;
	/** Id of the shift for the request */
	attendance_shift_id?: string | null;
	/** Id of the type of break for the request */
	time_settings_break_configuration_id?: string | null;
	/** Additional observations for the shift */
	observations?: string | null;
	/** Date of the shift */
	date?: string | null;
	/** Reference date for the shift */
	reference_date?: string | null;
	/** Id of the workplace (location) for the shift */
	workplace_id?: string | null;
	/** Id of the clock-in work area within the workplace */
	clock_in_work_area_id?: string | null;
	/** Id of the clock-out work area within the workplace */
	clock_out_work_area_id?: string | null;
};

export type FactorialAttendanceEstimatedTime = {
	date?: string | null;
	company_id?: string | null;
	employee_id?: string | null;
	/** Amount of minutes the employee has to work without taking into consideration time off leaves and bank holidays. */
	expected_minutes?: number | null;
	/** Amount of regular minutes the employee has to work. */
	regular_minutes?: number | null;
	/** Amount of overtime minutes the employee has to work (only available with Shift Management). */
	overtime_minutes?: number | null;
	breaks?: Array<{
		start_at?: string | null;
		end_at?: string | null;
		duration?: number | null;
		break_configuration_id?: string | null;
		break_configuration_name?: string | null;
		break_configuration_paid?: boolean | null;
		shift_id?: string | null;
		break_type?: string | null;
		timezone?: string | null;
	}> | null;
	time_unit?: string | null;
	estimated_half_days?: number | null;
	shifts?: Array<{
		id?: string | null;
		start_at?: string | null;
		end_at?: string | null;
		location_id?: string | null;
		timezone?: string | null;
		extra_hours?: boolean | null;
	}> | null;
	/** Source of the estimated time. Could be employee's contract, work schedule or shift management. */
	source?: string | null;
	/** ID to specify the estimation time it includes the employee_id and date */
	id?: string | null;
	/** Amount of minutes the employee has to work. */
	minutes?: number | null;
};

export type FactorialAttendanceOpenShift = {
	/** Open Shift identifier. */
	id?: string | null;
	/** Employee identifier from the open shift. */
	employee_id?: string | null;
	/** Date of the open shift. */
	date?: string | null;
	/** Reference date for the shift */
	reference_date?: string | null;
	/** Clock in time from the shift. Ignore the date part. */
	clock_in?: string | null;
	/** For open shifts, this field is null. */
	clock_out?: string | null;
	/** Status of the shift */
	status?: string | null;
	/** Indicates if the shift is a break or a workable shift. */
	workable?: boolean | null;
	/** Indicates if the shift is automatic or not */
	automatic_clock_in?: boolean | null;
	/** String representing the location type of the shift. Examples work_from_home, office, etc. */
	location_type?: string | null;
	/** Identifier for the workplace assinged to the shift. */
	workplace_id?: string | null;
	/** If the shift is a break, this field will have the break configuration id. */
	time_settings_break_configuration_id?: string | null;
};

export type FactorialAttendanceOvertimeRequest = {
	/** Unique identifier of the overtime request */
	id?: string | null;
	/** ID of the employee the overtime is for */
	employee_id?: string | null;
	/** ID of the employee assigned to approve the request (null if unassigned) */
	approver_id?: string | null;
	/** ID of the employee who created the request */
	author_id?: string | null;
	/** Approval status of the overtime request — one of `pending`, `approved`, `rejected`, `none` */
	status?: string | null;
	/** Free-text description of the overtime request */
	description?: string | null;
	/** Reason provided for the overtime */
	reason?: string | null;
	/** The day the overtime was (or will be) worked */
	date?: string | null;
	/** Requested overtime amount in hundredths of an hour (e.g. 800 = 8 hours) */
	hours_amount_in_cents?: number | null;
	/** When the request was created */
	created_at?: string | null;
	approver?: boolean | null;
	approver_full_name?: string | null;
	/** Defines if the overtime request can be edited */
	is_editable?: boolean | null;
};

export type FactorialAttendanceReview = {
	id?: string | null;
	/** Employee identifier */
	employee_id?: string | null;
	/** Date reviewed */
	date?: string | null;
	/** Reviewed at (ISO 8601 format string) */
	reviewed_at?: string | null;
	/** Author of the review */
	author_id?: string | null;
};

export type FactorialAttendanceShift = {
	/** Unique identifier for the shift */
	id?: string | null;
	/** Identifier for the employee assigned to the shift */
	employee_id?: string | null;
	/** Date of the shift */
	date?: string | null;
	/** The business day this shift is attributed to; can differ from `date` for overnight shifts that cross midnight */
	reference_date?: string | null;
	/** Time when the employee clocked in */
	clock_in?: string | null;
	/** Time when the employee clocked out */
	clock_out?: string | null;
	/** Source of the clock-in time */
	in_source?: string | null;
	/** Source of the clock-out time */
	out_source?: string | null;
	/** Additional observations about the shift */
	observations?: string | null;
	/** Type of location for the shift */
	location_type?: string | null;
	/** Which half of the day the shift covers when it is a half-day — `beginning_of_day` or `end_of_day`; null for full-day shifts */
	half_day?: string | null;
	/** Latitude of the clock-in location */
	in_location_latitude?: number | null;
	/** Longitude of the clock-in location */
	in_location_longitude?: number | null;
	/** Accuracy of the clock-in location */
	in_location_accuracy?: number | null;
	/** Latitude of the clock-out location */
	out_location_latitude?: number | null;
	/** Longitude of the clock-out location */
	out_location_longitude?: number | null;
	/** Accuracy of the clock-out location */
	out_location_accuracy?: number | null;
	/** Whether the shift counts as worked (workable) time rather than a break */
	workable?: boolean | null;
	/** Timestamp when the shift record was created */
	created_at?: string | null;
	/** Identifier for the location */
	workplace_id?: string | null;
	/** Identifier for the break configuration */
	time_settings_break_configuration_id?: string | null;
	/** Identifier for the company */
	company_id?: string | null;
	/** Timestamp when the shift record was updated */
	updated_at?: string | null;
	/** Number in minutes of the shift */
	minutes?: number | null;
	/** Clock in time with seconds */
	clock_in_with_seconds?: string | null;
};

export type FactorialAttendanceWorkedTime = {
	employee_id?: string | null;
	date?: string | null;
	company_id?: string | null;
	tracked_minutes?: number | null;
	multiplied_minutes?: number | null;
	pending_minutes?: number | null;
	minutes?: number | null;
	time_unit?: string | null;
	worked_time_blocks?: Array<{
		minutes?: number | null;
		time_type?: string | null;
		extra_hour?: boolean | null;
		complementary_hour?: boolean | null;
		raw_minutes_in_cents?: number | null;
		equivalent_minutes_in_cents?: number | null;
		pool_type?: string | null;
		date?: string | null;
		approved?: boolean | null;
		workable?: boolean | null;
		in_schedule?: boolean | null;
		time_range_category_id?: string | null;
		employee_id?: string | null;
		time_settings_break_configuration_id?: string | null;
		time_range_category_name?: string | null;
	}> | null;
	day_type?: string | null;
	/** ID to specify the worked time it includes the employee_id and date */
	id?: string | null;
};

export type FactorialBankingBankAccount = {
	/** Factorial unique identifier. */
	id?: string | null;
	/** External ID for the bank account. */
	external_id?: string | null;
	/** Currency. */
	currency?: string | null;
	/** Country. */
	country?: string | null;
	/** Account number. */
	account_number?: string | null;
	/** Account number type. */
	account_number_type?: string | null;
	/** Sort code. */
	sort_code?: string | null;
	/** Bank Identifier Code. */
	bic?: string | null;
	/** International Bank Account Number. */
	iban?: string | null;
	/** Routing number. */
	routing_number?: string | null;
	/** Account balance in cents. */
	account_balance_cents?: number | null;
	/** Available balance in cents. */
	available_balance_cents?: number | null;
	/** Pending balance in cents. */
	pending_balance_cents?: number | null;
	/** Beneficiary name. */
	beneficiary_name?: string | null;
	/** Bank name. */
	bank_name?: string | null;
	/** Account alias. */
	account_alias?: string | null;
	/** Last updated date. */
	updated_at?: string | null;
	/** Factorial unique identifier of the legal entity. */
	legal_entity_id?: string | null;
};

export type FactorialBankingCardPayment = {
	/** The ID of the card payment. */
	id?: string | null;
	/** The ID of the card. */
	card_id?: string | null;
	/** The amount of the card payment. */
	amount_cents?: number | null;
	/** The currency of the card payment. */
	currency?: string | null;
	/** The name of the merchant. */
	merchant_name?: string | null;
	/** The amount of the merchant. */
	merchant_amount_cents?: number | null;
	/** The currency of the merchant. */
	merchant_currency?: string | null;
	/** Whether the card payment was approved. */
	approved?: boolean | null;
	/** The date and time the card payment was created in the external system. */
	external_created_at?: string | null;
	/** The status of the card payment. */
	status?: string | null;
	/** The type of the card payment. */
	type?: string | null;
	/** The exchange rate of the card payment. */
	exchange_rate?: number | null;
	/** The reason the card payment was rejected. */
	rejected_reason?: string | null;
	/** The date and time the card payment was created in factorial */
	created_at?: string | null;
};

export type FactorialBankingTransaction = {
	/** Factorial unique identifier. */
	id?: string | null;
	/** Factorial Banking Bank Account unique identifier. */
	bank_account_id?: string | null;
	/** Amount in cents. */
	amount_cents?: number | null;
	/** Balance after the transaction in cents. */
	balance_after_cents?: number | null;
	/** Currency. */
	currency?: string | null;
	/** Type of transaction. */
	type?: string | null;
	/** Description of the transaction. */
	description?: string | null;
	/** Booking date of the transaction. */
	booking_date?: string | null;
	/** Value date of the transaction. */
	value_date?: string | null;
	/** Factorial unique identifier of the card payment. */
	card_payment_id?: string | null;
	/** Date when the transaction was last updated. */
	updated_at?: string | null;
};

export type FactorialBookkeepersManagementIncidence = {
	/** identifier of the incidence (aka employee update). */
	id?: string | null;
	/** identifier of employee related. */
	employee_id?: string | null;
	/** identifier of legal entity related. */
	legal_entity_id?: string | null;
	/** name of the incidence (aka employee update). It also represent the incidence type. For example a new hire incidence will be */
	name?: string | null;
	custom_name?: string | null;
	/** The incidence (aka employee update) is also related to a another resource, for example for a leave target, the target identifier will be the leave id. */
	target_id?: string | null;
	/** The incidence (aka employee update) is also related to a another resource, for example a leave. This is the target type. The other types are Employee, Contracts::ContractVersion, BookkeepersManagement::ManualIncidence, Finance::CostCenterMembership. */
	target_type?: string | null;
	/** The date the incidence (aka employee update) starts. */
	starts_on?: string | null;
	/** The date the incidence (aka employee update) end. */
	ends_on?: string | null;
	/** The date the incidence (aka employee update) was read. */
	read_at?: string | null;
	status?: string | null;
	/** identifier of company related. */
	company_id?: string | null;
	/** Indicate the message sender on the incidence (aka employee update). It can be any of 'bookkeeper', 'admin' */
	message_from?: string | null;
	/** Boolean that indicates if the incidence (aka employee update) has unread messages. */
	has_message?: boolean | null;
	/** Date in which incidence (aka employee update) was created. */
	created_at?: string | null;
	/** Boolean that indicates if the incidence (aka employee update) has been reopened. */
	is_reopened?: boolean | null;
	legal_entity_name?: string | null;
	employee_first_name?: string | null;
	employee_last_name?: string | null;
};

export type FactorialCompaniesLegalEntity = {
	/** identifier of the legal entity */
	id?: string | null;
	/** company identifier */
	company_id?: string | null;
	/** Country code of the jurisdiction the legal entity is registered in (lowercase two-letter code, e.g. "es"). */
	country?: string | null;
	/** Legal name of the legal entity */
	legal_name?: string | null;
	/** The currency code in ISO 4217 format */
	currency?: string | null;
	/** Tax identification number */
	tin?: string | null;
	/** SIRET number (France-specific). System for identifying French establishments. 14-digit identifier for each French establishment. */
	siret?: string | null;
	/** City of the legal entity */
	city?: string | null;
	/** State of the legal entity */
	state?: string | null;
	/** Postal code of the legal entity */
	postal_code?: string | null;
	/** Address line 1 of the legal entity */
	address_line_1?: string | null;
	/** Address line 2 of the legal entity */
	address_line_2?: string | null;
};

export type FactorialCompensationsAdditionalCompensation = {
	/** The identifier of the additional compensation */
	id?: string | null;
	/** Contract version this additional compensation is attached to */
	contract_version_id?: string | null;
	/** Company id */
	company_id?: string | null;
	/** Payroll concept classifying this additional compensation */
	payroll_concept_id?: string | null;
	/** Employee id derived from the contract version */
	employee_id?: string | null;
	/** Recurrence label. One of `monthly`, `every_2_months`, `every_3_months`, `every_4_months`, `every_5_months`, `every_6_months`, `every_7_months`, `every_8_months`, `every_9_months`, `every_10_months`, `every_11_months`, `every_12_months`. */
	recurrence?: string | null;
	/** Date of the first payment */
	first_payment_on?: string | null;
	/** Free-text description */
	description?: string | null;
	/** Amount strategy discriminator — one of `contracts_fixed_amount_strategy`, `contracts_variable_amount_strategy`, `contracts_per_worked_day_amount_strategy` */
	amount_strategy_type?: string | null;
	/** Amount strategy id */
	amount_strategy_id?: string | null;
	/** Amount value (Fixed / PerWorkedDay strategies) */
	amount?: number | null;
	/** Upper limit (Variable strategy only) */
	upper_limit?: number | null;
	/** Definition object populated for PerWorkedDay strategies. Carries `calculation_source`, `reference_time`, `minimum_amount_of_hours_in_minutes`, `work_locations`, `timeoff_leave_type_ids`, and `eligible_days`. `null` for Fixed / Variable strategies. */
	per_worked_day_definition?: {
		calculation_source?: string | null;
		reference_time?: string | null;
		minimum_amount_of_hours_in_minutes?: number | null;
		work_locations?: Array<string> | null;
		timeoff_leave_type_ids?: Array<string> | null;
		eligible_days?: Array<string> | null;
	} | null;
	/** Timestamp when the additional compensation was created */
	created_at?: string | null;
	/** Timestamp when the additional compensation was last updated */
	updated_at?: string | null;
};

export type FactorialCompensationsConcept = {
	/** The identifier of the concept */
	id?: string | null;
	/** The accounting category of the concept (e.g. `earnings_fixed_salary`, `deductions`) */
	category?: string | null;
	/** The company identifier of the concept */
	company_id?: string | null;
	/** Whether the concept is a default or a custom concept */
	default?: boolean | null;
	/** The description of the concept */
	description?: string | null;
	/** The label of the concept */
	label?: string | null;
	/** The name of the concept */
	name?: string | null;
	/** The translated name of the concept if it is a default concept. */
	translated_name?: string | null;
	/** The name of the unit of the concept */
	unit_name?: string | null;
	/** What the concept's amount is measured in (e.g. `money`, a quantity of units) */
	unit_type?: string | null;
	/** Whether the concept is enabled for the company */
	enabled?: boolean | null;
	/** Timestamp when the concept was created */
	created_at?: string | null;
	/** Timestamp when the concept was last updated */
	updated_at?: string | null;
};

export type FactorialCompensationsCycle = {
	/** Unique identifier of the compensation cycle */
	id?: string | null;
	/** ID of the company that owns the cycle */
	company_id?: string | null;
	/** How often the cycle recurs (e.g. `monthly`) */
	recurrence?: string | null;
	/** Date of the first payment in the cycle */
	first_payment?: string | null;
	/** ISO 4217 currency code the cycle pays in */
	currency?: string | null;
	/** ISO country code the cycle applies to */
	country?: string | null;
	/** Day of the period on which the cycle's runs close */
	closure_day?: number | null;
	/** Day of the period on which alerts for the cycle are dispatched */
	alerts_day?: number | null;
	/** Timestamp of archival (null if active) */
	archived_at?: string | null;
	/** Timestamp when the cycle record was created */
	created_at?: string | null;
	/** Timestamp when the cycle record was last updated */
	updated_at?: string | null;
};

export type FactorialCompensationsEmployeesCompensation = {
	/** Employee compensation id */
	id?: string | null;
	/** Employee id (participant of the payroll run) */
	payroll_run_employee_id?: string | null;
	/** Payroll concept id */
	payroll_concept_id?: string | null;
	/** Parent payroll run id */
	payroll_run_id?: string | null;
	/** Amount strategy discriminator */
	amount_strategy_type?: string | null;
	/** Effective compensation value — the manual override when `amount_is_overwritten` is true, otherwise the strategy-computed value */
	amount?: number | null;
	/** Whether the amount is a manual override */
	amount_is_overwritten?: boolean | null;
	/** Record projection type (always `compensation` on this endpoint) */
	result_type?: string | null;
	/** Source type discriminator (nullable — dashboard-created records have no source) */
	source_type?: string | null;
	/** Source id (nullable — dashboard-created records have no source) */
	source_id?: string | null;
	/** Employee id of the author (nullable) */
	created_by_employee_id?: string | null;
	/** Employee id of the last updater (nullable) */
	last_updated_by_employee_id?: string | null;
	/** Timestamp when the compensation record was created */
	created_at?: string | null;
	/** Timestamp when the compensation record was last updated */
	updated_at?: string | null;
};

export type FactorialCompensationsPayrollResult = {
	/** Payroll result id */
	id?: string | null;
	/** Parent payroll run id */
	payroll_run_id?: string | null;
	/** Employee id (participant of the payroll run) */
	payroll_run_employee_id?: string | null;
	/** Payroll concept id */
	payroll_concept_id?: string | null;
	/** Amount strategy discriminator */
	amount_strategy_type?: string | null;
	/** Effective compensation value — the manual override when `amount_is_overwritten` is true, otherwise the strategy-computed value */
	amount?: number | null;
	/** Whether the amount is a manual override */
	amount_is_overwritten?: boolean | null;
	/** Source type discriminator (null for rows imported through the bulk_create endpoint) */
	source_type?: string | null;
	/** Source id, paired with source_type (null for rows imported through the bulk_create endpoint) */
	source_id?: string | null;
	/** Timestamp when the payroll_result row was created */
	created_at?: string | null;
	/** Timestamp when the payroll_result row was last updated */
	updated_at?: string | null;
};

export type FactorialCompensationsPayrollRun = {
	/** Payroll run id */
	id?: string | null;
	/** Localized label for the run (month and year) */
	label?: string | null;
	/** Start date of the run period */
	starts_on?: string | null;
	/** End date of the run period */
	ends_on?: string | null;
	/** Run status (open, in_review, completed, etc.) */
	status?: string | null;
	/** Whether the run is locked */
	locked?: boolean | null;
	/** When the run was locked, if it is locked */
	locked_at?: string | null;
	/** Parent cycle id (nil for off-cycle runs) */
	cycle_id?: string | null;
	/** Owning company id */
	company_id?: string | null;
	/** Payment type (regular / extra_pay) */
	payment_type?: string | null;
	/** Effective closure date (override if present, otherwise computed closure_date) */
	closure_date?: string | null;
	/** Date when alerts are dispatched */
	alerts_date?: string | null;
	/** Timestamp when the run record was created */
	created_at?: string | null;
	/** Timestamp when the run record was last updated */
	updated_at?: string | null;
};

export type FactorialCompensationsPayrollRunEmployeesCompensation = {
	/** Payroll run employee compensation id */
	id?: string | null;
	/** Employee id (participant of the payroll run) */
	payroll_run_employee_id?: string | null;
	/** Payroll concept id */
	payroll_concept_id?: string | null;
	/** Parent payroll run id */
	payroll_run_id?: string | null;
	/** Record projection type — `compensation` (input) or `payroll_result` (computed) */
	result_type?: string | null;
	/** Amount strategy discriminator */
	amount_strategy_type?: string | null;
	/** When the record was created */
	created_at?: string | null;
	/** When the record was last updated */
	updated_at?: string | null;
	/** Aggregated compensation value for this concept and employee within the payroll run, in minor units. For `payroll_result` records, this is the value the bookkeeper computed for that concept (e.g. net pay). */
	amount?: number | null;
};

export type FactorialContractsCompensation = {
	/** Unique identifier of the compensation */
	id?: string | null;
	/** ID of the contract version this compensation belongs to */
	contract_version_id?: string | null;
	/** ID of the contracts taxonomy categorising this compensation */
	contracts_taxonomy_id?: string | null;
	/** Free-text description of the compensation */
	description?: string | null;
	/** Required field. You can only use the following options: fixed, undefined, up_to, per_worked_day, per_worked_hour */
	compensation_type?: string | null;
	/** Value paid on each recurrence, stored in the smallest currency unit (for example cents). Required unless the compensation type is `undefined` */
	amount?: number | null;
	/** In which unit compensation is paid */
	unit?: string | null;
	sync_with_supplements?: boolean | null;
	payroll_policy_id?: string | null;
	/** How much time will pass between payments. If recurrence is empty, assume months. For example, 12 here means compensation is paid yearly */
	recurrence_count?: number | null;
	/** Date from which this compensation applies */
	starts_on?: string | null;
	/** Frequency (monthly, yearly, one_time) to determine how often the employee is paid. Could be empty, use `recurrence_count` in that case */
	recurrence?: string | null;
	/** Date of the first payout; differs from `starts_on` when payroll scheduling or accrual rules delay payment */
	first_payment_on?: string | null;
	/** Human-readable hint about the payroll formula used (for example "current period" or "average of last 3 months") */
	calculation?: string | null;
	/** ISO 4217 currency code the amount is expressed in */
	currency?: string | null;
	time_condition?: string | null;
	minimum_amount_of_hours?: number | null;
	/** Compensation expected minimum amount of hours in cents */
	minimum_amount_of_hours_in_cents?: number | null;
};

export type FactorialContractsContract = {
	/** contract identifier */
	id?: string | null;
	/** employee identifier */
	employee_id?: string | null;
	/** ISO country code the contract is governed by */
	country?: string | null;
	/** ID of the company that owns the contract */
	company_id?: string | null;
	/** ID of the legal entity the employee is contracted under */
	legal_entity_id?: string | null;
	/** contract start date */
	starts_on?: string | null;
	/** contract end date */
	ends_on?: string | null;
	/** Whether this is a discontinuous (intermittent) contract */
	is_discontinuous?: boolean | null;
	/** Whether the contract is already over, currently in force, or has not started yet */
	schedule?: string | null;
};

export type FactorialContractsContractActivityPeriod = {
	/** Identifier of the period, built from the contract id and the period start date. Periods are derived rather than stored, so this id is stable only while the underlying contract versions do not change. */
	id?: string | null;
	/** ID of the contract this period belongs to. */
	contract_id?: string | null;
	/** ID of the employee who holds the contract. */
	employee_id?: string | null;
	/** Whether the employee is working during this period (activity) or not (inactivity). Only discontinuous contracts produce inactivity periods. */
	type?: string | null;
	/** First day of the period. */
	activity_period_starts_on?: string | null;
	/** Last day of the period, or null when the period is still open ended. */
	activity_period_ends_on?: string | null;
};

export type FactorialContractsContractFlow = {
	/** identifier of the contract version created by the change. Refers to the /contracts/contract_versions endpoint. */
	contract_version_id?: string | null;
	/** identifier of the contract opened by the change, under the target legal entity. Refers to the /contracts/contracts endpoint. */
	contracts_contract_id?: string | null;
	/** employee identifier, refers to /employees/employees endpoint. */
	employee_id?: string | null;
	/** the day the new contract version takes effect. The employee moves to the target legal entity on this date. */
	effective_on?: string | null;
	/** ISO country code the new contract is governed by, taken from the target legal entity. */
	country?: string | null;
	/** job title of the employee. */
	job_title?: string | null;
	/** job catalog level identifier, refers to /job_catalog/levels endpoint. */
	job_catalog_level_id?: string | null;
	/** the uuid node in the job catalog tree. For now it only supports level nodes. From this point in the job catalog tree you can get the full ancestor path to the root node including the role. Refer to job_catalog/tree_nodes endpoint. */
	job_catalog_tree_node_uuid?: string | null;
	/** the day the new contract starts. Defaults to effective_on. */
	starts_on?: string | null;
	/** the day the employee is terminated. It has nothing to do with trial period, these are concepts totally unrelated. */
	ends_on?: string | null;
	/** boolean that indicates if the employee asociated to this contract belongs to a payroll policy. */
	has_payroll?: boolean | null;
	/** a flag that indicates if the contract version has ever had a trial period. */
	has_trial_period?: boolean | null;
	/** when the trial period ends. If there is no date, it means that the employee has never been in trial. This date is not related with the end date of a contract. */
	trial_period_ends_on?: string | null;
	/** the amount of money the employee earns in cents. */
	salary_amount?: number | null;
	/** the frequency of the salary payment. */
	salary_frequency?: string | null;
	/** the days of the week the employee works. */
	working_week_days?: string | null;
	/** the amount of hours the employee works. */
	working_hours?: number | null;
	/** the frequency of the working hours. */
	working_hours_frequency?: string | null;
	/** the maximum amount of hours the employee can work in a year. */
	max_legal_yearly_hours?: number | null;
	/** the maximum amount of hours the employee can work in a week. */
	maximum_weekly_hours?: number | null;
	/** Defines whether a bank holiday should be considered as a workable or non-workable day. */
	bank_holiday_treatment?: string | null;
	/** Working time percentage in cents (e.g., when an employee is working part-time, the percentage of full-time hours they are working). */
	working_time_percentage_in_cents?: number | null;
	/** Allows companies to define how annual working hours are spread across the year to ensure compliance with legal limits. */
	annual_working_time_distribution?: string | null;
	/** the minimum amount of minutes the employee must rest between working periods. */
	min_rest_minutes_between_days?: number | null;
	/** the maximum amount of minutes the employee can work in a day. */
	max_work_minutes_per_day?: number | null;
	/** the maximum amount of days the employee can work in a row. */
	max_work_days_in_row?: number | null;
	/** the minimum amount of hours the employee must rest in a row. */
	min_rest_hours_in_row?: number | null;
	/** the date the contract version was created. */
	created_at?: string | null;
	/** the date of the last contract version update. */
	updated_at?: string | null;
	/** Country-specific contract data, resolved against the target legal entity's template rather than the employee's current one. */
	version_data?: {
		country_data?: {
			/** Country code (e.g. es, fr, de, pt). */
			country?: string | null;
			fields?: Array<{
				name?: string | null;
				field_name?: string | null;
				value_label?: string | null;
				value_id?: string | null;
			}> | null;
			/** Identifiers of the materialized_template_fragment records that produced this country data. After a legal entity change they are the target legal entity's fragments. */
			template_fragments?: {
				company_fragment_id?: string | null;
				country_fragment_id?: string | null;
				legal_entity_fragment_id?: string | null;
			} | null;
		} | null;
	} | null;
	/** flag that indicates if the contract has teleworking. */
	es_has_teleworking_contract?: boolean | null;
	/** the group of cotization of the employee. */
	contracts_es_tariff_group_id?: string | null;
	/** the group of cotization of the employee. */
	es_cotization_group?: number | null;
	/** observations of the contract. */
	es_contract_observations?: string | null;
	/** the job description of the employee. */
	es_job_description?: string | null;
	/** contract type identifier. */
	es_contract_type_id?: string | null;
	/** working day type identifier. */
	es_working_day_type_id?: string | null;
	/** education level identifier. */
	es_education_level_id?: string | null;
	/** professional category identifier. */
	es_professional_category_id?: string | null;
	/** employee type. */
	fr_employee_type?: string | null;
	/** flag that indicates if the employee is allowed to work within the framework of a fixed number of days. */
	fr_forfait_jours?: boolean | null;
	/** the number of days the employee is allowed to work. */
	fr_jours_par_an?: number | null;
	/** coefficient for france contracts. */
	fr_coefficient?: string | null;
	/** contract type identifier. */
	fr_contract_type_id?: string | null;
	/** level identifier. */
	fr_level_id?: string | null;
	/** step identifier. */
	fr_step_id?: string | null;
	/** mutual identifier. */
	fr_mutual_id?: string | null;
	/** professional category identifier. */
	fr_professional_category_id?: string | null;
	/** work type identifier. */
	fr_work_type_id?: string | null;
	/** contract type identifier. */
	de_contract_type_id?: string | null;
	/** Identifier for the German base salary type. References a payroll concept available via the /payroll/concepts endpoint. */
	de_base_salary_type_id?: string | null;
	/** contract type identifier. */
	pt_contract_type_id?: string | null;
};

export type FactorialContractsContractTemplate = {
	/** Unique identifier for the contract template */
	id?: string | null;
	/** ID of the company this template belongs to */
	company_id?: string | null;
	/** Type of contract version (e.g., es for Spain, fr for France) */
	contract_version_type?: string | null;
};

export type FactorialContractsContractVersion = {
	/** identifier for the contract version. */
	id?: string | null;
	/** identifier for company. */
	company_id?: string | null;
	/** employee identifier, refers to /employees/employees endpoint. */
	employee_id?: string | null;
	/** the day the specific contract starts, in case of hiring the same than starts_on. */
	effective_on?: string | null;
	/** nationality country code of the employee (Spain ES, United Kingdom GB). */
	country?: string | null;
	/** contract identifier, refers to the /contracts/contracts endpoint. Use it to read the contract this version belongs to, and its activity periods. */
	contracts_contract_id?: string | null;
	/** job title of the employee. */
	job_title?: string | null;
	/** job catalog level identifier, refers to /job_catalog/levels endpoint. */
	job_catalog_level_id?: string | null;
	/** the uuid node in the job catalog tree. For now it only supports level nodes. From this point in the job catalog tree you can get the full ancestor path to the root node including the role. Refer to job_catalog/tree_nodes endpoint. */
	job_catalog_tree_node_uuid?: string | null;
	/** the day the employee is hired. */
	starts_on?: string | null;
	/** the day the employee is terminated. It has nothing to do with trial period, these are concepts totally unrelated. */
	ends_on?: string | null;
	/** boolean that indicates if the employee asociated to this contract belongs to a payroll policy. */
	has_payroll?: boolean | null;
	/** a flag that indicates if the contract version has ever had a trial period. */
	has_trial_period?: boolean | null;
	/** when the trial period ends. If there is no date, it means that the employee has never been in trial. This date is not related with the end date of a contract. */
	trial_period_ends_on?: string | null;
	/** the amount of money the employee earns in cents. */
	salary_amount?: number | null;
	/** the currency of the salary amount, inherited from the governing legal entity. */
	salary_currency?: string | null;
	/** the frequency of the salary payment. */
	salary_frequency?: string | null;
	/** the days of the week the employee works. */
	working_week_days?: string | null;
	/** the amount of hours the employee works. */
	working_hours?: number | null;
	/** the frequency of the working hours. */
	working_hours_frequency?: string | null;
	/** the maximum amount of hours the employee can work in a year. */
	max_legal_yearly_hours?: number | null;
	/** the maximum amount of hours the employee can work in a week. */
	maximum_weekly_hours?: number | null;
	/** Defines whether a bank holiday should be considered as a workable or non-workable day. */
	bank_holiday_treatment?: string | null;
	/** Working time percentage in cents (e.g., when an employee is working part-time, the percentage of full-time hours they are working). */
	working_time_percentage_in_cents?: number | null;
	/** Allows companies to define how annual working hours are spread across the year to ensure compliance with legal limits. */
	annual_working_time_distribution?: string | null;
	/** Country-specific contract data (template fragments and fields). */
	version_data?: {
		country_data?: {
			/** Country code (e.g. es, fr, de, pt). */
			country?: string | null;
			fields?: Array<{
				name?: string | null;
				field_name?: string | null;
				value_label?: string | null;
				value_id?: string | null;
			}> | null;
			/** Identifiers of the materialized_template_fragment records that produced this country data. Compare against the current template's source_fragment_ids to detect when this data originated from a different template (e.g. after a legal entity or country change). */
			template_fragments?: {
				company_fragment_id?: string | null;
				country_fragment_id?: string | null;
				legal_entity_fragment_id?: string | null;
			} | null;
		} | null;
	} | null;
	/** the minimum amount of minutes the employee must rest between working periods. */
	min_rest_minutes_between_days?: number | null;
	/** the maximum amount of minutes the employee can work in a day. */
	max_work_minutes_per_day?: number | null;
	/** the maximum amount of days the employee can work in a row. */
	max_work_days_in_row?: number | null;
	/** the minimum amount of hours the employee must rest in a row. */
	min_rest_hours_in_row?: number | null;
	/** the date the contract version was created. */
	created_at?: string | null;
	/** the date of the last contract version updated. */
	updated_at?: string | null;
	/** flag that indicates if the contract has teleworking. */
	es_has_teleworking_contract?: boolean | null;
	/** the group of cotization of the employee. */
	es_cotization_group?: number | null;
	/** the group of cotization of the employee. */
	contracts_es_tariff_group_id?: string | null;
	/** observations of the contract. */
	es_contract_observations?: string | null;
	/** the job description of the employee. */
	es_job_description?: string | null;
	/** contract type identifier. */
	es_contract_type_id?: string | null;
	/** working day type identifier. */
	es_working_day_type_id?: string | null;
	/** education level identifier. */
	es_education_level_id?: string | null;
	/** professional category identifier. */
	es_professional_category_id?: string | null;
	/** employee type. */
	fr_employee_type?: string | null;
	/** flag that indicates if the employee is allowed to work within the framework of a fixed number of days. */
	fr_forfait_jours?: boolean | null;
	/** the number of days the employee is allowed to work. */
	fr_jours_par_an?: number | null;
	/** coefficient for france contracts. */
	fr_coefficient?: string | null;
	/** contract type identifier. */
	fr_contract_type_id?: string | null;
	/** level identifier. */
	fr_level_id?: string | null;
	/** step identifier. */
	fr_step_id?: string | null;
	/** mutual identifier. */
	fr_mutual_id?: string | null;
	/** professional category identifier. */
	fr_professional_category_id?: string | null;
	/** work type identifier. */
	fr_work_type_id?: string | null;
	/** contract type identifier. */
	de_contract_type_id?: string | null;
	/** Identifier for the German base salary type. References a payroll concept available via the /payroll/concepts endpoint. */
	de_base_salary_type_id?: string | null;
	/** contract type identifier. */
	pt_contract_type_id?: string | null;
};

export type FactorialContractsContractVersionHistory = {
	/** identifier for the contract version history. */
	id?: string | null;
	/** employee identifier, refers to /employees/employees endpoint. */
	employee_id?: string | null;
	/** the day the specific contract starts, in case of hiring the same than starts_on. */
	effective_on?: string | null;
	/** nationality country code of the employee. */
	country?: string | null;
	/** job title of the employee. */
	job_title?: string | null;
	/** job catalog level identifier, refers to /job_catalog/levels endpoint. */
	job_catalog_level_id?: string | null;
	/** the uuid node in the job catalog tree. For now it only supports level nodes. From this point in the job catalog tree you can get the full ancestor path to the root node including the role. Refer to job_catalog/tree_nodes endpoint. */
	job_catalog_tree_node_uuid?: string | null;
	/** the day the employee is hired. */
	starts_on?: string | null;
	/** the day the employee is terminated. */
	ends_on?: string | null;
	/** boolean that indicates if the employee asociated to this contract belongs to a payroll policy. */
	has_payroll?: boolean | null;
	/** the amount of money the employee earns in cents. */
	salary_amount?: number | null;
	/** the frequency of the salary payment. */
	salary_frequency?: string | null;
	/** the days of the week the employee works. */
	working_week_days?: string | null;
	/** the amount of hours the employee works. */
	working_hours?: number | null;
	/** the frequency of the working hours. */
	working_hours_frequency?: string | null;
	/** the maximum amount of hours the employee can work in a year. */
	max_legal_yearly_hours?: number | null;
	/** the maximum amount of hours the employee can work in a week. */
	maximum_weekly_hours?: number | null;
	/** identifier for the original contract version. */
	original_contract_version_id?: string | null;
	/** identifier for the current contract version. */
	contracts_contract_version_id?: string | null;
	/** the date the contract version was changed. */
	changed_at?: FactorialJsonValue | null;
	/** when the trial period ends. */
	trial_period_ends_on?: string | null;
	/** a flag that indicates if the employee has a trial period. */
	has_trial_period?: boolean | null;
	/** the author of the contract version change. */
	author?: string | null;
	/** the type of action that was performed on the contract version. */
	action_type?: string | null;
	/** adjusted daily minutes for the employee. */
	adjusted_daily_minutes?: number | null;
	/** the date the contract version was created. */
	created_at?: FactorialJsonValue | null;
	/** the date of the last contract version updated. */
	updated_at?: FactorialJsonValue | null;
	/** spanish boolean that indicates if the employee has a teleworking contract. */
	es_has_teleworking_contract?: boolean | null;
	/** spanish cotization group identifier. */
	es_cotization_group?: number | null;
	/** spanish observations of the contract. */
	es_contract_observations?: string | null;
	/** spanish job description of the contract. */
	es_job_description?: string | null;
	/** spanish contract type identifier. */
	es_contract_type_id?: string | null;
	/** spanish working day type identifier. */
	es_working_day_type_id?: string | null;
	/** spanish education level identifier. */
	es_education_level_id?: string | null;
	/** spanish professional category identifier. */
	es_professional_category_id?: string | null;
	/** spanish contribution type identifier. */
	es_contribution_type_id?: string | null;
	/** spanish agreement code identifier. */
	es_agreement_code_id?: string | null;
	/** spanish cno occupation identifier. */
	es_cno_occupation_id?: string | null;
	/** spanish tariff group identifier. */
	es_tariff_group_id?: string | null;
	/** spanish occupation code identifier. */
	es_occupation_code_id?: string | null;
	/** spanish classification identifier. */
	es_classification_id?: string | null;
	/** french employee type. */
	fr_employee_type?: string | null;
	/** french flag that indicates if the employee is allowed to work within the framework of a fixed number of days. */
	fr_forfait_jours?: boolean | null;
	/** french number of days the employee is allowed to work. */
	fr_jours_par_an?: number | null;
	/** french number of days the employee is allowed to work in cents. */
	fr_jours_par_an_cents?: number | null;
	/** french coefficient for france contracts. */
	fr_coefficient?: string | null;
	/** french contract type identifier. */
	fr_contract_type_id?: string | null;
	/** french level identifier. */
	fr_level_id?: string | null;
	/** french step identifier. */
	fr_step_id?: string | null;
	/** french mutual identifier. */
	fr_mutual_id?: string | null;
	/** french professional category identifier. */
	fr_professional_category_id?: string | null;
	/** french work type identifier. */
	fr_work_type_id?: string | null;
	/** german contract type identifier. */
	de_contract_type_id?: string | null;
	/** Identifier for the German base salary type. References a payroll concept available via the /payroll/concepts endpoint. */
	de_base_salary_type_id?: string | null;
	/** portuguese contract type identifier. */
	pt_contract_type_id?: string | null;
};

export type FactorialContractsContractVersionMetaData = {
	/** identifier for the contract version. */
	contract_version_id?: string | null;
	/** the action that has been performed on the contract version ex:promotion / evolution / null. */
	action_type?: string | null;
};

export type FactorialContractsFrenchContractType = {
	/** identifier for the contract type */
	id?: string | null;
	/** Contract type name */
	name?: string | null;
};

export type FactorialContractsGermanContractType = {
	/** identifier for the contract type */
	id?: string | null;
	/** Contract type name */
	name?: string | null;
};

export type FactorialContractsMaterializedTemplate = {
	/** Synthetic identifier for this materialized template, composed as {company_id}-{template_type}-{legal_entity_id}-{country_code}. Used as a stable cursor reference for pagination. */
	id?: string | null;
	/** Identifier of the company that owns this template. All templates are scoped to a company; use this to correlate templates across different levels (company, country, legal entity) for the same organization. */
	company_id?: string | null;
	/** Identifier of the legal entity this template has been materialized for. Present only when template_type is legal_entity. Legal entity templates represent the final merged view of fields applicable to employees hired under that legal entity, combining company-level defaults with country-specific… */
	legal_entity_id?: string | null;
	/** ISO 3166-1 alpha-2 country code identifying the country this template applies to. Present for country and legal_entity template types. Determines which country-specific fields and options are included (e.g. fields required by Spanish or French labor law). */
	country_code?: string | null;
	/** The level at which this template has been materialized. Templates follow a three-tier inheritance hierarchy: company (base defaults for the whole organization), country (overrides per country labor law), and legal_entity (final merged view per legal entity, combining all three levels). Use… */
	template_type?: string | null;
	/** The ordered list of contract fields defined in this template after merging all inheritance levels and removing hidden fields. Each entry is a FragmentField describing a single configurable attribute of a contract (e.g. contract type, job title, salary). The list reflects the final effective set… */
	template?: Array<{
		id?: string | null;
		field_id?: string | null;
		label?: string | null;
		field_type?: string | null;
		edit_mode?: string | null;
		source_level?: string | null;
		options?: Array<{
			id?: string | null;
			option_id?: string | null;
			fragment_id?: string | null;
			label?: string | null;
			raw_label?: string | null;
			translation_string?: string | null;
			archived_at?: string | null;
			default?: boolean | null;
			integration_source?: string | null;
		}> | null;
		dependencies?: Array<{
			field?: string | null;
			type?: string | null;
			value?: string | null;
		}> | null;
	}> | null;
};

export type FactorialContractsPortugueseContractType = {
	/** identifier for the contract type */
	id?: string | null;
	/** Contract type name */
	name?: string | null;
};

export type FactorialContractsSpanishContractType = {
	/** identifier for the contract type */
	id?: string | null;
	/** The name of the contract type */
	name?: string | null;
	/** This contract type is a predefined one */
	default?: boolean | null;
	/** The contract template identifier. Refers to contracts/contract_templates. */
	contracts_contract_template_id?: string | null;
};

export type FactorialContractsSpanishEducationLevel = {
	/** Education level identifier */
	id?: string | null;
	/** education level name */
	name?: string | null;
	/** Whether the education level is a predefined value */
	default?: boolean | null;
	/** Contract template identifier, refers to contracts/contract_templates */
	contracts_contract_template_id?: string | null;
};

export type FactorialContractsSpanishProfessionalCategory = {
	/** Professional category identifier */
	id?: string | null;
	/** Professional category name */
	name?: string | null;
	/** Whether the professional category is a predefined value */
	default?: boolean | null;
	/** Contract template identifier, refers to contracts/contract_templates */
	contracts_contract_template_id?: string | null;
};

export type FactorialContractsSpanishWorkingDayType = {
	/** Working day type identifier */
	id?: string | null;
	/** Working day type name */
	name?: string | null;
	/** Whether the Working day type is a predefined value */
	default?: boolean | null;
	/** Contract template identifier, refers to contracts/contract_templates */
	contracts_contract_template_id?: string | null;
};

export type FactorialContractsTaxonomy = {
	id?: string | null;
	name?: string | null;
	archived?: boolean | null;
	default?: boolean | null;
	legal_entity_id?: string | null;
};

export type FactorialCustomFieldsField = {
	/** Field identifier */
	id?: string | null;
	/** The type of the field's value */
	field_type?: string | null;
	/** Field label */
	label_text?: string | null;
	/** Field position within employee profile */
	position?: number | null;
	/** Requirement to fill this field */
	required?: boolean | null;
	/** Minimum value in range field type */
	min_value?: number | null;
	/** Maximum value in range field type */
	max_value?: number | null;
	/** Legal entity name where this field belongs */
	legal_entity_name?: string | null;
	/** Legal entity id where this field belongs */
	legal_entity_id?: string | null;
	/** Custom field slug */
	slug?: string | null;
};

export type FactorialCustomFieldsOption = {
	/** Option identifier */
	id?: string | null;
	/** Title for option */
	label?: string | null;
	/** Option value */
	value?: string | null;
	/** Flag to make the option available */
	is_active?: boolean | null;
	/** Custom Fields identifier */
	field_id?: string | null;
};

export type FactorialCustomFieldsResourceField = {
	/** Resource field identifier */
	id?: string | null;
	/** Custom Field identifier */
	field_id?: string | null;
};

export type FactorialCustomFieldsValue = {
	/** Unique identifier for the custom field value */
	id?: string | null;
	/** Custom Fields value */
	value?: FactorialJsonValue | null;
	/** Custom field text value */
	long_text_value?: string | null;
	/** The unique identifier of the custom field */
	custom_field_identifier?: string | null;
	/** Custom field date value */
	date_value?: string | null;
	/** Custom field single choice value */
	single_choice_value?: string | null;
	/** Custom field number value */
	cents_value?: number | null;
	/** The identifier of the object that owns this custom field value */
	valuable_id?: string | null;
	/** The identifier of the custom field */
	field_id?: string | null;
	/** The type of the object that owns this custom field value */
	valuable_type?: string | null;
	/** The label of the custom field */
	label?: string | null;
	/** Whether the custom field is required */
	required?: boolean | null;
	/** The identifier of the usage group */
	usage_group_id?: string | null;
	/** The slug of the usage group */
	usage_group_slug?: string | null;
	/** The date and time the custom field value was last updated. */
	updated_at?: string | null;
};

export type FactorialCustomResourcesResource = {
	/** The id of the Resource */
	id?: string | null;
	/** The id of the Schema this resource belongs to */
	schema_id?: string | null;
	/** Attachable type (the type of the attachable) */
	attachable_type?: string | null;
	/** The id of the Attachable */
	attachable_id?: string | null;
};

export type FactorialCustomResourcesSchema = {
	/** Schema identifier */
	id?: string | null;
	/** Schema name */
	name?: string | null;
	/** Company identifier where this schema belongs */
	company_id?: string | null;
	/** Manages visibility of the schema */
	hidden?: boolean | null;
	/** Schema position within employee profile */
	position?: number | null;
};

export type FactorialCustomResourcesValue = {
	/** Value identifier */
	id?: string | null;
	/** The identifier of the resource that owns the resource value */
	resource_id?: string | null;
	/** The id of the attached resource like an employee */
	attachable_id?: string | null;
};

export type FactorialDocumentsDocument = {
	/** access identifier of the author, refers to /employees/employees endpoint. */
	author_id?: string | null;
	/** company identifier, refers to /api/me endpoint. */
	company_id?: string | null;
	/** document content type. */
	content_type?: string | null;
	/** creation date of the document. */
	created_at?: string | null;
	/** employee identifier associated to the document. */
	employee_id?: string | null;
	/** document extension. */
	extension?: string | null;
	/** document file size in bytes. */
	file_size?: number | null;
	/** name of the document. */
	filename?: string | null;
	/** folder identifier, references to documents/folders endpoint. */
	folder_id?: string | null;
	/** document identifier. */
	id?: string | null;
	/** flag that indicates if the document is a company document. */
	is_company_document?: boolean | null;
	/** flag that indicates if the document is a management document. */
	is_management_document?: boolean | null;
	/** flag that indicates if the document is pending assignment. */
	is_pending_assignment?: boolean | null;
	/** leave identifier associated to the document, refers to /timeoff/leaves endpoint. */
	leave_id?: string | null;
	/** flag to indicate if the document is public. */
	public?: boolean | null;
	/** document signature status. */
	signature_status?: string | null;
	/** list of signee access identifiers associated to the document, refers to /employees/employees endpoint. */
	signees?: Array<string> | null;
	/** document space. */
	space?: string | null;
	/** last update date of the document. */
	updated_at?: string | null;
	/** deletion date of the document. */
	deleted_at?: string | null;
};

export type FactorialDocumentsFolder = {
	/** Whether the folder is active or not */
	active?: boolean | null;
	/** Company ID of the folder */
	company_id?: string | null;
	/** Folder ID */
	id?: string | null;
	/** Folder name */
	name?: string | null;
	/** Id of the parent folder */
	parent_folder_id?: string | null;
	/** The space of the folder is related to the place where the folder is displayed. */
	space?: string | null;
};

export type FactorialEmployeeUpdatesAbsence = {
	/** Identifier of the absence employee update */
	id?: string | null;
	/** The status of the employee update. */
	status?: string | null;
	/** Employee id of the absence */
	employee_id?: string | null;
	/** Full name of the employee */
	employee_full_name?: string | null;
	/** Indicates if the absence is approved */
	approved?: boolean | null;
	/** A description of the absence */
	description?: string | null;
	/** The start date of the absence */
	start_on?: string | null;
	/** The previous start date of the absence */
	prev_start_on?: string | null;
	/** The end date of the absence */
	finish_on?: string | null;
	/** The previous end date of the absence */
	prev_finish_on?: string | null;
	/** Indicates if the absence is taken as a half-day */
	half_day?: string | null;
	/** The total number of hours taken for the absence, represented in cents */
	hours_amount_in_cents?: number | null;
	/** The id of the leave type */
	leave_type_id?: string | null;
	/** The name of the leave type */
	leave_type_name?: string | null;
};

export type FactorialEmployeeUpdatesContractChange = {
	/** The id of the contract change incidence */
	id?: string | null;
	/** The status of the contract change incidence */
	status?: string | null;
	/** The effective date of the contract */
	effective_on?: string | null;
	/** The start date of the contract */
	starts_on?: string | null;
	/** The end date of the contract */
	ends_on?: string | null;
	/** The employee id */
	employee_id?: string | null;
	/** The job title on the contract change */
	job_title?: string | null;
	/** The job role on the contract change */
	job_role?: string | null;
	/** The job level on the contract change */
	job_level?: string | null;
	/** The payrollable status of the employee on the contract change */
	has_payroll?: boolean | null;
	/** The salary amount on the contract change in cents. */
	salary_amount?: number | null;
	/** The salary payment frequency on the contract change */
	salary_frequency?: string | null;
	/** The working week days on the contract change */
	working_week_days?: string | null;
	/** The working hours on the contract change */
	working_hours?: number | null;
	/** The working hours frequency on the contract change */
	working_hours_frequency?: string | null;
	/** The country on the contract change */
	country?: string | null;
	/** The teleworking status on the contract change */
	es_has_teleworking_contract?: boolean | null;
	/** The cotization group on the contract change */
	es_cotization_group?: number | null;
	/** The contract observations on the contract change */
	es_contract_observations?: string | null;
	/** The job description on the contract change */
	es_job_description?: string | null;
	/** The contract type id on the contract change */
	es_contract_type_id?: string | null;
	/** The contract type name on the contract change */
	es_contract_type_name?: string | null;
	/** The trial period end date on the contract change */
	es_trial_period_ends_on?: string | null;
	/** The working day type id on the contract change */
	es_working_day_type_id?: string | null;
	/** The education level id on the contract change */
	es_education_level_id?: string | null;
	/** The professional category id on the contract change */
	es_professional_category_id?: string | null;
	/** The employee type on the contract change */
	fr_employee_type?: string | null;
	/** The forfait jours status on the contract change */
	fr_forfait_jours?: boolean | null;
	/** The jours par an on the contract change */
	fr_jours_par_an?: number | null;
	/** The coefficient on the contract change */
	fr_coefficient?: string | null;
	/** The level id on the contract change */
	fr_level_id?: string | null;
	/** The level name on the contract change */
	fr_level_name?: string | null;
	/** The step id on the contract change */
	fr_step_id?: string | null;
	/** The step name on the contract change */
	fr_step_name?: string | null;
	/** The mutual id on the contract change */
	fr_mutual_id?: string | null;
	/** The mutual name on the contract change */
	fr_mutual_name?: string | null;
	/** The professional category id on the contract change */
	fr_professional_category_id?: string | null;
	/** The professional category name on the contract change */
	fr_professional_category_name?: string | null;
	/** The work type id on the contract change */
	fr_work_type_id?: string | null;
	/** The work type name on the contract change */
	fr_work_type_name?: string | null;
	compensation_ids?: Array<string> | null;
	/** The contract type id on the contract change */
	fr_contract_type_id?: string | null;
	/** The contract type name on the contract change */
	fr_contract_type_name?: string | null;
	/** The contract type id on the contract change */
	de_contract_type_id?: string | null;
	/** The contract type name on the contract change */
	de_contract_type_name?: string | null;
	/** The contract type id on the contract change */
	pt_contract_type_id?: string | null;
	/** The contract type name on the contract change */
	pt_contract_type_name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type FactorialEmployeeUpdatesNewHire = {
	/** The id of the new hire incidence */
	id?: string | null;
	/** The status of the new hire incidence */
	status?: string | null;
	/** The employee id of the new hire */
	employee_id?: string | null;
	/** name of the employee. */
	first_name?: string | null;
	/** last name of the employee. */
	last_name?: string | null;
	/** The birth name of the new hire */
	birth_name?: string | null;
	/** national identifier number. */
	identifier?: string | null;
	/** type of identifier (ex passport). */
	identifier_type?: string | null;
	/** payroll identifier. */
	payroll_identifier?: string | null;
	/** personal email of the employee. */
	work_email?: string | null;
	/** phone number of the employee. */
	phone_number?: string | null;
	/** gender of the employee (male | female). */
	gender?: string | null;
	/** job title of the employee. */
	job_title?: string | null;
	/** address of the employee. */
	address?: string | null;
	/** city of the employee. */
	city?: string | null;
	/** country code of the employee (Spain ES, United Kingdom GB). */
	country?: string | null;
	/** state/province/region of the employee. */
	state?: string | null;
	/** postal code of the employee. */
	postal_code?: string | null;
	/** birthday of the employee. */
	date_of_birth?: string | null;
	/** nationality country code of the employee (Spain ES, United Kingdom GB). */
	nationality?: string | null;
	start_date?: string | null;
	contract_effective_date?: string | null;
	contract_end_date?: string | null;
	/** bank account number of the employee. */
	bank_account?: string | null;
	/** salary amount in cents. */
	salary_amount_in_cents?: number | null;
	salary_frequency?: string | null;
	working_hours?: number | null;
	working_hours_frequency?: string | null;
	/** social security number of the employee. */
	social_security_number?: string | null;
	/** manager id of the employee, you can get the manager id from employees endpoint. */
	manager_id?: string | null;
	tax_id?: string | null;
	/** The legal entity id of the new hire */
	legal_entity_id?: string | null;
	/** workplace id of the employee. */
	workplace_id?: string | null;
};

export type FactorialEmployeeUpdatesPersonalChange = {
	/** The id of the new hire incidence */
	id?: string | null;
	/** The status of the new hire incidence */
	status?: string | null;
	/** The employee id of the new hire */
	employee_id?: string | null;
	/** personal email of the employee. */
	work_email?: string | null;
	/** phone number of the employee. */
	phone_number?: string | null;
	/** type of identifier (ex passport). */
	identifier_type?: string | null;
	/** national identifier number. */
	identifier?: string | null;
	/** social security number of the employee. */
	social_security_number?: string | null;
	tax_id?: string | null;
	/** name of the employee. */
	first_name?: string | null;
	/** last name of the employee. */
	last_name?: string | null;
	/** gender of the employee (male | female). */
	gender?: string | null;
	/** birthday of the employee. */
	date_of_birth?: string | null;
	/** nationality country code of the employee (Spain ES, United Kingdom GB). */
	nationality?: string | null;
	/** address line 1 of the employee. */
	address_line_1?: string | null;
	/** address line 1 of the employee. */
	address_line_2?: string | null;
	/** postal code of the employee. */
	postal_code?: string | null;
	/** city of the employee. */
	city?: string | null;
	/** state/province/region of the employee. */
	state?: string | null;
	/** country code of the employee (Spain ES, United Kingdom GB). */
	country?: string | null;
	/** bank account number of the employee. */
	bank_number?: string | null;
	/** job title of the employee. */
	job_title?: string | null;
	/** workplace id of the employee. */
	workplace_id?: string | null;
};

export type FactorialEmployeeUpdatesSummary = {
	id?: string | null;
	employee_id?: string | null;
	legal_entity_id?: string | null;
	status?: string | null;
	type?: string | null;
	starts_on?: string | null;
	ends_on?: string | null;
	created_at?: string | null;
};

export type FactorialEmployeeUpdatesTermination = {
	/** ID of the termination */
	id?: string | null;
	/** Status of the termination */
	status?: string | null;
	/** Employee ID */
	employee_id?: string | null;
	/** Date terminated on */
	terminated_on?: string | null;
	/** End date of contract (employment end). Users can still have have access to Factorial after this date. To revoke access, use the terminated_on field. */
	contract_end_date?: string | null;
	/** Reason for the termination */
	termination_reason?: string | null;
	/** Observations about the termination */
	termination_observations?: string | null;
	/** Legal entity ID */
	legal_entity_id?: string | null;
	/** Remaining holidays */
	remaining_holidays?: Array<{
		name?: string | null;
		available_days?: string | null;
	}> | null;
	/** Termination reason type */
	termination_reason_type?: string | null;
	/** The description of the termination type. */
	termination_type_description?: string | null;
};

export type FactorialEmployeesEmployee = {
	/** id of the employee. */
	id?: string | null;
	/** access_id associated to the employee. */
	access_id?: string | null;
	/** name of the employee. */
	first_name?: string | null;
	/** last name of the employee. */
	last_name?: string | null;
	/** full name of the employee. */
	full_name?: string | null;
	/** nickname of the employee or a name that defines the employee better. */
	preferred_name?: string | null;
	/** Birthname of the employee. */
	birth_name?: string | null;
	/** gender of the employee (male | female). */
	gender?: string | null;
	/** national identifier number. */
	identifier?: string | null;
	/** type of identifier (ex passport). */
	identifier_type?: string | null;
	/** company communications email of the employee (falls back to the login email). Not the personal email. */
	email?: string | null;
	/** email associated to the session. */
	login_email?: string | null;
	/** birthday of the employee. */
	birthday_on?: string | null;
	/** nationality country code of the employee (Spain ES, United Kingdom GB). */
	nationality?: string | null;
	/** address of the employee. */
	address_line_1?: string | null;
	/** secondary address of the employee. */
	address_line_2?: string | null;
	/** postal code of the employee. */
	postal_code?: string | null;
	/** city of the employee. */
	city?: string | null;
	/** state/province/region of the employee. */
	state?: string | null;
	/** country code of the employee (Spain ES, United Kingdom GB). */
	country?: string | null;
	/** bank account number of the employee. */
	bank_number?: string | null;
	/** code to identify banks and financial institutions globally. */
	swift_bic?: string | null;
	/** bank number format. */
	bank_number_format?: string | null;
	/** id of the company to which the employee belongs (not editable). */
	company_id?: string | null;
	/** legal entity of the employee, references to companies/legal_entities. */
	legal_entity_id?: string | null;
	/** location id of the employee, references to locations/locations. */
	location_id?: string | null;
	/** Default work area ID for the employee at the default workplace. References locations/work_areas. */
	default_work_area_id?: string | null;
	/** creation date of the employee. */
	created_at?: string | null;
	/** date of last modification of the employee */
	updated_at?: string | null;
	/** social security number of the employee. */
	social_security_number?: string | null;
	/** is the employee being terminated? */
	is_terminating?: boolean | null;
	/** termination date of the employee. */
	terminated_on?: string | null;
	/** termination reason type of the employee */
	termination_reason_type?: string | null;
	/** A reason for the termination. */
	termination_reason?: string | null;
	/** observations about the termination. */
	termination_observations?: string | null;
	/** manager id of the employee, you can get the manager id from employees endpoint. */
	manager_id?: string | null;
	/** Timeoff manager id of the employee. */
	timeoff_manager_id?: string | null;
	/** phone number of the employee. */
	phone_number?: string | null;
	/** identity number or string used inside a company to internally identify the employee. */
	company_identifier?: string | null;
	/** age of the employee. */
	age_number?: number | null;
	/** The description of the termination type. */
	termination_type_description?: string | null;
	/** name of the employee contact. */
	contact_name?: string | null;
	/** phone number of the employee contact . */
	contact_number?: string | null;
	/** personal (non-corporate) email of the employee, shown as "Personal email" in the profile. */
	personal_email?: string | null;
	/** date since when the employee is working in the company. */
	seniority_calculation_date?: string | null;
	/** Confirmed email address for company communications and notifications. Separate from login email, used for internal company announcements. */
	communications_email?: string | null;
	/** unconfirmed communications email address for the employee. */
	unconfirmed_communications_email?: string | null;
	/** pronouns that an employee uses to define themselves. */
	pronouns?: string | null;
	/** status of the employee, true when active, false when terminated. */
	active?: boolean | null;
	/** officially certified level of disability granted by public administration for individuals with physical or mental impairments, expressed in cents */
	disability_percentage_cents?: number | null;
	/** identifier expiration date */
	identifier_expiration_date?: string | null;
	/** employee included in a time tracking policy. */
	attendable?: boolean | null;
	/** Country of birth of the employee. */
	country_of_birth?: string | null;
	/** Birthplace of the employee. */
	birthplace?: string | null;
};

export type FactorialExpensesExpensable = {
	/** Unique identifier for the expensable */
	id?: string | null;
	/** Type of the expensable. Can be either "expense" or "mileage" or "perdiem" */
	type?: string | null;
	/** The ID of the company that owns the expensable */
	company_id?: string | null;
	/** The ID of the employee that owns the expensable */
	employee_id?: string | null;
	/** The ID of the expense report (group of expensables submitted together) this expensable was submitted in, if any */
	group_id?: string | null;
	/** The optional ID of the legal entity that the expensable belongs to */
	legal_entity_id?: string | null;
	/** The date and time when the expensable was created */
	created_at?: string | null;
	/** The optional amount in cents */
	amount?: number | null;
	/** The currency code in ISO 4217 format */
	currency?: string | null;
	/** The lifecycle status of the expensable in the review/payment flow */
	status?: string | null;
	/** The optional description of the expensable */
	description?: string | null;
	/** The optional ID of the employee that reported the expensable */
	reporter_id?: string | null;
	/** The optional date and time when the status was last updated */
	status_updated_at?: string | null;
	/** The optional date and time when the expensable was effective */
	effective_on?: string | null;
	/** The date and time the expensable was submitted for review. Null while it is a draft; set at submission and never cleared afterwards. Compare it with `effective_on` to measure how late a document was submitted. */
	review_request_at?: string | null;
	/** The optional date and time when the expensable was set as paid */
	paid_at?: string | null;
	/** The date and time when the expensable was last updated */
	updated_at?: string | null;
	/** The optional reimbursable amount in cents */
	reimbursable_amount?: number | null;
	/** The optional reimbursable currency code in ISO 4217 format */
	reimbursable_currency?: string | null;
	/** The optional reimbursement method */
	reimbursement_method?: string | null;
	/** The optional internal reference of the expensable */
	internal_reference?: string | null;
	/** The ID of the receipt-backed expense detail record; set only when `type` is "expense" */
	expense_id?: string | null;
	/** The ID of the mileage claim detail record; set only when `type` is "mileage" */
	mileage_id?: string | null;
	/** The ID of the per-diem allowance detail record; set only when `type` is "perdiem" */
	per_diem_id?: string | null;
	/** The ID of the budget this expensable draws from, when one is linked */
	budget_id?: string | null;
	/** The ID of the project this expensable is charged to, when one is linked */
	project_id?: string | null;
	/** The IDs of the cost centers the expensable's cost is allocated to */
	cost_center_ids?: Array<string> | null;
};

export type FactorialExpensesExpense = {
	/** The id of the expense */
	id?: string | null;
	/** The id of the expense's owner */
	employee_id?: string | null;
	/** The id of the expense's company */
	company_id?: string | null;
	/** The id of the card payment */
	card_payment_id?: string | null;
	/** The id of the dispute */
	dispute_id?: string | null;
	/** The id of the expensable */
	expenses_expensable_id?: string | null;
	/** The name of the merchant */
	merchant_name?: string | null;
	/** The merchant name as typed by the employee, when they corrected or filled it manually (takes precedence over the extracted `merchant_name`) */
	user_merchant?: string | null;
	/** The tax identification number of the merchant */
	merchant_tin?: string | null;
	/** The category of the expense */
	category?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** The subcategory of the expense */
	subcategory?: string | null;
	/** How the expense was created, one of 'manual', 'automatic' or 'travelperk' */
	creation_type?: string | null;
	/** The reference of the expense */
	reference?: string | null;
	/** The total amount in cents */
	amount?: number | null;
	/** The currency of the expense */
	currency?: string | null;
	/** The lifecycle status of the expense in the review/payment flow */
	status?: string | null;
	/** The description of the expense */
	description?: string | null;
	/** The date when the expense was made */
	effective_on?: string | null;
	/** The date and time when the expense was reviewed */
	review_request_at?: string | null;
	/** The date and time when the status was updated */
	status_updated_at?: string | null;
	/** The files of the expense */
	files?: Array<{
		id?: string | null;
		filename?: string | null;
		url?: string | null;
		download_url?: string | null;
		byte_size?: number | null;
		content_type?: string | null;
	}> | null;
	/** The id of the external authorization */
	external_authorization_id?: string | null;
	/** The id of the card */
	expenses_card_id?: string | null;
	/** The card of the expense */
	card?: {
		last4?: string | null;
		card_type?: string | null;
	} | null;
	/** The id of the document */
	document_id?: string | null;
	/** The signed document of the expense */
	signed_document?: {
		id?: string | null;
		file?: {
			id?: string | null;
			filename?: string | null;
			url?: string | null;
			download_url?: string | null;
			byte_size?: number | null;
			content_type?: string | null;
		} | null;
		original_files?: Array<{
			id?: string | null;
			filename?: string | null;
			url?: string | null;
			download_url?: string | null;
			byte_size?: number | null;
			content_type?: string | null;
		}> | null;
		signed_for_organization?: string | null;
		created_at?: string | null;
		signing?: boolean | null;
	} | null;
	/** The access token of the expense */
	access_token?: string | null;
	/** The date and time when the expense was paid */
	paid_at?: string | null;
	/** Number of the financial document associated to the expense */
	document_number?: string | null;
	/** Type of the financial document associated to the expense */
	document_type?: string | null;
	/** The payment of the expense */
	payment?: string | null;
	/** The method of the payment */
	payment_method?: string | null;
	/** The exchange rate of the payment */
	exchange_rate?: number | null;
	/** The currency of the reimbursable amount */
	reimbursable_currency?: string | null;
	/** The optional reimbursable amount in cents */
	reimbursable_amount?: number | null;
	/** The taxes of the expense */
	taxes?: Array<{
		type?: string | null;
		amount?: number | null;
		percentage?: number | null;
		base_amount?: number | null;
	}> | null;
	/** The id of the expense category the expense is classified under (company-configurable catalogue) */
	category_id?: string | null;
	/** The id of the ledger account */
	ledger_account_id?: string | null;
	/** The id of the budget associated with this expense */
	budget_id?: string | null;
	/** The id of the project associated with this expense */
	project_id?: string | null;
	/** Array of cost center IDs associated with this expense */
	cost_center_ids?: Array<string> | null;
};

export type FactorialExpensesMileage = {
	/** Unique identifier for the mileage */
	id?: string | null;
	/** The ID of the employee that owns the mileage */
	employee_id?: string | null;
	/** The ID of the company that owns the mileage */
	company_id?: string | null;
	/** The ID of the expensable associated with this mileage */
	expenses_expensable_id?: string | null;
	/** The category of the mileage */
	category?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** The subcategory of the mileage */
	subcategory?: string | null;
	/** The ID of the category */
	category_id?: string | null;
	/** The amount in cents */
	amount?: number | null;
	/** The currency code in ISO 4217 format */
	currency?: string | null;
	/** The amount to be reimbursed for the mileage in cents. */
	reimbursable_amount?: number | null;
	/** The currency for the reimbursable amount. */
	reimbursable_currency?: string | null;
	/** The status of the mileage */
	status?: string | null;
	/** The distance travelled, expressed in `units` */
	mileage?: number | null;
	/** The distance unit `mileage` is expressed in (e.g. km) */
	units?: string | null;
	/** The reimbursement rate per distance unit, in `currency` */
	rate?: string | null;
	/** The distance unit the `rate` is denominated in (e.g. mi). The distance is converted into this unit before the rate is applied. */
	rate_measurement_unit?: string | null;
	/** The origin location */
	from?: string | null;
	/** The destination location */
	to?: string | null;
	/** The description of the mileage */
	description?: string | null;
	/** The date when the mileage was effective */
	effective_on?: string | null;
	/** The date when the mileage was requested for review */
	review_request_at?: string | null;
	/** The files associated with the mileage */
	files?: Array<{
		id?: string | null;
		filename?: string | null;
		url?: string | null;
		download_url?: string | null;
		byte_size?: number | null;
		content_type?: string | null;
	}> | null;
	/** The date when the mileage was paid */
	paid_at?: string | null;
	/** The payment method */
	payment?: string | null;
	/** The ID of the ledger account */
	ledger_account_id?: string | null;
	/** Indicates if the mileage is a round trip */
	round_trip?: boolean | null;
	/** The longitude of the origin of the mileage */
	origin_longitude?: string | null;
	/** The latitude of the origin of the mileage */
	origin_latitude?: string | null;
	/** The longitude of the destination of the mileage */
	destination_longitude?: string | null;
	/** The latitude of the destination of the mileage */
	destination_latitude?: string | null;
	/** The calculated mileage between origin and destination in decameters/10-milers */
	calculated_mileage?: number | null;
	/** The id of the budget associated with this mileage */
	budget_id?: string | null;
	/** The id of the project associated with this mileage */
	project_id?: string | null;
	/** Array of cost center IDs associated with this mileage */
	cost_center_ids?: Array<string> | null;
};

export type FactorialExpensesPerDiem = {
	/** The ID of the per diem. */
	id?: string | null;
	/** The ID of the employee the per diem is for. */
	employee_id?: string | null;
	/** The ID of the company the per diem is for. */
	company_id?: string | null;
	/** The ID of the expensable the per diem is for. */
	expenses_expensable_id?: string | null;
	/** The last day of the trip the allowance covers. */
	end_date?: string | null;
	/** The first day of the trip the allowance covers. */
	start_date?: string | null;
	/** The location the per diem is from. */
	from?: string | null;
	/** The location the per diem is to. */
	to?: string | null;
	/** The name of the trip. */
	trip_name?: string | null;
	/** The ID of the ledger account the per diem is for. */
	ledger_account_id?: string | null;
	/** The total allowance amount in cents. */
	amount?: number | null;
	/** The currency code in ISO 4217 format. */
	currency?: string | null;
	/** The amount to be reimbursed by the per diem in cents. */
	reimbursable_amount?: number | null;
	/** The currency for the reimbursable amount. */
	reimbursable_currency?: string | null;
	/** The payment method for the per diem. */
	payment?: string | null;
	/** The date the per diem was paid. */
	paid_at?: string | null;
	/** The files attached to the per diem. */
	files?: Array<{
		id?: string | null;
		filename?: string | null;
		url?: string | null;
		download_url?: string | null;
		byte_size?: number | null;
		content_type?: string | null;
	}> | null;
	/** The date the per diem was requested for review. */
	review_request_at?: string | null;
	/** The date the per diem is effective on. */
	effective_on?: string | null;
	/** The description of the per diem. */
	description?: string | null;
	/** The category of the per diem. */
	category?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** The subcategory of the per diem. */
	subcategory?: string | null;
	/** The status of the per diem. */
	status?: string | null;
	/** The id of the budget associated with this per diem */
	budget_id?: string | null;
	/** The id of the project associated with this per diem */
	project_id?: string | null;
	/** Array of cost center IDs associated with this per diem */
	cost_center_ids?: Array<string> | null;
	/** The rates for the per diem. */
	rates?: Array<{
		id?: string | null;
		expenses_per_diem_id?: string | null;
		rate_configuration_id?: string | null;
		total_days?: number | null;
		total_amount_cents?: number | null;
	}> | null;
};

export type FactorialFinanceAccount = {
	/** Unique identifier in factorial for the ledger account */
	id?: string | null;
	/** Name of the ledger account */
	name?: string | null;
	/** Legal entity ID of the ledger account */
	legal_entity_id?: string | null;
	/** Number of the ledger account */
	number?: string | null;
	/** Whether the ledger account is disabled */
	disabled?: boolean | null;
	/** Type of the ledger account */
	type?: string | null;
	/** Id of the ledger account on the external system */
	external_id?: string | null;
	/** Last updated date of the ledger account */
	updated_at?: string | null;
};

export type FactorialFinanceAccountingSetting = {
	/** Identifier for the AccountingSetting. */
	id?: string | null;
	/** External ID for the accounting setting. */
	external_id?: string | null;
	/** ID of the associated Company. */
	company_id?: string | null;
	/** ID of the associated Legal Entity. */
	legal_entity_id?: string | null;
	/** Timestamp when the accounting setting was last updated. */
	updated_at?: string | null;
	/** Default account for purchase invoices. */
	default_account_for_purchase_invoices_id?: string | null;
	/** Default account for vendors. */
	default_account_for_vendors_id?: string | null;
	/** Default account for banks. */
	default_account_for_banks_id?: string | null;
	/** Default suspense account. */
	default_account_for_suspense_id?: string | null;
	/** Default account for expenses. */
	default_account_for_expenses_id?: string | null;
	/** Default account for employees. */
	default_account_for_employees_id?: string | null;
	/** Default account for sale invoices. */
	default_account_for_sale_invoices_id?: string | null;
	/** Default account for clients. */
	default_account_for_clients_id?: string | null;
	/** Default account for benefits. */
	default_account_for_benefits_id?: string | null;
};

export type FactorialFinanceBudgetOption = {
	/** Unique identifier for the budget option */
	id?: string | null;
	/** Name of the budget option */
	name?: string | null;
	/** Description of the budget option */
	description?: string | null;
	/** Currency of the budget option */
	currency?: string | null;
	/** Legal entity ID of the budget option */
	legal_entity_id?: string | null;
};

export type FactorialFinanceCategory = {
	/** Unique identifier for the category */
	id?: string | null;
	/** The category's display name — the one shown in the UI and the one a person will call it by. It is the company's own label when they renamed the category, otherwise the translated default name. Match on this, never on `identifier`, which is a stable internal key that need not resemble the name… */
	label?: string | null;
	/** Default translated label for the category */
	default_label?: string | null;
	/** Parent category ID (null for main categories) */
	parent_category_id?: string | null;
	/** Stable internal key for the category, for callers that hold one. NOT a display name and not derivable from one — `restaurants` is shown to everyone as "Meals" — so never present it to a user or match a user's wording against it; use `label` for both. */
	identifier?: string | null;
	/** Whether the category is visible */
	visible?: boolean | null;
	/** Whether the category is enabled */
	enabled?: boolean | null;
	/** Display position of the category */
	position?: number | null;
};

export type FactorialFinanceContact = {
	/** Unique identifier for the Contact. */
	id?: string | null;
	/** The commercial name of the Contact. */
	name?: string | null;
	/** The official or legal name of the Contact. */
	legal_name?: string | null;
	/** Tax identification number assigned to the Contact. */
	tax_id?: string | null;
	/** The address object containing street, city, etc. */
	address?: {
		/** Street address line 1. */
		line1?: string | null;
		/** Street address line 2 or additional info. */
		line2?: string | null;
		/** City where the Contact is located. */
		city?: string | null;
		/** Postal or ZIP code. */
		postal_code?: string | null;
		/** State or region for the Contact. */
		state?: string | null;
		/** Two-letter ISO country code. */
		country_code?: string | null;
	} | null;
	/** The external id of the contact. */
	external_id?: string | null;
	/** Timestamp when the Contact was last updated. */
	updated_at?: string | null;
	/** International Bank Account Number if provided. */
	iban?: string | null;
	/** Bank or branch code for the Contact if relevant. */
	bank_code?: string | null;
	/** Preferred payment method for the Contact (e.g. wire_transfer, paypal). */
	preferred_payment_method?: string | null;
	/** The website of the Contact. */
	website?: string | null;
	/** The email of the Contact. */
	email?: string | null;
	/** The phone number of the Contact. */
	phone_number?: string | null;
};

export type FactorialFinanceCostCenter = {
	/** Factorial id of the cost center. */
	id?: string | null;
	/** Name of the cost center. */
	name?: string | null;
	/** Company id the cost center belongs to. */
	company_id?: string | null;
	/** Legal entity id the cost center belongs to. */
	legal_entity_id?: string | null;
	/** Optional unique code of the cost center. */
	code?: string | null;
	/** Optional free text describing the cost center. */
	description?: string | null;
	/** Number of employees currently assigned to the cost center. */
	active_employees_count?: number | null;
	/** Number of employees ever assigned to the cost center. */
	historical_employees_count?: number | null;
	/** Whether the cost center is active or inactive. */
	status?: string | null;
	/** Date the cost center was deactivated, if inactive. */
	deactivation_date?: string | null;
};

export type FactorialFinanceCostCenterMembership = {
	/** The unique identifier of the cost center membership */
	id?: string | null;
	/** The identifier of the associated employee */
	employee_id?: string | null;
	/** The identifier of the associated cost center */
	cost_center_id?: string | null;
	/** The date the employee started being assigned to the cost center */
	start_date?: string | null;
	/** The date the em'ployee stopped being assigned to the cost center */
	end_date?: string | null;
	/** The percentage allocation of the employee to the cost center */
	percentage?: number | null;
};

export type FactorialFinanceFinancialDocument = {
	/** Factorial unique identifier for the financial document. */
	id?: string | null;
	/** Sum of the line items before taxes, in cents. Use `total_amount_cents` for what is actually payable. */
	net_amount_cents?: number | null;
	/** Total payable on the document, taxes included, in cents. */
	total_amount_cents?: number | null;
	/** Number the issuer printed on the document; for a purchase, the vendor's own invoice number. Not a Factorial identifier: on a purchase it is only unique per vendor, so the same number can legitimately appear on documents from two different vendors. */
	document_number?: string | null;
	/** ISO 4217 code of the currency the document is issued in, such as EUR or USD. Every amount on the document is expressed in it, so comparing amounts across documents without checking this is unsafe. */
	currency?: string | null;
	/** Where the document stands on its way to being paid: `processing` while it is still being prepared, `review` while it awaits review (the value is `review`, never `pending`), `sent_to_pay` once it has been sent for payment, and `paid`. This is not an approval state: a document generated from an… */
	status?: string | null;
	/** Date the payment falls due, as stated on the document. */
	due_date?: string | null;
	/** Date the issuer put on the document. Distinct from `created_at`, which is when it reached Factorial; a document can arrive weeks after it was issued. */
	document_date?: string | null;
	/** Factorial unique identifier for the legal entity of the financial document. */
	legal_entity_id?: string | null;
	/** Factorial unique identifier for the vendor of the financial document. */
	vendor_id?: string | null;
	/** File attached. */
	file?: {
		id?: string | null;
		filename?: string | null;
		url?: string | null;
		size?: number | null;
		content_type?: string | null;
		created_at?: string | null;
	} | null;
	/** Updation date. */
	updated_at?: string | null;
	/** Taxes. */
	taxes?: Array<{
		amount_cents?: number | null;
		percentage?: number | null;
		base_amount_cents?: number | null;
		type?: string | null;
		tax_type_id?: string | null;
		tax_type_name?: string | null;
		tax_rates?: Array<{
			percentage?: number | null;
		}> | null;
	}> | null;
	/** When the document was fully matched against bank transactions. Null while any part of it remains unreconciled. */
	fully_reconciled_at?: string | null;
	/** When the document was posted to accounting. Only possible once `validated_at` is set. */
	recorded_at?: string | null;
	/** Factorial unique identifier for the duplicate financial document. */
	duplicate_financial_document_id?: string | null;
	/** When a person confirmed the document data is correct. Validation is what unlocks recording and payment; it is not an approval decision, and says nothing about whether the spend was authorised. */
	validated_at?: string | null;
	/** Factorial unique identifier of the employee who validated the document. */
	validated_by_id?: string | null;
	/** One of `invoice`, `receipt` or `credit_note`. A document generated from an expense is typed automatically and can flip between `receipt` and `invoice` when the employee edits the expense. */
	document_type?: string | null;
	/** Factorial unique identifier for the parent financial document of the financial document. */
	parent_financial_document_id?: string | null;
	/** Sum of every tax charged on the document, in cents. */
	taxes_total_amount_cents?: number | null;
	/** Name of the entity issuing the financial document. */
	issuer_name?: string | null;
	/** First line of the issuer's address. */
	issuer_address_line_1?: string | null;
	/** Second line of the issuer's address. */
	issuer_address_line_2?: string | null;
	/** City of the issuer's address. */
	issuer_city?: string | null;
	/** Postal code of the issuer's address. */
	issuer_postal_code?: string | null;
	/** State or province of the issuer's address. */
	issuer_state?: string | null;
	/** Country code of the issuer's address. */
	issuer_country_code?: string | null;
	/** Tax identification number of the issuer. */
	issuer_tax_id?: string | null;
	/** Name of the entity receiving the financial document. */
	recipient_name?: string | null;
	/** First line of the recipient's address. */
	recipient_address_line_1?: string | null;
	/** Second line of the recipient's address. */
	recipient_address_line_2?: string | null;
	/** City of the recipient's address. */
	recipient_city?: string | null;
	/** Postal code of the recipient's address. */
	recipient_postal_code?: string | null;
	/** State or province of the recipient's address. */
	recipient_state?: string | null;
	/** Country code of the recipient's address. */
	recipient_country_code?: string | null;
	/** Tax identification number of the recipient. */
	recipient_tax_id?: string | null;
};

export type FactorialFinanceJournalEntry = {
	/** Journal entry ID */
	id?: string | null;
	/** Incremental number assigned to the journal entry */
	number?: number | null;
	/** Timestamp when the journal entry was published. */
	published_at?: string | null;
	/** Journal entry type (e.g. bank, invoice, tax) */
	type?: string | null;
	/** Source id related with this journal entry */
	source_id?: string | null;
	/** Source type related with this journal entry */
	source_type?: string | null;
	/** Date of the associate source */
	reference_date?: string | null;
	/** Description of the journal entry */
	description?: string | null;
	/** The associated Legal Entity ID */
	legal_entity_id?: string | null;
	/** External identifier for the journal entry */
	external_id?: string | null;
	/** The status of the journal entry (draft, published, etc.) */
	status?: string | null;
	/** Timestamp when the journal entry was last updated. */
	updated_at?: string | null;
};

export type FactorialFinanceJournalLine = {
	/** Factorial id */
	id?: string | null;
	/** Sequential number assigned to the line */
	number?: number | null;
	/** The debit amount in cents */
	debit_amount_cents?: number | null;
	/** The credit amount in cents */
	credit_amount_cents?: number | null;
	/** ID of the parent journal entry */
	journal_entry_id?: string | null;
	/** ID of the associated account */
	account_id?: string | null;
	/** Timestamp when the journal line was reconciled */
	fully_reconciled_at?: string | null;
	/** External identifier for the journal line */
	external_id?: string | null;
	/** Timestamp when the journal line was last updated. */
	updated_at?: string | null;
};

export type FactorialFinanceLedgerAccountResource = {
	/** Factorial unique identifier. */
	id?: string | null;
	/** Ledger account resource type. */
	resource_type?: string | null;
	/** Factorial unique identifier of the resource associated to the ledger account resource. */
	resource_id?: string | null;
	/** Factorial Ledger Account identifier. */
	account_id?: string | null;
	/** Ledger account balance type. */
	balance_type?: string | null;
	/** Last time the resource was updated. */
	updated_at?: string | null;
	/** External identifier. */
	external_id?: string | null;
	/** Factorial unique identifier of the Legal entity. */
	legal_entity_id?: string | null;
};

export type FactorialFinanceTaxRate = {
	/** Factorial id */
	id?: string | null;
	/** Specifies the numerical percentage for the tax rate between -1 and 1. */
	rate?: number | null;
	/** An optional text describing the tax rate's purpose or context. */
	description?: string | null;
	/** The identifier of the related TaxType record. */
	tax_type_id?: string | null;
	/** The external id of the tax rate. */
	external_id?: string | null;
	/** Last update date of the tax rate. */
	updated_at?: string | null;
};

export type FactorialFinanceTaxType = {
	/** Factorial id */
	id?: string | null;
	/** The name assigned to the tax type. */
	name?: string | null;
	/** The tax category used to distinguish different tax kinds. */
	type?: string | null;
	/** The country code where this tax type applies. */
	country_code?: string | null;
	/** The external id of the tax type. */
	external_id?: string | null;
	/** Last update date of the tax type. */
	updated_at?: string | null;
};

export type FactorialHolidaysCompanyHoliday = {
	/** Company holiday id */
	id?: string | null;
	/** Related location id */
	location_id?: string | null;
	/** Company holiday summary */
	summary?: string | null;
	/** Company holiday description */
	description?: string | null;
	/** Company holiday date */
	date?: string | null;
	/** If the company holiday is half-day and which part of the day */
	half_day?: string | null;
};

export type FactorialIntegrationsSyncRun = {
	/** Identifier of the sync run */
	id?: string | null;
	/** Status of the sync run */
	status?: string | null;
	/** Timestamp when the sync run started */
	started_at?: string | null;
	/** Timestamp when the sync run finished */
	finished_at?: string | null;
	/** Scope of this sync run. Holds `from` and `to`, the inclusive ISO-8601 dates of the period it covers; either key is absent when unknown, and the object is empty when the run is not date-scoped. */
	context?: {
		from?: string | null;
		to?: string | null;
	} | null;
	/** Identifier of the company */
	company_id?: string | null;
	/** UUID of the marketplace integration */
	integration_uuid?: string | null;
};

export type FactorialIntegrationsSyncableState = {
	/** Identifier of the syncable state */
	id?: string | null;
	/** Identifier of the Factorial record this state is linked to */
	syncable_id?: string | null;
	/** The resource of the linked record, in "namespace/resource" form. Combined with syncable_id, uniquely identifies the Factorial record this state is linked to. */
	resource_syncable_type?: string | null;
	/** UUID of the marketplace integration */
	integration_uuid?: string | null;
	/** Synchronization status of the record */
	status?: string | null;
	/** Error or validation messages of the syncable state */
	error_messages?: Array<{
		key?: string | null;
		value?: string | null;
	}> | null;
	/** Timestamp of the last status change */
	status_updated_at?: string | null;
	/** Identifier of the record in the external system */
	external_identifier?: string | null;
	/** Timestamp when the linked Factorial record was deleted, if any */
	syncable_deleted_at?: string | null;
	/** The type of synchronization this state represents, in "namespace/resource" form. Describes what is being synced independently of the resource_syncable_type that carries the id. */
	sync_type?: string | null;
};

export type FactorialIntegrationsSyncableSyncRun = {
	/** Identifier of the syncable sync run */
	id?: string | null;
	/** Status of the syncable sync run */
	status?: string | null;
	/** Error or validation messages of the syncable sync run */
	error_messages?: Array<{
		key?: string | null;
		value?: string | null;
	}> | null;
	/** Identifier of the sync run */
	sync_run_id?: string | null;
	/** Identifier of the syncable state this run item is linked to. Refers to the integrations/syncable_state resource */
	syncable_state_id?: string | null;
	/** Identifier of the company */
	company_id?: string | null;
};

export type FactorialItManagementAssetCategory = {
	/** Asset category identifier */
	id?: string | null;
	/** Parent category identifier. NULL for top-level groups. */
	parent_id?: string | null;
	/** Unique catalog key (e.g. 'it', 'it.laptop') */
	key?: string | null;
	/** Human-readable name */
	name?: string | null;
	/** Display order within its parent */
	position?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type FactorialItManagementItAsset = {
	/** IT Asset identifier */
	id?: string | null;
	/** Company identifier */
	company_id?: string | null;
	/** IT Asset Model identifier */
	it_asset_model_id?: string | null;
	/** Serial number of the IT asset */
	serial_number?: string | null;
	/** Status of the IT asset. Possible values: - `assigned`: Asset is assigned to an employee - `in_stock`: Asset is available in inventory - `maintenance`: Asset is under maintenance or repair - `retired`: Asset has been retired or decommissioned Note: Not all status transitions are allowed. For… */
	status?: string | null;
	/** Owner (employee) identifier */
	owner_id?: string | null;
	/** Location identifier */
	location_id?: string | null;
	/** Workplace identifier */
	workplace_id?: string | null;
	/** Team identifier */
	team_id?: string | null;
	/** Purchase date of the IT asset */
	purchase_date?: string | null;
	/** Purchase price in cents */
	purchase_price_cents?: number | null;
	/** Currency of the purchase price */
	currency?: string | null;
	/** Warranty end date of the IT asset */
	warranty_end_date?: string | null;
	/** Label of the IT asset */
	label?: string | null;
	/** Notes about the IT asset */
	notes?: string | null;
	/** Creation date of the IT asset */
	created_at?: string | null;
	/** Last update date of the IT asset */
	updated_at?: string | null;
	/** Timestamp when the IT asset was soft deleted */
	discarded_at?: string | null;
};

export type FactorialItManagementItAssetModel = {
	/** IT Asset Model identifier */
	id?: string | null;
	/** Deprecated: legacy IT-only type. Possible values are 'laptop', 'desktop', 'tablet', 'phone', 'screen', 'mouse', 'keyboard', 'headset', 'other'. Use `subtype`/`asset_category_id` instead, which cover the full catalog (IT and beyond). */
	type_name?: string | null;
	/** Company identifier */
	company_id?: string | null;
	/** Brand of the IT asset model */
	brand?: string | null;
	/** Name/model of the IT asset */
	name?: string | null;
	/** FK to the leaf AssetCategory (Subtype). NULL if not yet categorised. */
	asset_category_id?: string | null;
	/** Creation date of the IT asset model */
	created_at?: string | null;
	/** Last update date of the IT asset model */
	updated_at?: string | null;
};

export type FactorialJobCatalogLevel = {
	/** identifier for the job catalog level. */
	id?: string | null;
	/** identifier for the job catalog role. */
	role_id?: string | null;
	/** Level name. */
	name?: string | null;
	/** Role name. */
	role_name?: string | null;
	/** Sort order of the level within its role (lower is more junior). */
	order?: number | null;
	/** Whether this level is archived. */
	archived?: boolean | null;
	/** Shows if the level is the default one. */
	is_default?: boolean | null;
};

export type FactorialJobCatalogNode = {
	/** Type of the node. */
	type?: string | null;
	/** UUIDs of the node. */
	uuid?: string | null;
	/** UUID of the parent node. */
	ancestor_uuid?: string | null;
	/** Name of the node. */
	name?: string | null;
	/** Description of the node in the Job Catalog. */
	description?: string | null;
	/** Creation date of the node. */
	created_at?: string | null;
	/** Update date of the node. */
	updated_at?: string | null;
	/** Array with the list of nodes tha compose full path from the current node to the root node. */
	full_path_to_root?: Array<{
		uuid?: string | null;
		name?: string | null;
		description?: string | null;
	}> | null;
	/** Full title that represents the job position. */
	job_catalog_title?: string | null;
};

export type FactorialJobCatalogNodeAttribute = {
	/** Unique identifier of the node attribute */
	id?: string | null;
	/** Type of the attribute (e.g., competency, salary_range, working_conditions, it_management_asset) */
	type?: string | null;
	/** Identifier of the attribute being assigned to the node it it makes sense like in competecies, but not for working_conditions */
	attribute_id?: string | null;
	/** Competency payload including name, short description and optional level metadata */
	value_competency?: {
		name?: string | null;
		description?: string | null;
		level?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
		} | null;
	} | null;
	/** IT asset payload describing the device assigned to the node */
	value_it_management_asset?: {
		type_name?: string | null;
		brand?: string | null;
		name?: string | null;
	} | null;
	/** Salary payload (cents) with currency, periodicity, range (min and max) or gross values in cents (35.000 EUR is stored as 3500000) and optional workplaces */
	value_salary_range?: {
		currency?: string | null;
		periodicity?: string | null;
		min?: number | null;
		max?: number | null;
		gross?: number | null;
		/** Workplaces where the salary range applies */
		workplaces?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	} | null;
	/** Working-conditions payload with agreement info and simple key/value constraints. Numeric values are stored in cents (40 hours is stored as 4000). */
	value_working_conditions?: {
		name?: string | null;
		description?: string | null;
		conditions?: Array<{
			key?: string | null;
			value?: string | null;
		}> | null;
	} | null;
};

export type FactorialJobCatalogRole = {
	/** identifier for the job catalog role. */
	id?: string | null;
	/** Identifier for the company. */
	company_id?: string | null;
	/** Role name. */
	name?: string | null;
	/** Role description. */
	description?: string | null;
	/** List of legal entities. */
	legal_entities_ids?: Array<string> | null;
	/** List of supervisors. */
	supervisors_ids?: Array<string> | null;
	/** List of competencies. */
	competencies_ids?: Array<string> | null;
	/** Shows if the role is archived. */
	archived?: boolean | null;
};

export type FactorialLocationsLocation = {
	/** Unique identifier of the workplace */
	id?: string | null;
	/** ID of the company this workplace belongs to */
	company_id?: string | null;
	/** Human-readable name of the workplace (e.g. "Barcelona Office") */
	name?: string | null;
	/** IANA timezone the workplace operates in (e.g. "Europe/Madrid") */
	timezone?: string | null;
	/** ISO country code of the workplace — the jurisdiction it sits in, often used for country-specific policy thresholds */
	country?: string | null;
	/** State or province the workplace is located in */
	state?: string | null;
	/** City the workplace is located in */
	city?: string | null;
	/** First line of the workplace street address */
	address_line_1?: string | null;
	/** Second line of the workplace street address (suite, floor, …) */
	address_line_2?: string | null;
	/** Postal/ZIP code of the workplace address */
	postal_code?: string | null;
	/** Contact phone number for the workplace */
	phone_number?: string | null;
	/** Whether this is the company's main (HQ) workplace */
	main?: boolean | null;
	/** latitude of the location */
	latitude?: number | null;
	/** longitude of the location */
	longitude?: number | null;
	/** radius of the location */
	radius?: number | null;
	/** siret of the location (only for France) */
	siret?: string | null;
};

export type FactorialLocationsWorkArea = {
	id?: string | null;
	location_id?: string | null;
	name?: string | null;
	archived_at?: string | null;
};

export type FactorialMarketplaceInstallation = {
	id?: string | null;
	/** UUID of the integration */
	integration_uuid?: string | null;
	/** Identifier of the company */
	company_id?: string | null;
	created_at?: string | null;
};

export type FactorialMarketplaceInstallationSettings = {
	/** Leave types codes */
	leave_types?: Array<{
		id?: string | null;
		value?: string | null;
		forfait_jours?: boolean | null;
	}> | null;
	/** Timeoff allowance codes */
	timeoff_allowance_code?: Array<{
		id?: string | null;
		value?: string | null;
	}> | null;
	/** Company-level code */
	company_code?: string | null;
	/** Consultant identifier for the installation (e.g. the DATEV Beraternummer) */
	consultant_id?: string | null;
	/** Legal entity codes (id is the legal entity id) */
	legal_entities?: Array<{
		id?: string | null;
		value?: string | null;
	}> | null;
	/** Workplace codes (id is the location id) */
	locations?: Array<{
		id?: string | null;
		value?: string | null;
	}> | null;
	/** Payroll concept codes per legal entity (id is the payroll concept id) */
	payroll_concept_codes?: Array<{
		legal_entity_id?: string | null;
		id?: string | null;
		value?: string | null;
	}> | null;
};

export type FactorialPayrollEmployeesGermanEmployeeDatum = {
	/** Identifier of the German employee data record */
	id?: string | null;
	/** Identifier of the employee */
	employee_id?: string | null;
	/** Birth name of the employee, if different from the current surname */
	birth_name?: string | null;
	/** Country of birth of the employee, as a DATEV nationality key */
	country_of_birth?: string | null;
	/** Place of birth (city) of the employee */
	place_of_birth?: string | null;
	/** Expiration date of the employee's work permit */
	work_permit_expiration_date?: string | null;
	/** Expiration date of the employee's residence permit */
	residency_permit_expiration_date?: string | null;
	/** Expiration date of the employee's certificate of study */
	certificate_of_study_expiration_date?: string | null;
	/** Company number of the employee's health insurance company */
	health_insurer_company_number?: string | null;
	/** Health insurance contribution class. 0: No contribution (private health insurance or voluntary health insurance as self-payer), 1: General contribution, 3: Reduced contribution, 4: Contribution to agricultural health insurance, 5: Employer's contribution to agricultural health insurance, 6:… */
	contribution_class_health_insurance?: number | null;
	/** Unemployment insurance contribution class. 0: No contribution, 1: Full contribution, 2: Half contribution */
	contribution_class_unemployment_insurance?: number | null;
	/** Pension insurance contribution class. 0: No contribution, 1: Full contribution, 3: Half contribution, 5: Flat-rate contribution for marginal employees */
	contribution_class_pension_insurance?: number | null;
	/** Long-term (nursing) insurance contribution class. 0: No contribution, 1: Full contribution, 2: Half contribution */
	contribution_class_nursing_insurance?: number | null;
	/** Whether the employee pays an additional contribution to the nursing insurance institution */
	additional_contribution_to_nursing_insurance?: boolean | null;
	/** Tax class of the employee */
	tax_class?: number | null;
	/** Requested annual tax allowance */
	requested_annual_allowance?: number | null;
	/** Factor used for the factor method (Faktorverfahren) in German income tax */
	factor?: number | null;
	/** Annual tax allowance */
	annual_tax_allowance?: number | null;
	/** Monthly tax allowance */
	monthly_tax_allowance?: number | null;
	/** Child tax allowance */
	child_tax_allowance?: number | null;
	/** Denomination of the employee. ev: Protestant Church Tax, rk: Roman Catholic Church Tax, ak: Old Catholic Church Tax, fa: Free Religious Community Alzey, fb: Free Religious State Community Baden, fg: Free Religious State Community Palatinate, fm: Free Religious Community Mainz, fr: French… */
	denomination?: string | null;
	/** Denomination of the employee's spouse. ev: Protestant Church Tax, rk: Roman Catholic Church Tax, ak: Old Catholic Church Tax, fa: Free Religious Community Alzey, fb: Free Religious State Community Baden, fg: Free Religious State Community Palatinate, fm: Free Religious Community Mainz, fr:… */
	spouses_denomination?: string | null;
	/** Personnel leasing status of the employee. 0: such as client data, 1: no, 2: yes */
	personnel_leasing?: number | null;
	/** Highest level of professional training of the employee. 0: No specification, 1: Without vocational qualification, 2: Completion of recognized vocational training, 3: Master craftsman/technician or equivalent technical school degree, 4: Bachelor, 5: Diploma/Magister/Master/State examination, 6:… */
	highest_level_of_professional_training?: number | null;
	/** Highest level of education of the employee. 0: No specification, 1: Without school qualification, 2: Secondary school diploma, 3: Intermediate school diploma or equivalent, 4: High school diploma/vocational diploma, 9: Qualification unknown */
	highest_level_of_education?: number | null;
};

export type FactorialPayrollEmployeesIdentifier = {
	/** payroll employee identifier */
	id?: string | null;
	/** identifier of the employee */
	employee_id?: string | null;
	/** social security number of the employee */
	social_security_number?: string | null;
	/** tax id of the employee */
	tax_id?: string | null;
	/** country code of the employee pt | it | de */
	country?: string | null;
};

export type FactorialPayrollFamilySituation = {
	/** ID of the family situation. */
	id?: string | null;
	/** Employee id of the family situation. */
	employee_id?: string | null;
	/** Civil status of the employee. */
	civil_status?: string | null;
	/** Number of dependants of the employee. */
	number_of_dependants?: number | null;
};

export type FactorialPayrollIntegrationsBaseCode = {
	/** Code identifier */
	id?: string | null;
	/** Company ID where the code belongs to */
	company_id?: string | null;
	/** Code value */
	code?: string | null;
	/** Related object ID. Used together with codeable_type */
	codeable_id?: string | null;
	/** Related object type. Used together with codeable_id */
	codeable_type?: string | null;
	/** Integration name */
	integration?: string | null;
};

export type FactorialPayrollPolicyPeriod = {
	/** Policy period id */
	id?: string | null;
	/** Policy name with start and end date */
	name?: string | null;
	/** The start date of the policy period */
	starts_on?: string | null;
	/** The id of the policy associated with the policy period */
	policy_id?: string | null;
	/** The id of the company */
	company_id?: string | null;
	/** The start date of the policy period */
	ends_on?: string | null;
	/** Period for the policy */
	period?: string | null;
	/** Policy period status */
	status?: string | null;
	/** Policy name */
	policy_name?: string | null;
	/** The date and time the calculation started */
	calculation_started_at?: string | null;
};

export type FactorialPayrollSupplement = {
	/** The identifier of the supplement */
	id?: string | null;
	/** The identifier of the employee associated with the supplement */
	employee_id?: string | null;
	/** The identifier of the company associated with the supplement */
	company_id?: string | null;
	/** The contract compensation identifier associated with the supplement */
	contracts_compensation_id?: string | null;
	/** The taxonomy identifier associated with the supplement */
	contracts_taxonomy_id?: string | null;
	/** The amount of the supplement in cents */
	amount_in_cents?: number | null;
	/** The unit of the supplement */
	unit?: string | null;
	/** The date on which the supplement becomes effective */
	effective_on?: string | null;
	/** The created at date when the supplement was created */
	created_at?: FactorialJsonValue | null;
	/** The last updated at date when the supplement was last updated */
	updated_at?: FactorialJsonValue | null;
	/** The description of the supplement */
	description?: string | null;
	/** The payroll policy period identifier associated with the supplement */
	payroll_policy_period_id?: string | null;
	/** Observations on the employee made by the admin or manager */
	employee_observations?: Array<string> | null;
	/** The raw value of minutes in cents associated with the supplement */
	raw_minutes_in_cents?: number | null;
	/** The value of minutes in cents after adjustments */
	minutes_in_cents?: number | null;
	/** The equivalent value of minutes in cents for payroll processing */
	equivalent_minutes_in_cents?: number | null;
	/** The currency used for the supplement, typically in ISO 4217 format */
	currency?: string | null;
	/** The legal entity identifier associated with the supplement */
	legal_entity_id?: string | null;
};

export type FactorialPerformanceAgreement = {
	/** Action plan ID */
	id?: string | null;
	/** Review process ID */
	process_id?: string | null;
	/** Review process target ID */
	target_id?: string | null;
	/** Manager access ID who signed the action plan */
	signer_id?: string | null;
	/** Manager employee ID */
	reviewer_id?: string | null;
	/** Date when the manager signed the action plan */
	manager_signed_at?: string | null;
	/** Date when the employee signed the action plan */
	target_signed_at?: string | null;
	/** Date when the action plan was last signed */
	agreement_signed_at?: string | null;
	/** Date when the action plan was last modified */
	last_modified_at?: string | null;
	/** Action plan status */
	status?: string | null;
	/** When the action plan cannot be edited anymore. Locked when both manager and employee signed it. */
	locked?: boolean | null;
	/** Conclusions of the action plan */
	conclusions?: {
		text?: string | null;
		last_updated_at?: string | null;
	} | null;
	/** Self review evaluation ID */
	self_evaluation_id?: string | null;
	/** Manager review evaluation ID */
	manager_evaluation_id?: string | null;
	/** Self comments by question */
	self_comments?: Array<{
		question_uuid?: string | null;
		author_access_id?: string | null;
		text?: string | null;
		updated_at?: string | null;
	}> | null;
	/** Manager comments by question */
	manager_comments?: Array<{
		question_uuid?: string | null;
		author_access_id?: string | null;
		text?: string | null;
		updated_at?: string | null;
	}> | null;
};

export type FactorialPerformanceCompanyEmployeeScoreScale = {
	/** Company ID */
	id?: string | null;
	/** Employee score scale ID */
	scale_id?: string | null;
	/** Default employee score scale */
	is_default?: boolean | null;
};

export type FactorialPerformanceEmployeeScoreScale = {
	/** Employee score scale ID */
	id?: string | null;
	/** Scale to be used when scoring the employee performance */
	scale?: Array<{
		value?: number | null;
		text?: string | null;
	}> | null;
	is_default?: boolean | null;
};

export type FactorialPerformanceReviewEvaluation = {
	/** Evaluation ID */
	id?: string | null;
	/** Review process ID */
	performance_review_process_id?: string | null;
	/** Participant access ID */
	target_access_id?: string | null;
	/** Reviewer access ID */
	reviewer_access_id?: string | null;
	/** Evaluation type */
	evaluation_type?: string | null;
	/** Whether the evaluation is published */
	published?: boolean | null;
	/** Evaluation status */
	status?: string | null;
	review_process_target_id?: string | null;
	/** Date when the evaluation was published */
	published_at?: string | null;
};

export type FactorialPerformanceReviewEvaluationAnswer = {
	/** Review evaluation ID */
	id?: string | null;
	/** Review evaluation ID */
	performance_review_evaluation_id?: string | null;
	/** List of questions and their respective answers grouped by section. */
	answered_questionnaire_with_sections?: {
		content?: Array<{
			uuid?: string | null;
			type?: string | null;
			section_title?: string | null;
			questions?: Array<{
				question?: {
					uuid?: string | null;
					mandatory?: boolean | null;
					with_comment?: boolean | null;
					title?: string | null;
					answer_type?: string | null;
					scale?: Array<{
						value?: number | null;
						text?: string | null;
					}> | null;
					max_choices?: number | null;
					choice_options?: Array<string> | null;
					metadata?: {
						competency_id?: string | null;
						competency_level_id?: string | null;
						competency_level_name?: string | null;
						competency_level_description?: string | null;
					} | null;
					description?: string | null;
				} | null;
				answer?: {
					uuid?: string | null;
					answer_text?: string | null;
					answer_int?: number | null;
					answer_float?: number | null;
					answer_choice?: Array<string> | null;
					answer_rating?: {
						value?: number | null;
						comment?: string | null;
					} | null;
				} | null;
			}> | null;
		}> | null;
	} | null;
	/** Questionnaire for getting employee score. */
	answered_employee_score_questionnaire?: {
		content?: Array<{
			uuid?: string | null;
			type?: string | null;
			section_title?: string | null;
			questions?: Array<{
				question?: {
					uuid?: string | null;
					mandatory?: boolean | null;
					with_comment?: boolean | null;
					title?: string | null;
					answer_type?: string | null;
					scale?: Array<{
						value?: number | null;
						text?: string | null;
					}> | null;
					max_choices?: number | null;
					choice_options?: Array<string> | null;
					metadata?: {
						competency_id?: string | null;
						competency_level_id?: string | null;
						competency_level_name?: string | null;
						competency_level_description?: string | null;
					} | null;
					description?: string | null;
				} | null;
				answer?: {
					uuid?: string | null;
					answer_text?: string | null;
					answer_int?: number | null;
					answer_float?: number | null;
					answer_choice?: Array<string> | null;
					answer_rating?: {
						value?: number | null;
						comment?: string | null;
					} | null;
				} | null;
			}> | null;
		}> | null;
	} | null;
	/** Questionnaire for getting the employee potential score. */
	answered_employee_potential_score_questionnaire?: {
		content?: Array<{
			uuid?: string | null;
			type?: string | null;
			section_title?: string | null;
			questions?: Array<{
				question?: {
					uuid?: string | null;
					mandatory?: boolean | null;
					with_comment?: boolean | null;
					title?: string | null;
					answer_type?: string | null;
					scale?: Array<{
						value?: number | null;
						text?: string | null;
					}> | null;
					max_choices?: number | null;
					choice_options?: Array<string> | null;
					metadata?: {
						competency_id?: string | null;
						competency_level_id?: string | null;
						competency_level_name?: string | null;
						competency_level_description?: string | null;
					} | null;
					description?: string | null;
				} | null;
				answer?: {
					uuid?: string | null;
					answer_text?: string | null;
					answer_int?: number | null;
					answer_float?: number | null;
					answer_choice?: Array<string> | null;
					answer_rating?: {
						value?: number | null;
						comment?: string | null;
					} | null;
				} | null;
			}> | null;
		}> | null;
	} | null;
};

export type FactorialPerformanceReviewEvaluationScore = {
	/** Review evaluation score ID */
	id?: string | null;
	/** Review process ID */
	review_process_id?: string | null;
	/** Review evaluation ID */
	review_evaluation_id?: string | null;
	/** Employee access ID */
	target_access_id?: string | null;
	/** Company identifier of the review evaluation score */
	company_id?: string | null;
	/** Who scored the employee */
	reviewer_strategy?: string | null;
	/** Review process target ID (composed with review_process_id and target_access_id) */
	review_process_target_id?: string | null;
	/** Employee evaluation potential score within the min and max scale */
	potential_score?: number | null;
	/** Employee evaluation potential score in percentage (0% to 100%) */
	normalized_potential_score?: number | null;
	/** Evaluation score within the min and max scale */
	score?: number | null;
	/** Minimum score in the scale */
	scale_min?: number | null;
	/** Maximum score in the scale */
	scale_max?: number | null;
	/** Evaluation score in percentage (0% to 100%) */
	normalized_score?: number | null;
	/** Date and time when the evaluation score was published */
	published_at?: string | null;
};

export type FactorialPerformanceReviewOwner = {
	/** Review owner ID */
	id?: string | null;
	/** Review owner access ID */
	access_id?: string | null;
	/** Review process ID */
	performance_review_process_id?: string | null;
};

export type FactorialPerformanceReviewProcess = {
	/** Review process ID */
	id?: string | null;
	/** Company ID */
	company_id?: string | null;
	/** Review process name */
	name?: string | null;
	/** A brief description of the review process */
	description?: string | null;
	/** Review process status */
	status?: string | null;
	/** Condition that defines the employees that will be evaluated (participants). Calculated when the review process starts */
	target_strategy?: {
		strategy?: string | null;
		arguments?: Array<string> | null;
	} | null;
	/** Review types that will be assigned to the review process. It'll be used to create the evaluations when the process starts */
	reviewer_strategies?: string | null;
	/** Date when the review process should start */
	starts_at?: string | null;
	/** Date when the review process should end */
	ends_at?: string | null;
	/** Missing or invalid information to be able to start the review process */
	start_validation_errors?: string | null;
	/** Whether the review process is archived or not */
	archived?: boolean | null;
	/** Action plans help track goal progress, and facilitate performance review discussions. */
	agreements_configuration?: {
		enabled?: boolean | null;
		esignature_enabled?: boolean | null;
	} | null;
	/** Assess employees based on their assigned competencies through both manager and self-reviews. Ensure roles with designated competencies are properly set up. */
	competencies_assessments_configuration?: {
		enabled?: boolean | null;
	} | null;
	/** Date when the last bulk reminder was sent */
	last_bulk_reminder?: string | null;
};

export type FactorialPerformanceReviewProcessCustomTemplate = {
	/** Review process template ID */
	id?: string | null;
	/** Author of the custom template. */
	author_id?: string | null;
	/** Company ID */
	company_id?: string | null;
	/** Review process name */
	name?: string | null;
	/** A brief description of the review process */
	description?: string | null;
	/** A brief description of the review process template */
	template_description?: string | null;
	/** Condition that defines the employees that will be evaluated (participants). Calculated when the review process starts */
	target_strategy?: {
		strategy?: string | null;
		arguments?: Array<string> | null;
	} | null;
	/** Review types that will be assigned to the review process. It'll be used to create the evaluations when the process starts */
	reviewer_strategies?: string | null;
	/** Action plans help track goal progress, and facilitate performance review discussions. */
	agreements_enabled?: boolean | null;
	/** Include one question at the end of the review to rate participants' potential. This rating will be reflected in the 9 box grid. */
	employee_potential_score_enabled?: boolean | null;
	/** Assess employees based on their assigned competencies through both manager and self-reviews. Ensure roles with designated competencies are properly set up. */
	competencies_assessments_enabled?: boolean | null;
	/** Visibility settings for the custom template */
	visibility_settings?: {
		restrict_answers_visibility_to_reportees?: boolean | null;
		early_access_to_answers_for_managers?: boolean | null;
		anonymous_peer_evaluation_for_target?: boolean | null;
	} | null;
	/** Creation date of the template */
	created_at?: string | null;
};

export type FactorialPerformanceReviewProcessEstimatedTarget = {
	/** Process target ID */
	id?: string | null;
	/** Review process ID */
	performance_review_process_id?: string | null;
	/** Access ID */
	access_id?: string | null;
	/** Employee ID */
	employee_id?: string | null;
};

export type FactorialPerformanceReviewProcessTarget = {
	/** Review process target ID (composed with performance_review_process_id and access_id) */
	id?: string | null;
	/** Participant access ID */
	access_id?: string | null;
	/** Review process ID */
	performance_review_process_id?: string | null;
	/** Materialized review process target ID */
	materialized_process_target_id?: string | null;
};

export type FactorialPerformanceReviewQuestionnairesByStrategy = {
	/** Review process ID */
	id?: string | null;
	/** Review process ID */
	performance_review_process_id?: string | null;
	/** Scoring range used in rating questions */
	default_rating_scale?: Array<{
		value?: number | null;
		text?: string | null;
	}> | null;
	/** Questionnaire for self evaluation */
	self_questionnaire?: {
		reviewer_strategy?: string | null;
		content?: Array<{
			uuid?: string | null;
			type?: string | null;
			section_title?: string | null;
			questions?: Array<{
				uuid?: string | null;
				mandatory?: boolean | null;
				with_comment?: boolean | null;
				title?: string | null;
				answer_type?: string | null;
				scale?: Array<{
					value?: number | null;
					text?: string | null;
				}> | null;
				max_choices?: number | null;
				choice_options?: Array<string> | null;
				metadata?: {
					competency_id?: string | null;
					competency_level_id?: string | null;
					competency_level_name?: string | null;
					competency_level_description?: string | null;
				} | null;
				description?: string | null;
			}> | null;
		}> | null;
	} | null;
	/** Questionnaire for manager evaluation */
	manager_questionnaire?: {
		reviewer_strategy?: string | null;
		content?: Array<{
			uuid?: string | null;
			type?: string | null;
			section_title?: string | null;
			questions?: Array<{
				uuid?: string | null;
				mandatory?: boolean | null;
				with_comment?: boolean | null;
				title?: string | null;
				answer_type?: string | null;
				scale?: Array<{
					value?: number | null;
					text?: string | null;
				}> | null;
				max_choices?: number | null;
				choice_options?: Array<string> | null;
				metadata?: {
					competency_id?: string | null;
					competency_level_id?: string | null;
					competency_level_name?: string | null;
					competency_level_description?: string | null;
				} | null;
				description?: string | null;
			}> | null;
		}> | null;
	} | null;
	/** Questionnaire for direct report evaluation */
	direct_report_questionnaire?: {
		reviewer_strategy?: string | null;
		content?: Array<{
			uuid?: string | null;
			type?: string | null;
			section_title?: string | null;
			questions?: Array<{
				uuid?: string | null;
				mandatory?: boolean | null;
				with_comment?: boolean | null;
				title?: string | null;
				answer_type?: string | null;
				scale?: Array<{
					value?: number | null;
					text?: string | null;
				}> | null;
				max_choices?: number | null;
				choice_options?: Array<string> | null;
				metadata?: {
					competency_id?: string | null;
					competency_level_id?: string | null;
					competency_level_name?: string | null;
					competency_level_description?: string | null;
				} | null;
				description?: string | null;
			}> | null;
		}> | null;
	} | null;
	/** Questionnaire for peers evaluation */
	peers_questionnaire?: {
		reviewer_strategy?: string | null;
		content?: Array<{
			uuid?: string | null;
			type?: string | null;
			section_title?: string | null;
			questions?: Array<{
				uuid?: string | null;
				mandatory?: boolean | null;
				with_comment?: boolean | null;
				title?: string | null;
				answer_type?: string | null;
				scale?: Array<{
					value?: number | null;
					text?: string | null;
				}> | null;
				max_choices?: number | null;
				choice_options?: Array<string> | null;
				metadata?: {
					competency_id?: string | null;
					competency_level_id?: string | null;
					competency_level_name?: string | null;
					competency_level_description?: string | null;
				} | null;
				description?: string | null;
			}> | null;
		}> | null;
	} | null;
	/** Questionnaire included in the end of self evaluation to evaluate the employee performance */
	employee_score_self_questionnaire?: {
		reviewer_strategy?: string | null;
		content?: Array<{
			uuid?: string | null;
			type?: string | null;
			section_title?: string | null;
			questions?: Array<{
				uuid?: string | null;
				mandatory?: boolean | null;
				with_comment?: boolean | null;
				title?: string | null;
				answer_type?: string | null;
				scale?: Array<{
					value?: number | null;
					text?: string | null;
				}> | null;
				max_choices?: number | null;
				choice_options?: Array<string> | null;
				metadata?: {
					competency_id?: string | null;
					competency_level_id?: string | null;
					competency_level_name?: string | null;
					competency_level_description?: string | null;
				} | null;
				description?: string | null;
			}> | null;
		}> | null;
	} | null;
	/** Questionnaire included in the end of manager evaluation to evaluate the employee performance */
	employee_score_manager_questionnaire?: {
		reviewer_strategy?: string | null;
		content?: Array<{
			uuid?: string | null;
			type?: string | null;
			section_title?: string | null;
			questions?: Array<{
				uuid?: string | null;
				mandatory?: boolean | null;
				with_comment?: boolean | null;
				title?: string | null;
				answer_type?: string | null;
				scale?: Array<{
					value?: number | null;
					text?: string | null;
				}> | null;
				max_choices?: number | null;
				choice_options?: Array<string> | null;
				metadata?: {
					competency_id?: string | null;
					competency_level_id?: string | null;
					competency_level_name?: string | null;
					competency_level_description?: string | null;
				} | null;
				description?: string | null;
			}> | null;
		}> | null;
	} | null;
	/** Questionnaire included in the end of manager evaluation to evaluate the employee potential */
	employee_potential_score_manager_questionnaire?: {
		reviewer_strategy?: string | null;
		content?: Array<{
			uuid?: string | null;
			type?: string | null;
			section_title?: string | null;
			questions?: Array<{
				uuid?: string | null;
				mandatory?: boolean | null;
				with_comment?: boolean | null;
				title?: string | null;
				answer_type?: string | null;
				scale?: Array<{
					value?: number | null;
					text?: string | null;
				}> | null;
				max_choices?: number | null;
				choice_options?: Array<string> | null;
				metadata?: {
					competency_id?: string | null;
					competency_level_id?: string | null;
					competency_level_name?: string | null;
					competency_level_description?: string | null;
				} | null;
				description?: string | null;
			}> | null;
		}> | null;
	} | null;
};

export type FactorialPerformanceReviewVisibilitySetting = {
	/** Review process ID */
	id?: string | null;
	/** Review process ID */
	performance_review_process_id?: string | null;
	/** Employees don't have access to their results when enabled */
	restrict_answers_visibility_to_reportees?: boolean | null;
	/** Managers can access the results of their reports before deadline when enabled */
	early_access_to_answers_for_managers?: boolean | null;
	/** Peer evaluations are anonymous when enabled, so employees don't know who reviewed them */
	anonymous_peer_evaluation_for_target?: boolean | null;
};

export type FactorialPerformanceTargetManager = {
	/** Manager employee ID */
	id?: string | null;
	/** Review process ID */
	performance_review_process_id?: string | null;
	/** Manager access ID */
	manager_access_id?: string | null;
	/** Manager full name */
	manager_full_name?: string | null;
};

export type FactorialPostsComment = {
	/** identifier of the comment */
	id?: string | null;
	/** identifier of the post */
	post_id?: string | null;
	/** author identifier refers to the employee access, you can get the employee from the employee endpoint */
	author_id?: string | null;
	/** text of the comment */
	text?: string | null;
	/** date of the comment */
	created_at?: string | null;
};

export type FactorialPostsGroup = {
	/** identifier of the group. */
	id?: string | null;
	/** title of the group. */
	title?: string | null;
	/** description of the group. */
	description?: string | null;
};

export type FactorialPostsPost = {
	/** identifiers of the post */
	id?: string | null;
	/** title of the post */
	title?: string | null;
	/** description of the post */
	description?: string | null;
	/** allow comments and reactions on the post */
	allow_comments_and_reactions?: boolean | null;
	/** date when the post has been published */
	published_at?: string | null;
	/** date when the post has been created */
	created_at?: string | null;
	/** date when the post has been updated */
	updated_at?: string | null;
	/** number of visits of the post */
	visits_count?: number | null;
	/** url of the cover image */
	cover_image_url?: string | null;
	/** group identifier of the post, references to posts/groups endpoint */
	posts_group_id?: string | null;
	comments_count?: number | null;
};

export type FactorialProcessesMaterializedProcess = {
	/** identifier of the workflow run. */
	id?: string | null;
	/** identifier of the workflow this run follows. Refers to the /processes/processes endpoint. */
	process_id?: string | null;
	/** state of the run: `running` while the person is going through it, `finalized` once every step is done, `archived` when it was cancelled. */
	status?: string | null;
	/** when the run finished. Null while it is still running. */
	finalized_at?: string | null;
};

export type FactorialProcessesProcess = {
	/** identifier of the workflow. */
	id?: string | null;
	/** name of the workflow, as it reads in the product. */
	name?: string | null;
	/** description of the workflow. */
	description?: string | null;
	/** what the workflow is for: `onboarding`, `offboarding`, `training` or `custom`. */
	category?: string | null;
};

export type FactorialProcurementPoFieldValue = {
	/** The id of the field value */
	id?: string | null;
	/** Identifier of the company */
	company_id?: string | null;
	/** The purchase order this value belongs to */
	purchase_order_id?: string | null;
	/** The field definition this value corresponds to */
	field_definition_id?: string | null;
	/** The line item this value belongs to (null for header-level values) */
	line_item_id?: string | null;
	/** The stored value as a string (type-cast based on field definition) */
	value?: string | null;
	/** Human-readable display name for entity-type fields (resolved at read time) */
	display_value?: string | null;
	/** When this field value was created */
	created_at?: string | null;
	/** When this field value was last updated */
	updated_at?: string | null;
};

export type FactorialProcurementPoLineItem = {
	/** The id of the line item */
	id?: string | null;
	/** Identifier of the company */
	company_id?: string | null;
	/** The purchase order this line item belongs to */
	purchase_order_id?: string | null;
	/** The display position of the line item */
	position?: number | null;
	/** When this line item was created */
	created_at?: string | null;
	/** When this line item was last updated */
	updated_at?: string | null;
};

export type FactorialProcurementPoTemplate = {
	/** The id of the PO template */
	id?: string | null;
	/** Identifier of the company that owns this template */
	company_id?: string | null;
	/** Name of the PO template */
	name?: string | null;
	/** Employee ID who created this template (null for system templates) */
	created_by_id?: string | null;
	/** Time the PO template was created */
	created_at?: string | null;
	/** Time the PO template was last updated */
	updated_at?: string | null;
};

export type FactorialProcurementPoTemplateFieldDefinition = {
	/** The id of the field definition */
	id?: string | null;
	/** The PO template version this field belongs to */
	po_template_version_id?: string | null;
	/** Identifier of the company */
	company_id?: string | null;
	/** Section this field belongs to (general_information, vendor_contact, notes_and_delivery, line_item_columns) */
	section_type?: string | null;
	/** Display label for the field */
	label?: string | null;
	/** Data type of the field, driving how its value must be supplied when creating a purchase order. Scalar types: "text", "long_text", "number", "money", "percentage", "date", "boolean". "select" is a closed list — the value must be one of the strings in the "options" array. Reference types point to… */
	field_type?: string | null;
	/** Stable machine key identifying the field within its version, unique per version. This is the key used to supply the field's value when creating or updating a purchase order via the API. May be null only for legacy rows created before the key became mandatory. */
	field_key?: string | null;
	/** Whether this is a system-predefined field */
	predefined?: boolean | null;
	/** Whether this field is visible in the PO form */
	visible?: boolean | null;
	/** Whether this field is required when filling out a PO */
	required?: boolean | null;
	/** Sort order within the section (0-based) */
	position?: number | null;
	/** Whether this field is auto-calculated */
	computed?: boolean | null;
	/** Whether this field's mandatory flag is locked (cannot be toggled by admins) */
	locked?: boolean | null;
	/** Whether this field appears in the PDF export */
	visible_in_pdf?: boolean | null;
	/** Closed list of allowed values for a "select" field_type (array of strings). Null for every other field_type. When present, a purchase order value for this field must be one of these strings. */
	options?: Array<string> | null;
	/** Default value for this field */
	default_value?: string | null;
	/** When this field definition was created */
	created_at?: string | null;
	/** When this field definition was last updated */
	updated_at?: string | null;
};

export type FactorialProcurementPoTemplateVersion = {
	/** The id of the PO template version */
	id?: string | null;
	/** The PO template this version belongs to */
	po_template_id?: string | null;
	/** Identifier of the company that owns this version */
	company_id?: string | null;
	/** The sequential version number */
	version_number?: number | null;
	/** The version this was forked from (null for original) */
	based_on_version_id?: string | null;
	/** Version status (draft, active, archived) */
	status?: string | null;
	/** Employee ID who created this version */
	created_by_id?: string | null;
	/** Employee ID who published this version (null if not published) */
	published_by_id?: string | null;
	/** When this version was published (null if not published) */
	published_at?: string | null;
	/** When this version was created */
	created_at?: string | null;
	/** When this version was last updated */
	updated_at?: string | null;
};

export type FactorialProcurementPurchaseOrder = {
	/** Unique identifier of the purchase order */
	id?: string | null;
	/** Purchase order number assigned to this order */
	po_number?: number | null;
	/** Description or notes about the purchase order */
	description?: string | null;
	/** Current status of the purchase order */
	status?: string | null;
	/** Total cost of the purchase order */
	cost?: {
		/** Total cost in cents (smallest currency unit) */
		cents?: number | null;
		/** Currency code in ISO 4217 format */
		currency?: string | null;
	} | null;
	/** Date when the purchase order was created */
	date?: string | null;
	/** Deadline date for the purchase order delivery or completion. Writable through the update endpoint (omitted or null keeps it); readable here so the GET -> modify -> PUT roundtrip is complete. */
	deadline?: string | null;
	/** Identifier of the vendor (contact) associated with this purchase order */
	vendor_id?: string | null;
	/** Identifier of the purchase request that generated this purchase order, if any. Externally-created purchase orders (e.g. synced from an ERP) have no purchase request. */
	purchase_request_id?: string | null;
	/** Identifier of the legal entity that owns this purchase order */
	legal_entity_id?: string | null;
	/** Identifier of the company that owns this purchase order */
	company_id?: string | null;
	/** Formatted purchase order number with prefix (e.g., PO-00001) */
	formatted_po_number?: string | null;
	/** Preferred payment method for this purchase order */
	preferred_payment_method?: string | null;
	/** Identifier of the pinned PO template version this purchase order uses. Fetch that version (and its field definitions) to interpret the purchase order's header and line-item field keys. Null for legacy purchase orders created without a template. */
	po_template_version_id?: string | null;
	/** Custom header field values, addressed by the field_key of the purchase order's PINNED template version, as an array of `{field_key, value}` pairs — exactly the shape the update endpoint accepts, so a GET -> modify -> PUT roundtrip works verbatim. Predefined fields (vendor, order_date, currency,… */
	header_field_values_by_key?: Array<{
		field_key?: string | null;
		value?: string | null;
	}> | null;
	/** Line items with their field values addressed by the field_key of the purchase order's PINNED template version — the same shape the update endpoint accepts: modify and send the whole set back. Rows are addressed by id (rows without an id are created, persisted rows missing from the set are… */
	line_items_by_key?: Array<{
		/** Identifier of the line item row. */
		id?: string | null;
		/** Zero-based position of the line item. */
		position?: number | null;
		/** Line-item values as `{field_key, value}` pairs. */
		fields?: Array<{
			field_key?: string | null;
			value?: string | null;
		}> | null;
	}> | null;
};

export type FactorialProcurementPurchaseRequest = {
	/** Unique identifier of the purchase request */
	id?: string | null;
	/** Description or notes about the purchase request */
	description?: string | null;
	/** The id of the referred type */
	type_id?: string | null;
	/** Identifier of the company that owns this purchase request */
	company_id?: string | null;
	/** Total cost of the purchase request */
	cost?: {
		/** Total cost in cents (smallest currency unit) */
		cents?: number | null;
		/** Currency code in ISO 4217 format */
		currency?: string | null;
	} | null;
	/** Date when the purchase request was created */
	date?: string | null;
	/** Identifier of the employee who requested this purchase */
	requester_employee_id?: string | null;
	/** Identifier of the vendor (contact) associated with this purchase request */
	vendor_id?: string | null;
	/** Current status of the purchase request */
	status?: string | null;
	/** URL related to the purchase request (e.g., product link) */
	url?: string | null;
	/** Additional information or notes about the purchase request */
	additional_information?: string | null;
	/** Reason for rejection if the purchase request was rejected */
	rejection_reason?: string | null;
	/** Deadline date for the purchase request */
	deadline?: string | null;
};

export type FactorialProcurementType = {
	/** Employee ID who created this type (null for system types) */
	author_id?: string | null;
	/** Identifier of the company that owns this type */
	company_id?: string | null;
	/** Time the procurement type was created */
	created_at?: string | null;
	/** Description of the procurement type */
	description?: string | null;
	/** Defines if a type is enabled */
	enabled?: boolean | null;
	/** The id of the type */
	id?: string | null;
	/** System identifier for default types */
	identifier?: string | null;
	/** Name of the procurement type */
	name?: string | null;
	/** Time the procurement type was last updated */
	updated_at?: string | null;
	/** Currency for workflow approval thresholds */
	workflow_currency?: string | null;
};

export type FactorialProjectManagementBudgetStrategy = {
	/** Factorial id of the budget strategy */
	id?: string | null;
	/** Type of budget strategy. One of project_fixed_cost => ProjectFixedCost, total_budget => TimeAndMaterials, without_budget => WithoutBudget */
	budget_type?: string | null;
	/** Planned amount in cents (for project_fixed_cost / total_budget) */
	planned_cents?: number | null;
	/** Planned time in minutes (for total_budget) */
	planned_minutes?: number | null;
	/** Fee amount in cents (for project_fixed_cost / total_budget when is billable) */
	fee_amount_cents?: number | null;
	/** Id of the project this budget strategy belongs to */
	project_id?: string | null;
	/** Id of the subproject this budget strategy belongs to, if any */
	subproject_id?: string | null;
	/** Whether the budget strategy is delegated */
	delegated?: boolean | null;
};

export type FactorialProjectManagementExpenseRecord = {
	id?: string | null;
	project_worker_id?: string | null;
	expense_id?: string | null;
	subproject_id?: string | null;
	original_amount_currency?: string | null;
	original_amount_cents?: number | null;
	legal_entity_amount_currency?: string | null;
	legal_entity_amount_cents?: string | null;
	effective_on?: string | null;
	exchange_rate?: number | null;
	status?: string | null;
};

export type FactorialProjectManagementExportableExpense = {
	/** The id of the expense record linking the expense to the project */
	id?: string | null;
	/** The effective date of the expense */
	date?: string | null;
	/** The name of the project */
	project_name?: string | null;
	/** The name of the subproject */
	subproject_name?: string | null;
	/** The full name of the employee who reported the expense */
	employee_name?: string | null;
	/** The preferred name of the employee who reported the expense */
	preferred_name?: string | null;
	/** The amount of the expense, in the currency's major unit */
	amount?: string | null;
	/** The currency of the expense */
	currency?: string | null;
	/** The name of the expense category */
	expense_category?: string | null;
	/** The label of the expense subcategory */
	expense_subcategory?: string | null;
	/** The status of the expense */
	expense_status?: string | null;
	/** The link to the expense in Factorial */
	expense_link?: string | null;
};

export type FactorialProjectManagementImputableProject = {
	/** The id of the imputable project */
	id?: string | null;
	/** The name of the imputable project */
	name?: string | null;
	/** The code of the imputable project */
	code?: string | null;
	/** The start date of the imputable project */
	start_date?: string | null;
	/** The due date of the imputable project */
	due_date?: string | null;
	/** The status of the imputable project */
	status?: string | null;
	/** The currency of the imputable project */
	currency?: string | null;
	client_id?: string | null;
};

export type FactorialProjectManagementPlannedRecord = {
	/** The id of the planned record */
	id?: string | null;
	/** The daily minutes of the planned record */
	daily_minutes?: number | null;
	/** The start date of the planned record */
	start_date?: string | null;
	/** The end date of the planned record */
	end_date?: string | null;
	/** The project worker id of the planned record */
	project_worker_id?: string | null;
	/** The subproject id of the planned record */
	subproject_id?: string | null;
	/** The week days of the planned record, start in Sunday 0 and end in Saturday 6 */
	week_days?: Array<number> | null;
};

export type FactorialProjectManagementProject = {
	/** The id of the project */
	id?: string | null;
	/** The name of the project */
	name?: string | null;
	/** The code of the project */
	code?: string | null;
	/** The description of the project */
	description?: string | null;
	/** The start date of the project */
	start_date?: string | null;
	/** The end date of the project */
	due_date?: string | null;
	/** The lifecycle status of the project (whether it is still running and can take new charges) */
	status?: string | null;
	/** How employees get access to the project — `manual` (hand-picked members) or `company` (everyone in the company) */
	employees_assignment?: string | null;
	/** The total minutes tracked in the project (if requested) */
	inputed_minutes?: number | null;
	/** Whether the project's costs can be billed (recharged) to a client */
	is_billable?: boolean | null;
	/** Total fixed costs in cents */
	fixed_cost_cents?: number | null;
	/** Total labor costs in cents */
	labor_cost_cents?: number | null;
	/** The legal entity id of the project */
	legal_entity_id?: string | null;
	/** Total spending costs in cents */
	spending_cost_cents?: number | null;
	/** The client of the project, refers to finance/contacts. */
	client_id?: string | null;
	/** Total Cost in cents */
	total_cost_cents?: number | null;
};

export type FactorialProjectManagementProjectTask = {
	id?: string | null;
	/** The ID of the project linked to the project task */
	project_id?: string | null;
	/** The ID of the subproject linked to the project task */
	subproject_id?: string | null;
	/** The ID of the task linked to the project task */
	task_id?: string | null;
	/** If true, status changes related to the project will notify the author */
	follow_up?: boolean | null;
};

export type FactorialProjectManagementProjectWorker = {
	/** id of the project worker. */
	id?: string | null;
	/** id of the project. */
	project_id?: string | null;
	/** id of the employee. */
	employee_id?: string | null;
	/** true if the employee is assigned to the project, false otherwise. */
	assigned?: boolean | null;
	/** total inmputed minutes of the employee in the project. */
	inputed_minutes?: number | null;
	/** total project currency labor cost of the employee in the project. */
	labor_cost_cents?: number | null;
	/** total company currency labor cost of the employee in the project. */
	company_labor_cost_cents?: number | null;
	/** total spending cost of the employee in the project. */
	spending_cost_cents?: number | null;
};

export type FactorialProjectManagementRate = {
	/** The id of the rate */
	id?: string | null;
	/** The id of the company the rate belongs to */
	company_id?: string | null;
	/** The id of the project the rate belongs to */
	project_id?: string | null;
	quote_id?: string | null;
	reference_rate_id?: string | null;
	/** The id of the resource the rate applies to. Together with resource_kind it forms the resource's composite identity. */
	resource_id?: string | null;
	/** The kind of resource the rate applies to. Together with resource_id it forms the resource's composite identity. */
	resource_kind?: string | null;
	/** The date from which the rate applies */
	starts_on?: string | null;
	ends_on?: string | null;
	/** The charging cost in cents */
	charging_cost_cents?: number | null;
	/** The billing rate in cents */
	billing_rate_cents?: number | null;
	/** The markup-on-cost percentage in cents (e.g. 3000 = 30%) */
	markup_percentage_cents?: number | null;
	/** Computed profit margin on price in cents = (billing - charging) / billing * 10000. Returns 0 when billing equals charging, and -10000 when billing is zero. */
	margin_percentage_cents?: number | null;
	/** The currency of the rate */
	currency?: string | null;
	/** Whether the rate is custom */
	unlinked?: boolean | null;
};

export type FactorialProjectManagementSubproject = {
	/** The id of the subproject */
	id?: string | null;
	/** The name of the subproject */
	name?: string | null;
	/** The id of the project */
	project_id?: string | null;
	/** The total minutes tracked in the subproject (if requested) */
	inputed_minutes?: number | null;
	/** The total labor cost of the subproject in cents (if requested) */
	labor_cost_cents?: number | null;
	/** The description of the subproject */
	description?: string | null;
	/** The status of the subproject */
	status?: string | null;
	/** The code of the subproject */
	code?: string | null;
	/** The start date of the subproject */
	start_date?: string | null;
	/** The due date of the subproject */
	due_date?: string | null;
	/** Whether the subproject is billable */
	is_billable?: boolean | null;
};

export type FactorialProjectManagementTimeRecord = {
	/** Id of the time record */
	id?: string | null;
	/** Id of the project worker */
	project_worker_id?: string | null;
	/** Id of the employee the time record belongs to */
	employee_id?: string | null;
	/** Id of the project the time record belongs to */
	project_id?: string | null;
	/** Id of the attendance shift */
	attendance_shift_id?: string | null;
	/** Id of the subproject */
	subproject_id?: string | null;
	/** Id of the project task assigned to the time record. Refers to project_management/project_tasks endpoint. */
	project_task_id?: string | null;
	/** Reference date of the shift */
	date?: string | null;
	/** Minutes difference between the clock in and clock out */
	imputed_minutes?: number | null;
	/** Clock in time */
	clock_in?: string | null;
	/** Clock out time */
	clock_out?: string | null;
	/** Comment for the time record */
	observations?: string | null;
};

export type FactorialShiftManagementShift = {
	/** Unique identifier for the shift */
	id?: string | null;
	/** Identifier of the company that owns this shift */
	company_id?: string | null;
	/** Display name of the shift. If not explicitly set, falls back to the default shift title or template week name */
	name?: string | null;
	/** Current state of the shift. 'draft' means the shift is not yet visible to employees, 'published' means it's visible and confirmed, 'backup' indicates a backup shift that can be replaced */
	state?: string | null;
	/** Identifier of the location where the shift takes place. Can be null if the shift uses the employee's default location */
	location_id?: string | null;
	/** Identifier of the specific work area within the location where the shift occurs. Work areas allow further subdivision of locations */
	locations_work_area_id?: string | null;
	/** Identifier of the employee assigned to this shift */
	employee_id?: string | null;
	/** Timestamp indicating when the shift starts */
	start_at?: string | null;
	/** Timestamp indicating when the shift ends */
	end_at?: string | null;
	/** Optional notes or comments about the shift, visible to managers and schedulers */
	notes?: string | null;
	/** Indicates whether this shift counts as extra hours beyond the employee's regular schedule. Used for overtime calculations */
	extra_hours?: boolean | null;
	/** Title from the default shift template that was used to create this shift, if applicable */
	default_shift_title?: string | null;
	/** IANA timezone identifier (e.g., 'Europe/Madrid', 'America/New_York') used to display the shift times in the local timezone */
	timezone?: string | null;
	/** Start time of the shift converted to the local timezone. This is what employees see in their schedule */
	local_start_at?: string | null;
	/** End time of the shift converted to the local timezone. This is what employees see in their schedule */
	local_end_at?: string | null;
};

export type FactorialTasksTask = {
	/** Identifier of the task */
	id?: string | null;
	/** Name of the task */
	name?: string | null;
	/** Company identifier of the author of the task */
	company_id?: string | null;
	/** Content of the task */
	content?: string | null;
	/** Due on date of the task */
	due_on?: string | null;
	/** Employees assigned to the task, assignee_id references to access_id */
	assignee_ids?: Array<string> | null;
	/** Employee id of the author of the task */
	author_employee_id?: string | null;
	/** Completed at date of the task */
	completed_at?: string | null;
	/** Completed by identifier */
	completed_by_id?: string | null;
	created_at?: string | null;
	/** Updated at date of the task */
	updated_at?: string | null;
	/** Status of the task */
	status?: string | null;
};

export type FactorialTasksTaskFile = {
	/** identifier of the file. */
	id?: string | null;
	/** identifier of the task. */
	task_id?: string | null;
	/** name of the file. */
	filename?: string | null;
	/** content type of the file. */
	content_type?: string | null;
	/** path of the file, for downloading the file you need to concat api_url/path. */
	path?: string | null;
	/** creation date of the file. */
	created_at?: string | null;
};

export type FactorialTeamsMembership = {
	/** Membership ID */
	id?: string | null;
	/** Company ID of the membership */
	company_id?: string | null;
	/** Employee ID of the membership */
	employee_id?: string | null;
	/** Team ID of the membership */
	team_id?: string | null;
	/** Whether the employee is a lead of the team or not */
	lead?: boolean | null;
	/** IDs of the teams this membership originates from (nested teams). In a company with nested teams, a direct membership includes the team itself; an inherited one, the sub-team(s) where the employee is a direct member. Only populated on reads that compute source attribution — reads filtered by a… */
	source_team_ids?: Array<string> | null;
	/** IDs of the ancestor teams that receive an inherited membership through this row (nested teams) — the teams this membership rolls up into. Populated under the same conditions as `source_team_ids`; empty otherwise. */
	parent_team_ids?: Array<string> | null;
	/** Whether the employee is a direct member of the team (nested teams). Always present. `true` means direct member; `false` means the row exists only through inheritance from a sub-team; `null` means not computed for this read. Computed on reads filtered by a single `team_ids` value, and on reads… */
	direct?: boolean | null;
};

export type FactorialTeamsTeam = {
	/** Unique identifier of the team */
	id?: string | null;
	/** Human-readable name of the team (e.g. "Engineering") */
	name?: string | null;
	/** Free-text description of the team */
	description?: string | null;
	/** URL of the team's avatar image (null when the team has none) */
	avatar?: string | null;
	/** IDs of the employees who are members of this team */
	employee_ids?: Array<string> | null;
	/** IDs of the employees who are leads of this team (subset of employee_ids) */
	lead_ids?: Array<string> | null;
	/** ID of the company this team belongs to */
	company_id?: string | null;
	/** Depth of this team in the nested-team hierarchy: 1 for a top-level team, 2 for its children, and so on. Returned by read, create and move; null on update and delete, which do not change the hierarchy, and always null for companies without nested teams. */
	depth?: number | null;
	/** ID of the parent team this team is nested under (null for a root team). Returned by read, create and move; null on update and delete, which do not change the hierarchy, and always null for companies without nested teams. */
	parent_team_id?: string | null;
};

export type FactorialTimePlanningPlannedBreak = {
	/** Planned break identifier */
	id?: string | null;
	/** Break start time */
	start_at?: string | null;
	/** Break end time */
	end_at?: string | null;
	/** Duration of the break in minutes */
	duration?: number | null;
	/** Type of the break */
	break_type?: string | null;
	/** Break configuration identifier */
	break_configuration_id?: string | null;
	/** Name of the break configuration */
	break_configuration_name?: string | null;
	/** Whether the break is paid */
	break_configuration_paid?: boolean | null;
	/** Default shift identifier */
	default_shift_id?: string | null;
	/** Shift configuration identifier */
	shift_configuration_id?: string | null;
	/** Shift identifier */
	shift_id?: string | null;
	/** Day configuration identifier */
	day_configuration_id?: string | null;
};

export type FactorialTimePlanningPlanningVersion = {
	/** Planning version identifier */
	id?: string | null;
	/** Planning version start date */
	effective_at?: string | null;
	/** Type of planning tool (shift_management, work_schedule, contract_hours) */
	planning_tool?: string | null;
	/** Amount of rest days per week if applicable (in cents) */
	number_of_rest_days_in_cents?: number | null;
	/** Employee identifier */
	employee_id?: string | null;
	/** Work schedule identifier to include if applicable */
	work_schedule_schedule_id?: string | null;
};

export type FactorialTimeSettingsBreakConfiguration = {
	id?: string | null;
	name?: string | null;
	paid?: boolean | null;
	archived?: boolean | null;
};

export type FactorialTimeSettingsSplitCustomTimeRangeCategory = {
	/** Split custom time range category identifier. */
	id?: string | null;
	/** The parent custom time range category's name (the split has no name of its own); combine with time_type to label the split, e.g. "Night work (overtime)". */
	name?: string | null;
	/** Whether the split covers regular or overtime work. */
	time_type?: string | null;
	/** Whether the split is active, i.e. its parent category is not archived. */
	active?: boolean | null;
	/** Company the category belongs to. */
	company_id?: string | null;
	/** Parent custom time range category this split belongs to. */
	custom_time_range_category_id?: string | null;
};

export type FactorialTimeoffAllowance = {
	/** Unique identifier of the allowance */
	id?: string | null;
	/** Only for Allowances based on worked time. It represents how many units you need to work to be granted allowance units */
	accrued_denominator_in_cents?: number | null;
	/** Only for Allowances based on worked time. It represents how many units you are given per unit of time worked */
	accrued_factor_in_cents?: number | null;
	/** When can the acrrued units be spent. */
	accrued_units_availability?: string | null;
	/** Sets the allowance units. Can be "days" or "hours" */
	allowance_type?: string | null;
	/** Indicates how the allowance units are accrued. For example all_days means all allowance days are given on the first day of the cycle. */
	available_days?: string | null;
	/** How many units can carry over between cycles */
	carry_over_days?: number | null;
	/** How many units can carry over between cycles multiplied by 100 */
	carry_over_units_in_cents?: number | null;
	/** This setting flags if units taken during a bank holiday should be deducted or not from allowance. */
	count_holiday_as_workable?: boolean | null;
	/** How many months does each allowance cycle last */
	cycle_length?: number | null;
	/** When does the cycle start. */
	cycle_start?: string | null;
	/** Indicates if the allowance is based on working on calendar days. */
	days_type?: string | null;
	/** When does the carryover start */
	employee_carry_over_starting_year?: number | null;
	/** When does the carryover expire in months. */
	expire_in_months?: number | null;
	/** Defines duration of the allowance cycles. Can be "yearly", "monthly_flexible" or "lifetime" */
	frequency?: string | null;
	/** Base amount of holiday allowance units multiplied by 100 */
	holiday_allowance_in_cents?: number | null;
	/** An array of leave type ids associated with that allowance */
	leave_type_ids?: Array<string> | null;
	/** Maximum the allowance can reach on accrued */
	maximum_amount_in_cents?: number | null;
	/** Allowance name set by the user */
	name?: string | null;
	/** Whether the allowance allows to request more days than available */
	negative_counter_type?: string | null;
	/** Indicates the position in the allowance when rendering them in UI */
	position?: number | null;
	/** Whether the allowance has proration enabled or not. */
	proration_type?: string | null;
	/** Whether the allowance days are prorrated or not */
	pto_proratio_enabled?: boolean | null;
	/** Configures how leaves duration is handled. */
	range_type?: string | null;
	/** How the accrued units of the allowance are rounded. It depends if the allowance is set in hours or days. */
	rounding?: string | null;
	/** Whether employees are notified when the allowance changes */
	send_notification?: boolean | null;
	/** This field configures the type of allowance (fixed balance, based on worked time) */
	source_units?: string | null;
	/** In case the allowance has tenure periods, when is this tenure applied. */
	tenure_period_transition?: string | null;
	/** The tenure periods associated with the allowance. */
	tenure_periods?: Array<{
		id?: string | null;
		period_type?: string | null;
		period_length?: number | null;
		adjustment_in_cents?: number | null;
		balance_type?: string | null;
		time_worked_based_hours_accrued_in_cents?: number | null;
		time_worked_based_per_hours_worked_in_cents?: number | null;
		max_cap_in_cents?: number | null;
	}> | null;
	/** Whether the allowance has tenure periods enabled or not. */
	tenure_periods_enabled?: boolean | null;
	/** Value to indicate how the allowance cycle is configured. Its an abbreviation of the first and last month. */
	timeoff_cycle?: string | null;
	/** The Id of the policy to which the allowance belongs to */
	timeoff_policy_id?: string | null;
	/** Flag to indicate if there is unlimited accrual. */
	unlimited_accrued_hours?: boolean | null;
	/** Flag to indicate if there is unlimited carry over. */
	unlimited_carry_over?: boolean | null;
	/** Boolean to flag if carryover does not expire */
	unlimited_carry_over_expiration?: boolean | null;
	/** Flag to indicate that the allowance has unlimited available days */
	unlimited_holidays?: boolean | null;
};

export type FactorialTimeoffAllowanceIncidence = {
	/** Unique identifier of the allowance incidence */
	id?: string | null;
	/** Employee id of the affected employee */
	employee_id?: string | null;
	/** Optional comment regarding the incidence */
	description?: string | null;
	/** How many units * 100 does the incidence add/substract. Can be positive or negative. Example is one unit */
	days_in_cents?: number | null;
	/** To what allowance does the incidence affect. It will dictate if its days or hours */
	timeoff_allowance_id?: string | null;
	/** When does the incidence take effect; this is for time off cycles calculations. */
	effective_on?: string | null;
	/** Whether the incidence affects the Accrued or the Available counter. */
	target_balance?: string | null;
	/** Unix timestamp when the DB record was created */
	created_at?: number | null;
	/** Unix timestamp when the DB record was last updated */
	updated_at?: number | null;
};

export type FactorialTimeoffAllowanceStatsNew = {
	/** A virtual ID for the allowance stat, composed of employee_id/allowance_id/reference_date. Cannot be used to fetch this resource. */
	id?: string | null;
	/** ID of the allowance these stats belong to. */
	allowance_id?: string | null;
	/** ID of the employee these stats belong to. */
	employee_id?: string | null;
	/** Calendar year used to scope cycle calculations. */
	year?: number | null;
	/** Array of cycle objects describing each accrual period for the allowance. */
	cycles?: Array<{
		id?: string | null;
		start_at?: string | null;
		end_at?: string | null;
		regular_start_at?: string | null;
		regular_end_at?: string | null;
		allowance_id?: string | null;
	}> | null;
	/** Carry over entries between cycles, typed as an array of CycleCarryOver value objects. */
	cycle_carry_overs?: Array<{
		/** The date on which the source cycle ended, from which these carry-over units originate. */
		from_cycle_ending_on?: string | null;
		/** Number of months after the cycle end date before carry-over units expire. Null means no expiry. */
		expire_in_months?: number | null;
		/** When true, carry-over units never expire regardless of expire_in_months. */
		non_expire?: boolean | null;
		/** Total carry-over units available from the source cycle (days or hours depending on allowance type). */
		total?: string | null;
		/** Individual leave entries that consumed carry-over units. */
		used?: Array<{
			/** Calendar day on which the leave was taken. */
			date?: string | null;
			/** Units consumed on that day (days or hours). */
			amount?: string | null;
		}> | null;
		/** Total carry-over units accumulated (may differ from total when caps apply). */
		accumulated?: string | null;
		/** Carry-over units that have expired. */
		expired?: string | null;
		/** Carry-over units already consumed by leave. */
		taken?: string | null;
	}> | null;
	/** Total carried over units accumulated from previous cycles. */
	accumulated_carry_over?: string | null;
	/** Remaining usable allowance units at the reference date, after usage, carry-over, and incidence adjustments. */
	available_days?: string | null;
	/** Total accrued/generated allowance units up to the reference date. */
	total_accrued_units?: string | null;
	/** Total entitlement for the cycle used by the Total row in counters (accrued + carry over + incidences, with backend cap/rounding rules applied before incidences). */
	total?: string | null;
	/** Sum of incidence units (adjustments) applied to this allowance. */
	incidences?: string | null;
	/** Sum of incidence units scoped to 'accrued' target balance for the current cycle, filtered by cycle coverage rules. */
	accrued_incidences?: string | null;
	/** Sum of incidence units scoped to non-accrued target balances for the current cycle, filtered by cycle coverage rules. */
	available_incidences?: string | null;
	/** Maximum balance cap enforced by policy (null if unlimited or no cap). */
	max_balance_cap?: string | null;
	/** Base policy entitlement for the cycle in allowance units (days or hours depending on allowance setup), before proration and adjustments. */
	policy_allowance?: string | null;
	/** Allowance days after proration based on employee tenure or configuration. */
	prorated_allowance_days?: string | null;
	/** Total allowance units in decimal form (null if not computed for the reference date yet). */
	total_in_decimal?: string | null;
	/** Units from carry over already consumed. */
	used_carry_over?: string | null;
	/** Total used days (converted from units) up to the reference date. */
	used_days?: string | null;
	/** Units consumed strictly until the given reference date (excludes future approved leaves). */
	used_units_until_reference_date?: string | null;
	/** Pending units scheduled (approved in the future) not yet counted as used until the reference date. */
	outstanding_units?: string | null;
};

export type FactorialTimeoffBlockedPeriodsPolicy = {
	/** Unique identifier of the blocked period */
	id?: string | null;
	/** Company id of the blocked period */
	company_id?: string | null;
	/** Name of the blocked period. */
	name?: string | null;
	/** Leave types for which absence request has been blocked */
	leave_type_ids?: Array<string> | null;
	/** The tenure periods associated with the allowance. */
	time_periods?: Array<{
		id?: string | null;
		policy_id?: string | null;
		name?: string | null;
		period_type?: string | null;
		start_on?: string | null;
		finish_on?: string | null;
		duration?: number | null;
		duration_unit?: string | null;
	}> | null;
	/** Type of access group */
	strategy?: string | null;
	/** Employees whose timeoff will be affected */
	members?: Array<string> | null;
	/** List of locations workplace identifiers where the employees are located */
	location_ids?: Array<string> | null;
	/** List of team identifiers which the selected employees belong to */
	team_ids?: Array<string> | null;
	/** List of legal entity identifiers which the selected employees belong to */
	legal_entity_ids?: Array<string> | null;
};

export type FactorialTimeoffFrenchLeaveDayCount = {
	/** Identifier of the leave this count belongs to */
	leave_id?: string | null;
	/** The counted quantity, expressed in the unit given by `unit` */
	amount?: number | null;
	/** Whether the amount is a number of days or of hours */
	unit?: string | null;
};

export type FactorialTimeoffLeave = {
	/** Identifier of the Leave */
	id?: string | null;
	/** ID of the company the leave belongs to */
	company_id?: string | null;
	/** ID of the employee taking the leave */
	employee_id?: string | null;
	/** First day of the leave */
	start_on?: string | null;
	/** Last day of the leave (inclusive); null while an open-ended leave has no end yet */
	finish_on?: string | null;
	/** Which half of the day a half-day leave covers — `beginning_of_day` or `end_of_day`; null for full-day leaves */
	half_day?: string | null;
	/** Free-text description of the leave */
	description?: string | null;
	/** The reason provided by the employee for taking the leave */
	reason?: string | null;
	/** ID of the leave type this leave is of */
	leave_type_id?: string | null;
	/** Denormalised name of the leave type */
	leave_type_name?: string | null;
	/** Tri-state approval status — true = approved, false = rejected, null = pending approval */
	approved?: boolean | null;
	/** The full name of the employee taking the leave */
	employee_full_name?: string | null;
	/** The start time of the leave */
	start_time?: string | null;
	/** Total hours the leave consumes, in hundredths of an hour (e.g. 800 = 8 hours); set for hourly leaves */
	hours_amount_in_cents?: number | null;
	/** The updated at date of the leave */
	updated_at?: string | null;
	/** The created at date of the leave */
	created_at?: string | null;
	/** The date when the leave was deleted */
	deleted_at?: string | null;
	/** The duration attributes of the leave */
	duration_attributes?: string | null;
	/** Per-day breakdown of the leave's workable and used units, keyed by calendar date. Populated only when the read requests `include_duration_by_day=true`; null otherwise. */
	duration_by_day_attributes?: {
		workable_units_by_day?: {
			days?: FactorialJsonValue | null;
			hours?: FactorialJsonValue | null;
		} | null;
		used_units_by_day?: {
			days?: FactorialJsonValue | null;
			hours?: FactorialJsonValue | null;
		} | null;
	} | null;
	/** Number of days taken for paid leave. Reflects the summed per-day used total when the per-day breakdown is computed; otherwise the leave's calendar-day duration. */
	days_taken?: number | null;
};

export type FactorialTimeoffLeaveType = {
	/** Identifier of the leave type */
	id?: string | null;
	/** Name of the leave type */
	name?: string | null;
	/** Translated name of the leave type, if available */
	translated_name?: string | null;
	/** Unique identifier of the leave type */
	identifier?: string | null;
	/** The color associated with this leave type */
	color?: string | null;
	/** Whether the leave type is active */
	active?: boolean | null;
	/** Whether the leave type is editable */
	editable?: boolean | null;
	/** Whether leaves of this type must be approved before they take effect (when false, requests are auto-approved on creation) */
	approval_required?: boolean | null;
	/** Whether leaves of this type consume an accruing balance/allowance (vs. a non-accruing type that does not draw down a balance) */
	accrues?: boolean | null;
	/** Whether an attachment (e.g. a sick note) can be added to leaves of this type */
	attachment?: boolean | null;
	/** Whether leaves of this type may be open-ended (created with no finish date) */
	allow_endless?: boolean | null;
	/** Whether requesting this leave type is restricted to specific employees or conditions rather than open to everyone */
	restricted?: boolean | null;
	/** Whether the leave type is visible to employees (vs. admin-only) */
	visibility?: boolean | null;
	/** Whether days taken under this leave type still count as workable (working) days */
	workable?: boolean | null;
	/** Whether leaves of this type are paid */
	payable?: boolean | null;
	/** ID of the company this leave type belongs to */
	company_id?: string | null;
	/** Whether an attachment is mandatory (not just allowed) to request this leave type */
	is_attachment_mandatory?: boolean | null;
	/** IDs of the allowances this leave type draws its balance from */
	allowance_ids?: Array<string> | null;
	/** Whether leaves of this type can be requested in half-day units */
	half_days_units_enabled?: boolean | null;
	/** Maximum number of days a single request may take, in hundredths of a day (e.g. 5000 = 50 days); null if unbounded */
	max_days_in_cents?: number | null;
	/** Minimum number of days a single request must take, in hundredths of a day (e.g. 1000 = 10 days); null if unbounded */
	min_days_in_cents?: number | null;
	/** Free-text description of the leave type */
	description?: string | null;
	/** Whether the requester must provide additional details (a reason) when requesting this leave type */
	details_required?: boolean | null;
};

export type FactorialTimeoffPolicy = {
	/** The policy id. */
	id?: string | null;
	/** Policy name. */
	name?: string | null;
	/** Whether this is the company's main (default) time off policy — the one employees fall under unless assigned a specific policy. */
	main?: boolean | null;
	/** ID of the company that owns this policy. */
	company_id?: string | null;
	/** The policy description. */
	description?: string | null;
};

export type FactorialTimeoffPolicyAssignment = {
	/** Unique identifier of the policy assignment */
	id?: string | null;
	/** ID of the time off policy assigned to the employee */
	timeoff_policy_id?: string | null;
	/** ID of the employee this assignment governs */
	employee_id?: string | null;
	/** Date from which this policy assignment takes effect for the employee */
	effective_at?: string | null;
};

export type FactorialTimeoffPolicyTimeline = {
	employee_id?: string | null;
	start_limit_date?: string | null;
	end_limit_date?: string | null;
	items?: Array<{
		policy_assignment?: {
			id?: string | null;
			timeoff_policy_id?: string | null;
			timeoff_policy_name?: string | null;
			is_initial?: boolean | null;
			employee_id?: string | null;
			effective_at?: string | null;
			end_effective_at?: string | null;
		} | null;
		start_at?: string | null;
		end_at?: string | null;
		is_first_item?: boolean | null;
		is_last_item?: boolean | null;
	}> | null;
	/** This is the employee id since it's a virtual entity */
	id?: string | null;
};

export type FactorialTrainingsCategory = {
	id?: string | null;
	name?: string | null;
	company_id?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type FactorialTrainingsSession = {
	/** id of the session */
	id?: string | null;
	name?: string | null;
	/** Identifier of the course */
	training_id?: string | null;
	/** Session description */
	description?: string | null;
	/** Identifier of the group */
	training_class_id?: string | null;
	/** Date when the session should start */
	starts_at?: string | null;
	/** Date when the session should end */
	ends_at?: string | null;
	/** Date when the session should end */
	due_date?: string | null;
	/** The duration in hours and minutes of the session */
	duration?: string | null;
	/** The mode the session will be handled, online, in person or hybrid. */
	modality?: string | null;
	/** Session schedule information (scheduled, self-paced) */
	schedule?: string | null;
	/** The link to see material from the session */
	link?: string | null;
	/** The place where the session takes place */
	location?: string | null;
	session_attendance_ids?: Array<string> | null;
	session_feedback_id?: string | null;
	/** if the session is subsidized */
	subsidized?: boolean | null;
	/** Status of the session */
	status?: string | null;
	/** Id of the recurrent session that is parent of the current one */
	parent_id?: string | null;
};

export type FactorialTrainingsSessionAccessMembership = {
	/** ID of this membership */
	id?: string | null;
	/** ID of the access associated with this membership */
	access_id?: string | null;
	/** ID of the employee associated with this membership */
	employee_id?: string | null;
	/** ID of the session associated with this membership */
	session_id?: string | null;
	/** First name of the user associated with this membership */
	first_name?: string | null;
	/** Last name of the user associated with this membership */
	last_name?: string | null;
	/** Job title of the user associated with this membership */
	job_title?: string | null;
};

export type FactorialTrainingsSessionAttendance = {
	/** Unique identifier of the session attendance */
	id?: string | null;
	/** Status of the session attendance */
	status?: string | null;
	/** Identifier of the session access membership */
	session_access_membership_id?: string | null;
	/** Identifier of the access associated with the employee */
	access_id?: string | null;
	/** Identifier of the employee */
	employee_id?: string | null;
	/** Completed duration in hours (decimal format, e.g. 1.5 means 1h 30m). Null when session attendance status is not completed. */
	completed_duration?: string | null;
};

export type FactorialTrainingsTraining = {
	/** Identifier of the course */
	id?: string | null;
	/** Company identifier */
	company_id?: string | null;
	/** The person that creates the training */
	author_id?: string | null;
	/** Employee identifier of the training author */
	author_employee_id?: string | null;
	/** Name of the training */
	name?: string | null;
	/** Code of the training */
	code?: string | null;
	/** Description of the training */
	description?: string | null;
	/** Creation date of the course */
	created_at?: string | null;
	/** Last modification date of the course */
	updated_at?: string | null;
	/** The name of the provider if any */
	external_provider?: string | null;
	/** External training */
	external?: boolean | null;
	total_cost?: number | null;
	/** Subsidized by Fundae */
	fundae_subsidized?: boolean | null;
	/** Marked as subsidized */
	subsidized?: boolean | null;
	cost?: number | null;
	subsidized_cost?: number | null;
	total_cost_decimal?: string | null;
	cost_decimal?: string | null;
	subsidized_cost_decimal?: string | null;
	/** List of ids of training categories */
	category_ids?: Array<string> | null;
	/** Training status. Can be one of the following values */
	status?: string | null;
	/** Year of the training */
	year?: number | null;
	/** Visible in catalog */
	catalog?: boolean | null;
	/** List of ids of training competencies */
	competency_ids?: Array<string> | null;
	/** The total direct cost of all course's groups */
	total_training_cost?: string | null;
	/** The total indirect cost of all course's groups */
	total_training_indirect_cost?: string | null;
	/** The total salary cost of all course's groups */
	total_training_salary_cost?: string | null;
	/** The total subsidized cost of all course's groups */
	total_training_subsidized_cost?: string | null;
	/** Number of participants of all course's groups */
	total_participants?: number | null;
	training_attendance_status?: string | null;
	/** Number of years this course is valid for */
	valid_for?: number | null;
	/** Objectives of the course */
	objectives?: string | null;
	/** Number of participants that have the course expired or about to expire in the next 3 months. Only applicable to trainings with validity period. */
	number_of_expired_participants?: number | null;
	/** The total duration in hours and minutes of the course */
	total_duration?: number | null;
	/** This field is used to define if the training is mandatory or not */
	is_mandatory?: boolean | null;
};

export type FactorialTrainingsTrainingClass = {
	/** Identifier of the training to which the class belongs to */
	id?: string | null;
	/** Identifier of the course */
	training_id?: string | null;
	/** Class name */
	name?: string | null;
	/** Class description */
	description?: string | null;
	/** Traning class start date */
	start_date?: string | null;
	/** Traning class end date */
	end_date?: string | null;
	/** Training-related expenses, such as instructor fees, materials, venue, and logistics. */
	cost?: string | null;
	/** General business expenses related to training, such as utilities and administrative fees. */
	indirect_cost?: string | null;
	/** Cost of all employees' time spent on the course. */
	salary_cost?: string | null;
	/** Amount of training expenses covered by financial aid or grants for this group. */
	subsidized_cost?: string | null;
	/** Total cost before subsidies, calculated as the sum of cost, indirect_cost, and salary_cost. */
	gross_cost?: string | null;
	/** Final cost after subsidies, calculated as gross_cost minus subsidized_cost. */
	net_cost?: string | null;
	/** Number of completed session attendances in this group. */
	completed_attendances_count?: number | null;
	/** Total number of session attendances expected in this group. */
	total_attendances_count?: number | null;
	/** Payment status of the cost of training class. */
	payment_status?: string | null;
	/** Currency of the training class */
	currency?: string | null;
	/** Date and time when the training class was created */
	created_at?: string | null;
};

export type FactorialTrainingsTrainingMembership = {
	/** Unique identifier for the training membership. */
	id?: string | null;
	/** Access_id associated to the employee, refers to employees/employees endpoint. */
	access_id?: string | null;
	/** Employee_id associated to the employee, refers to employees/employees endpoint. */
	employee_id?: string | null;
	/** This field is used to filter those trainings memberships that belongs to this training. */
	training_id?: string | null;
	/** This field is used to filter those trainings memberships whose attendance status is the given. */
	status?: string | null;
	/** Date on which the training will expire for the employee, calculated from the completion date, for trainings with an expiry date. */
	training_due_date?: string | null;
	/** The date on which the employee completed the training. */
	training_completed_at?: string | null;
};

export type FactorialWorkScheduleDayConfiguration = {
	id?: string | null;
	overlap_period_id?: string | null;
	weekday?: string | null;
	start_at?: string | null;
	duration_in_seconds?: number | null;
};

export type FactorialWorkScheduleOverlapPeriod = {
	/** Identifier of the overlap period */
	id?: string | null;
	/** Whether this is the default overlap period of the schedule */
	default?: boolean | null;
	/** Identifier of the schedule this overlap period belongs to */
	schedule_id?: string | null;
	/** Month the overlap period starts on */
	start_month?: number | null;
	/** Day of the month the overlap period starts on */
	start_day?: number | null;
	/** Month the overlap period ends on */
	end_month?: number | null;
	/** Day of the month the overlap period ends on */
	end_day?: number | null;
	/** Whether the schedule is flexible or fixed */
	schedule_type?: string | null;
};

export type FactorialWorkScheduleSchedule = {
	/** Identifier of the schedule */
	id?: string | null;
	/** Name of the schedule */
	name?: string | null;
	/** When the schedule was archived; null when the schedule is active */
	archived_at?: string | null;
	/** Identifier of the company the schedule belongs to */
	company_id?: string | null;
	/** When the schedule was created */
	created_at?: string | null;
	/** When the schedule was last updated */
	updated_at?: string | null;
	/** Identifiers of the employees assigned to the schedule */
	employee_ids?: Array<string> | null;
	/** Overlap periods that make up the schedule */
	periods?: Array<{
		id?: string | null;
		default?: boolean | null;
		schedule_id?: string | null;
		start_month?: number | null;
		start_day?: number | null;
		end_month?: number | null;
		end_day?: number | null;
		start_date?: string | null;
		end_date?: string | null;
		schedule_type?: string | null;
	}> | null;
};

export type FactorialOperationInputs = {
	'absences.get': {
		/** filter by absence incidence ids. */
		id: string;
	};
	'absences.list': {
		/** filter by absence incidence ids. */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'accountingSettings.get': {
		/** List of AccountingSetting IDs to filter. */
		id: string;
	};
	'accountingSettings.list': {
		/** List of AccountingSetting IDs to filter. */
		ids?: Array<string>;
		/** Filter by an array of legal entity IDs. */
		legal_entity_ids?: Array<string>;
		/** Start date for filtering accounting settings records based on their last update. */
		updated_from?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'accountingSettings.upsert': {
		/** External ID for the accounting setting. */
		external_id?: string;
		/** ID of the associated Legal Entity. */
		legal_entity_id: string;
		/** Default account for purchase invoices. */
		default_account_for_purchase_invoices_id?: string;
		/** Default account for vendors. */
		default_account_for_vendors_id?: string;
		/** Default account for banks. */
		default_account_for_banks_id?: string;
		/** Default suspense account. */
		default_account_for_suspense_id?: string;
		/** Default account for expenses. */
		default_account_for_expenses_id?: string;
		/** Default account for employees. */
		default_account_for_employees_id?: string;
		/** Default account for sale invoices. */
		default_account_for_sale_invoices_id?: string;
		/** Default account for clients. */
		default_account_for_clients_id?: string;
		/** Default account for benefits. */
		default_account_for_benefits_id?: string;
	};
	'accounts.create': {
		/** Name of the ledger account */
		name?: string;
		/** Number of the ledger account */
		number: string;
		/** Type of the ledger account */
		type:
			| 'equity'
			| 'non_current_asset'
			| 'current_asset'
			| 'bank'
			| 'non_current_liability'
			| 'current_liability'
			| 'expense'
			| 'income';
		/** Currency of the ledger account */
		currency: string;
		/** Legal entity ID of the ledger account */
		legal_entity_id: string;
		/** Id of the ledger account on the external system. This field is important to avoid having duplicated ledger accounts */
		external_id?: string;
	};
	'accounts.get': {
		/** Search ledger accounts by ID */
		id: string;
	};
	'accounts.list': {
		/** Search ledger accounts by ID */
		ids?: Array<string>;
		/** Search ledger accounts by legal_entity_id */
		legal_entity_ids?: Array<string>;
		/** Search ledger accounts by type */
		types?: Array<string>;
		/** Search ledger accounts by number */
		number?: string;
		/** Start date for filtering ledger accounts based on their last update. */
		updated_from?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'accounts.update': {
		/** Unique identifier in factorial for the ledger account */
		id: string;
		/** Name of the ledger account */
		name?: string;
		/** Number of the ledger account */
		number?: string;
		/** Type of the ledger account */
		type?:
			| 'equity'
			| 'non_current_asset'
			| 'current_asset'
			| 'bank'
			| 'non_current_liability'
			| 'current_liability'
			| 'expense'
			| 'income';
		/** Currency of the ledger account */
		currency?: string;
		/** Legal entity ID of the ledger account */
		legal_entity_id?: string;
		/** Id of the ledger account on the external system */
		external_id?: string;
	};
	'additionalCompensations.create': {
		/** Target contract version id, refers to contracts/contract_versions endpoint. */
		contract_version_id: string;
		/** Payroll concept id, refers to compensations/concepts endpoint. */
		payroll_concept_id: string;
		/** Amount strategy discriminator */
		amount_strategy_type:
			| 'contracts_fixed_amount_strategy'
			| 'contracts_variable_amount_strategy'
			| 'contracts_per_worked_day_amount_strategy';
		/** Amount value (required for Fixed and PerWorkedDay strategies) */
		amount?: number;
		/** Upper limit for Variable strategy (ignored for others) */
		upper_limit?: number;
		/** Definition object required when `amount_strategy_type = contracts_per_worked_day_amount_strategy`. Carries `calculation_source`, `reference_time`, `minimum_amount_of_hours_in_minutes`, `work_locations`, `timeoff_leave_type_ids`, and `eligible_days`. */
		per_worked_day_definition: {
			calculation_source: string;
			reference_time: string;
			minimum_amount_of_hours_in_minutes?: number;
			work_locations?: Array<string>;
			timeoff_leave_type_ids?: Array<string>;
			eligible_days?: Array<string>;
		};
		/** Free-text description */
		description?: string;
		/** Recurrence label. One of `monthly`, `every_2_months`, `every_3_months`, `every_4_months`, `every_5_months`, `every_6_months`, `every_7_months`, `every_8_months`, `every_9_months`, `every_10_months`, `every_11_months`, `every_12_months`. */
		recurrence?:
			| 'monthly'
			| 'every_2_months'
			| 'every_3_months'
			| 'every_4_months'
			| 'every_5_months'
			| 'every_6_months'
			| 'every_7_months'
			| 'every_8_months'
			| 'every_9_months'
			| 'every_10_months'
			| 'every_11_months'
			| 'every_12_months';
		/** Date of the first payment (must be on or after the contract version's effective month) */
		first_payment_on?: string;
	};
	'additionalCompensations.delete': {
		/** Additional compensation id to delete */
		id: string;
	};
	'additionalCompensations.get': {
		/** Filter by additional compensation ids */
		id: string;
	};
	'additionalCompensations.list': {
		/** Filter by additional compensation ids */
		ids?: Array<string>;
		/** Filter by contract version ids, refers to contracts/contract_versions endpoint. */
		contract_version_ids?: Array<string>;
		/** Filter by employee ids, refers to employees/employees endpoint. */
		employee_ids?: Array<string>;
		/** Filter by payroll concept ids, refers to compensations/concepts endpoint. */
		payroll_concept_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'additionalCompensations.update': {
		/** Additional compensation id */
		id: string;
		/** Amount strategy discriminator */
		amount_strategy_type?:
			| 'contracts_fixed_amount_strategy'
			| 'contracts_variable_amount_strategy'
			| 'contracts_per_worked_day_amount_strategy';
		/** Updated amount value (Fixed and PerWorkedDay strategies) */
		amount?: number;
		/** Updated upper limit (Variable strategy only) */
		upper_limit?: number;
		/** Definition object for PerWorkedDay strategies. Same shape as on create — replaces the previous definition when supplied. */
		per_worked_day_definition: {
			calculation_source: string;
			reference_time: string;
			minimum_amount_of_hours_in_minutes?: number;
			work_locations?: Array<string>;
			timeoff_leave_type_ids?: Array<string>;
			eligible_days?: Array<string>;
		};
		/** Free-text description */
		description?: string;
		/** Recurrence label. Same enum as on create. */
		recurrence?:
			| 'monthly'
			| 'every_2_months'
			| 'every_3_months'
			| 'every_4_months'
			| 'every_5_months'
			| 'every_6_months'
			| 'every_7_months'
			| 'every_8_months'
			| 'every_9_months'
			| 'every_10_months'
			| 'every_11_months'
			| 'every_12_months';
		/** Date of the first payment */
		first_payment_on?: string;
	};
	'agreements.bulkInitiate': {
		/** Review process ID */
		process_id: string;
	};
	'agreements.get': {
		/** Filter by action plan IDs */
		id: string;
	};
	'agreements.initiate': {
		/** Review process ID */
		process_id: string;
		/** Review process target ID */
		target_id: string;
	};
	'agreements.list': {
		/** Filter by action plan IDs */
		ids?: Array<string>;
		/** Filter by review process IDs */
		process_ids?: Array<string>;
		/** Filter by review process target IDs */
		target_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'allowanceIncidences.create': {
		/** Employee Id */
		employee_id: string;
		/** Allowance Id */
		timeoff_allowance_id: string;
		/** How many units multiplied by 100 do you want to add/substract. Can be positive or negative */
		days_in_cents: number;
		/** A free text field to add a description to the incidence */
		description?: string;
		/** When does the incidence take effect. This is related to the allowance cycle. */
		effective_on: string;
		/** Which counter does the incidence affect. Can be "accrued" or "available" */
		target_balance: 'available' | 'accrued';
		/** When set to true, it prevents notifications being sent to employee when this incidence is created */
		_skip_notifications?: boolean;
	};
	'allowanceIncidences.delete': {
		id: string;
	};
	'allowanceIncidences.get': {
		id: string;
	};
	'allowanceIncidences.list': {
		ids?: Array<string>;
		employee_ids?: Array<string>;
		timeoff_allowance_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'allowanceIncidences.update': {
		id: string;
		/** How many units multiplied by 100 do you want to add/substract. Can be positive or negative */
		days_in_cents?: number;
		/** Allowance Id */
		timeoff_allowance_id?: string;
		/** A free text field to add a description to the incidence */
		description?: string;
		/** When does the incidence take effect. This is related to the allowance cycle. */
		effective_on?: string;
		/** Which counter does the incidence affect. Can be "accrued" or "available" */
		target_balance?: 'available' | 'accrued';
	};
	'allowanceStats.get': {
		/** A virtual ID for the allowance stat, composed of employee_id/allowance_id/reference_date. Cannot be used to fetch this resource. */
		id: string;
	};
	'allowanceStats.list': {
		/** A virtual ID for the allowance stat, composed of employee_id/allowance_id/reference_date. Cannot be used to fetch this resource. */
		ids?: Array<string>;
		/** IDs of the employees to read allowance stats for, at most 25 per request. Leave it empty to read every employee you have access to. Naming an employee you cannot access returns an empty page rather than the stats for the others. */
		employee_ids?: Array<string>;
		/** Filter the stats by these allowance IDs */
		allowance_ids?: Array<string>;
		/** The reference date to calculate the allowance stats. If not provided, it will use today's date. */
		reference_date?: string;
		/** When provided, computes the stats as if the employee were moved to this target time off policy effective the day AFTER reference_date, so pass the day before the change date - for a change effective on 2026-08-03, send reference_date=2026-08-02. This truncates the source policy's current cycle… */
		simulate_policy_change_to_id?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'allowances.create': {
		/** Only for Allowances based on worked time. It represents how many units you need to work to be granted allowance units */
		accrued_denominator_in_cents?: number;
		/** Only for Allowances based on worked time. It represents how many units you are given per unit of time worked */
		accrued_factor_in_cents?: number;
		/** When can the accrued units be spent. */
		accrued_units_availability: 'current_cycle' | 'next_cycle';
		/** Sets the allowance units. Can be "days" or "hours" */
		allowance_type: 'days' | 'hours';
		/** Indicates how the allowance units are accrued. For example all_days means all allowance days are given on the first day of the cycle. */
		available_days:
			| 'all_days'
			| 'generated_days'
			| 'generated_days_monthly'
			| 'generated_days_monthly_first_day'
			| 'monthly_fifteenth'
			| 'mensiversary'
			| 'bimonthly_first_and_fifteenth'
			| 'bimonthly_fifteenth_and_last';
		/** How many units can carry over between cycles multiplied by 100 */
		carry_over_units_in_cents?: number;
		/** This setting flags if units taken during a bank holiday should be deducted or not from allowance. */
		count_holiday_as_workable: boolean;
		/** How many months does each allowance cycle last */
		cycle_length?: number;
		/** When does the cycle start. */
		cycle_start:
			| 'jan'
			| 'feb'
			| 'mar'
			| 'apr'
			| 'may'
			| 'jun'
			| 'jul'
			| 'aug'
			| 'sep'
			| 'oct'
			| 'nov'
			| 'dec'
			| 'employee_hired_date';
		/** Indicates if the allowance is based on working on calendar days. */
		days_type:
			| 'working_days'
			| 'natural_days'
			| 'natural_days_only_range'
			| 'french_calendar_days'
			| 'french_ouvres';
		/** When does the carryover expire in months. */
		expire_in_months?: number;
		/** Defines duration of the allowance cycles. Can be "yearly", "monthly_flexible" or "lifetime" */
		frequency?: 'monthly_flexible' | 'yearly' | 'lifetime';
		/** Base amount of holiday allowance units multiplied by 100 */
		holiday_allowance_in_cents: number;
		/** An array of leave type ids associated with that allowance */
		leave_type_ids: Array<string>;
		/** Maximum the allowance can reach on accrued */
		maximum_amount_in_cents?: number;
		/** Allowance name set by the user */
		name: string;
		/** Whether the allowance allows to request more days than available. */
		negative_counter_type:
			| 'negative_counter_disabled'
			| 'negative_counter_enabled';
		/** Indicates the position in the allowance when rendering them in UI */
		position?: number;
		/** Whether the allowance has proration enabled or not. */
		proration_type: 'proration_enabled' | 'proration_disabled';
		/** Whether the allowance days are prorated or not */
		pto_proratio_enabled: boolean;
		/** Configures how leaves duration is handled. */
		range_type?: 'exact_range' | 'extra_non_working_days_at_end';
		/** How the accrued units of the allowance are rounded. It depends if the allowance is set in hours or days. */
		rounding: 'half_day' | 'decimals' | 'quarters' | 'round_up';
		/** This field configures the type of allowance (fixed balance, based on worked time) */
		source_units: 'base_units' | 'overtime_units' | 'by_worked_time';
		/** In case the allowance has tenure periods, when is this tenure applied. */
		tenure_period_transition?:
			| 'beginning_of_cycle'
			| 'end_of_cycle'
			| 'after_milestone';
		/** Whether the allowance has tenure periods enabled or not. */
		tenure_periods_enabled?: boolean;
		/** The tenure periods associated with the allowance. */
		tenure_periods: Array<{
			adjustment_in_cents?: number;
			balance_type: 'fixed_balance' | 'time_worked_based';
			max_cap_in_cents?: number;
			period_length: number;
			period_type: 'months' | 'years';
			temp_id?: string;
			time_worked_based_hours_accrued_in_cents?: number;
			time_worked_based_per_hours_worked_in_cents?: number;
		}>;
		/** The Id of the policy to which the allowance belongs to */
		timeoff_policy_id: string;
		/** Flag to indicate if there is unlimited accrual. */
		unlimited_accrued_hours: boolean;
		/** Flag to indicate if there is unlimited carry over. */
		unlimited_carry_over: boolean;
		/** Boolean to flag if carryover does not expire */
		unlimited_carry_over_expiration: boolean;
		/** Flag to indicate that the allowance has unlimited available days */
		unlimited_holidays: boolean;
	};
	'allowances.delete': {
		id: string;
	};
	'allowances.deleteWithAltAllowance': {
		id: string;
		/** Allowance id sent to migrate existing incidences from the deleted allowance to the alternative allowance */
		alt_allowance_id: string;
	};
	'allowances.get': {
		/** Return only the allowances with these ids. */
		id: string;
	};
	'allowances.list': {
		/** Return only the allowances with these ids. */
		ids?: Array<string>;
		/** Return only the allowances belonging to this time-off policy. It takes one id, not a list. */
		timeoff_policy_id?: string;
		/** Set to true to return only the allowances funded by overtime hours, leaving out those accrued from a base entitlement or from worked time. Passing false has no effect. */
		by_overtime?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'allowances.update': {
		/** Unique identifier of the allowance to update */
		id: string;
		/** Only for Allowances based on worked time. It represents how many units you need to work to be granted allowance units */
		accrued_denominator_in_cents?: number;
		/** Only for Allowances based on worked time. It represents how many units you are given per unit of time worked */
		accrued_factor_in_cents?: number;
		/** Indicates how the allowance units are accrued. For example all_days means all allowance days are given on the first day of the cycle. */
		available_days?:
			| 'all_days'
			| 'generated_days'
			| 'generated_days_monthly'
			| 'generated_days_monthly_first_day'
			| 'monthly_fifteenth'
			| 'mensiversary'
			| 'bimonthly_first_and_fifteenth'
			| 'bimonthly_fifteenth_and_last';
		/** How many units can carry over between cycles multiplied by 100 */
		carry_over_units_in_cents?: number;
		/** This setting flags if units taken during a bank holiday should be deducted or not from allowance. */
		count_holiday_as_workable?: boolean;
		/** Indicates if the allowance is based on working on calendar days. */
		days_type?:
			| 'working_days'
			| 'natural_days'
			| 'natural_days_only_range'
			| 'french_calendar_days'
			| 'french_ouvres';
		/** When does the carryover expire in months. */
		expire_in_months?: number;
		/** Defines duration of the allowance cycles. Can be "yearly", "monthly_flexible" or "lifetime" */
		frequency?: 'monthly_flexible' | 'yearly' | 'lifetime';
		/** Base amount of holiday allowance units multiplied by 100 */
		holiday_allowance_in_cents?: number;
		/** An array of leave type ids associated with that allowance */
		leave_type_ids?: Array<string>;
		/** Maximum the allowance can reach on accrued */
		maximum_amount_in_cents?: number;
		/** Allowance name set by the user */
		name?: string;
		/** Whether the allowance allows to request more days than available. */
		negative_counter_type?:
			| 'negative_counter_disabled'
			| 'negative_counter_enabled';
		/** Indicates the position in the allowance when rendering them in UI */
		position?: number;
		/** Whether the allowance has proration enabled or not. */
		proration_type?: 'proration_enabled' | 'proration_disabled';
		/** Whether the allowance days are prorated or not */
		pto_proratio_enabled?: boolean;
		/** Configures how leaves duration is handled. */
		range_type?: 'exact_range' | 'extra_non_working_days_at_end';
		/** How the accrued units of the allowance are rounded. It depends if the allowance is set in hours or days. */
		rounding?: 'half_day' | 'decimals' | 'quarters' | 'round_up';
		/** In case the allowance has tenure periods, when is this tenure applied. */
		tenure_period_transition?:
			| 'beginning_of_cycle'
			| 'end_of_cycle'
			| 'after_milestone';
		/** Whether the allowance has tenure periods enabled or not. */
		tenure_periods_enabled?: boolean;
		/** The tenure periods associated with the allowance. */
		tenure_periods?: Array<{
			id?: string;
			adjustment_in_cents?: number;
			balance_type?: 'fixed_balance' | 'time_worked_based';
			max_cap_in_cents?: number;
			period_length?: number;
			period_type?: 'months' | 'years';
			temp_id?: string;
			time_worked_based_hours_accrued_in_cents?: number;
			time_worked_based_per_hours_worked_in_cents?: number;
			_destroy?: boolean;
		}>;
		/** Flag to indicate if there is unlimited accrual. */
		unlimited_accrued_hours?: boolean;
		/** Flag to indicate if there is unlimited carry over. */
		unlimited_carry_over?: boolean;
		/** Boolean to flag if carryover does not expire */
		unlimited_carry_over_expiration?: boolean;
		/** Flag to indicate that the allowance has unlimited available days */
		unlimited_holidays?: boolean;
	};
	'answers.create': {
		/** Identifier of the question */
		ats_question_id: string;
		/** Identifier of the application */
		ats_application_id: string;
		/** Value of the answer */
		value: string;
		/** Label of the question */
		original_question_label: string;
		/** Type of the question */
		original_question_type:
			| 'text'
			| 'long_text'
			| 'single_choice'
			| 'multiple_choice';
	};
	'answers.get': {
		/** Identifier of the answers */
		id: string;
	};
	'answers.list': {
		/** Identifier of the answers */
		ids?: Array<string>;
		/** Identifier of the apllications */
		ats_application_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'applicationPhases.get': {
		/** Application phases identifiers */
		id: string;
	};
	'applicationPhases.list': {
		/** Application phases identifiers */
		ids?: Array<string>;
		/** Job posting of application phases identifiers */
		ats_job_posting_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'applications.apply': {
		/** Company id of the application */
		company_id?: string;
		/** Application first name */
		first_name: string;
		/** Application last name */
		last_name: string;
		/** Application job posting id */
		ats_job_posting_id: string;
		/** Application candidate email */
		email: string;
		/** Application candidate phone */
		phone?: string;
		/** Application source */
		source?: string;
		/** Application medium */
		medium?: string;
		/** Application cover letter */
		cover_letter?: string;
		/** gender of the candidate. */
		gender?: string;
		/** Application consent talent pool */
		consent_to_talent_pool?: boolean;
		/** answers */
		answers?: Array<{
			ats_question_id: string;
			value?: FactorialJsonValue;
		}>;
	};
	'applications.create': {
		/** Application author id */
		author_id?: string;
		/** Application author type */
		author_type?: 'company' | 'access' | 'user';
		/** Application candidate phone */
		phone?: string;
		/** Application candidate id */
		ats_candidate_id?: string;
		/** Application job posting id */
		ats_job_posting_id: string;
		/** Application phase id */
		ats_application_phase_id?: string;
		/** Whether or not the candidate has given consent to be added to the talent pool */
		consent_to_talent_pool?: boolean;
		/** Application cover letter */
		cover_letter?: string;
		/** Application source */
		source?: string;
		/** Application medium */
		medium?: string;
		/** answers */
		answers?: Array<{
			ats_question_id: string;
			value?: FactorialJsonValue;
		}>;
	};
	'applications.delete': {
		id: string;
	};
	'applications.get': {
		/** Application ids to retrieve */
		id: string;
	};
	'applications.list': {
		/** Application ids to retrieve */
		ids?: Array<string>;
		/** Application job posting id to retrieve */
		ats_job_posting_id?: string;
		/** Retrieve applications by their qualified status */
		qualified?: boolean;
		/** Application phase id */
		ats_application_phase_id?: string;
		/** Application candidates ids */
		ats_candidate_ids?: Array<string>;
		/** Application rejection reason ids */
		ats_rejection_reason_ids?: Array<string>;
		/** Application search */
		search?: string;
		/** Application tag ids */
		ats_tags_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'applications.moveToPhase': {
		/** Application id to move */
		id: string;
		/** Target application phase id. Must belong to the same job posting as the application. Refers to ats/application_phases. */
		ats_application_phase_id: string;
	};
	'applications.update': {
		/** Application id */
		id: string;
		/** Application author id */
		author_id?: string;
		/** Application author type */
		author_type?: 'company' | 'access' | 'user';
		/** Application is qualified */
		qualified?: boolean;
		/** Application phase id */
		ats_application_phase_id?: string;
		/** Application disqualified reason */
		disqualified_reason?: string;
		/** Application candidate phone */
		phone?: string;
		/** Application rejection reason id */
		ats_rejection_reason_id?: string;
		/** Application source */
		source?: string;
		/** Application source id */
		source_id?: string;
	};
	'assetCategories.get': {
		/** Asset category identifiers to retrieve */
		id: string;
	};
	'assetCategories.list': {
		/** Asset category identifiers to retrieve */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'bankAccounts.createManual': {
		/** Factorial unique identifier of the legal entity. */
		legal_entity_id: string;
		/** Currency of bank account. */
		currency: string;
		/** Account number. */
		account_number: string;
		/** Account number type. */
		account_number_type:
			| 'iban'
			| 'sort_code_and_account_number'
			| 'routing_number_and_account_number'
			| 'clabe'
			| 'bank_name_and_account_number'
			| 'other';
		/** Alias for the bank account. */
		account_alias?: string;
		/** Factorial unique identifier of the ledger account. */
		ledger_account_id?: string;
		/** An array of bank account membership employee IDs. */
		bank_account_membership_employee_ids?: Array<string>;
		/** External ID for the bank account. */
		external_id?: string;
	};
	'bankAccounts.get': {
		/** An array of bank account IDs to filter by. */
		id: string;
	};
	'bankAccounts.list': {
		/** An array of bank account IDs to filter by. */
		ids?: Array<string>;
		/** A currency to filter by. */
		currency?: string;
		/** An array of legal entity IDs to filter by. */
		legal_entity_ids?: Array<string>;
		/** Filter by accounts updated from a specific date. */
		updated_from?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'blockedPeriods.create': {
		/** The company id */
		company_id: string;
		/** Name of the blocked period. */
		name: string;
		/** An array of leave type identifiers for which employees can not request timeoff */
		leave_type_ids: Array<string>;
	};
	'blockedPeriods.delete': {
		id: string;
	};
	'blockedPeriods.get': {
		id: string;
	};
	'blockedPeriods.list': {
		ids?: Array<string>;
		company_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'blockedPeriods.update': {
		id: string;
		/** Name of the blocked period. */
		name: string;
		/** List of leave type identifiers for which employees can not request timeoff edited */
		leave_type_ids: Array<string>;
		/** The tenure periods associated with the allowance edited. */
		time_periods_attributes: Array<{
			id?: string;
			name?: string;
			_destroy?: boolean;
			period_type?: string;
			duration?: number;
			duration_unit?: string;
			start_on?: string;
			finish_on?: string;
		}>;
		/** Type of access group */
		strategy: string;
		/** List of employees manually selected */
		members?: Array<string>;
		query?: string;
		/** List of team identifiers which the selected employees belong to */
		team_ids?: Array<string>;
		/** List of locations workplace identifiers where the employees are located */
		location_ids?: Array<string>;
		/** List of legal entity identifiers which the selected employees belong to */
		legal_entity_ids?: Array<string>;
	};
	'breakConfigurations.create': {
		/** Id of the time settings break configuration */
		time_settings_break_configuration_id: string;
		/** Id of the attendance employee setting */
		attendance_employees_setting_id: string;
		/** Status of the break configuration if enabled or not */
		enabled: boolean;
	};
	'breakConfigurations.get': {
		/** The break configuration ids to retrieve */
		id: string;
	};
	'breakConfigurations.list': {
		/** The break configuration ids to retrieve */
		ids?: Array<string>;
		/** Ids of the time settings break configuration */
		time_settings_break_configuration_ids?: Array<string>;
		/** Id of the attendance employee setting */
		attendance_employees_setting_id?: string;
		/** Status of the break configuration if enabled or not */
		enabled?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'breakConfigurations.update': {
		/** Id of the break configuration */
		id: string;
		/** Status of the break configuration if enabled or not */
		enabled?: boolean;
	};
	'budgetOptions.get': {
		/** Search budget options by ID */
		id: string;
	};
	'budgetOptions.list': {
		/** Search budget options by ID */
		ids?: Array<string>;
		/** Search budget options by employee IDs */
		employee_ids?: Array<string>;
		/** Filter budget options effective at this date */
		effective_at?: string;
		/** Include inactive budget options */
		include_inactive: boolean;
		/** Include archived budget options */
		include_archived: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'budgetStrategies.create': {
		/** Type of budget strategy. One of project_fixed_cost => ProjectFixedCost, total_budget => TimeAndMaterials, without_budget => WithoutBudget */
		budget_strategy_type:
			| 'project_fixed_cost'
			| 'total_budget'
			| 'without_budget';
		/** Planned amount in cents (for project_fixed_cost / total_budget) */
		planned_cents?: number;
		/** Planned time in minutes (for total_budget) */
		planned_minutes?: number;
		/** Fee amount in cents (for project_fixed_cost / total_budget when is billable) */
		fee_amount_cents?: number;
		/** Id of the project this budget strategy belongs to */
		project_id: string;
		/** Id of the subproject, if any */
		subproject_id?: string;
		/** Whether the budget strategy is delegated */
		delegated?: boolean;
	};
	'budgetStrategies.delete': {
		/** Id of the budget strategy to delete */
		id: string;
	};
	'budgetStrategies.get': {
		/** Filter budget strategies by these ids */
		id: string;
	};
	'budgetStrategies.list': {
		/** Filter budget strategies by these ids */
		ids?: Array<string>;
		/** Filter budget strategies by these project ids */
		project_ids?: Array<string>;
		/** Filter budget strategies by these subproject ids */
		subproject_ids?: Array<string>;
		/** When true, return only budget strategies without a subproject */
		without_subproject?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'budgetStrategies.update': {
		/** Id of the budget strategy to update */
		id: string;
		/** Planned amount in cents (for project_fixed_cost / total_budget) */
		planned_cents?: number;
		/** Planned time in minutes (for total_budget) */
		planned_minutes?: number;
		/** Fee amount in cents (for project_fixed_cost / total_budget when is billable) */
		fee_amount_cents?: number;
		/** Type of budget strategy. One of project_fixed_cost => ProjectFixedCost, total_budget => TimeAndMaterials, without_budget => WithoutBudget */
		budget_strategy_type?:
			| 'project_fixed_cost'
			| 'total_budget'
			| 'without_budget';
		/** Whether the budget strategy is delegated */
		delegated?: boolean;
	};
	'candidateSources.get': {
		/** a list of source identifiers. */
		id: string;
	};
	'candidateSources.list': {
		/** a list of source identifiers. */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'candidates.create': {
		/** first name of the candidate. */
		first_name: string;
		/** last name of the candidate. */
		last_name: string;
		/** email of the candidate. */
		email?: string;
		/** company identifier, refers to /core/me endpoint. */
		company_id: string;
		/** is the candidate part of talent pool? */
		talent_pool?: boolean;
		/** date when the consent was given. */
		consent_given_at?: string;
		/** source of the candidate. */
		source?: string;
		/** specifies additional details related to the source of the candidate, such as the referrer name for example if the source is referred. */
		medium?: string;
		/** phone number of the candidate. */
		phone_number?: string;
		/** personal web resource from the candidate. */
		personal_url?: string;
		/** gender of the candidate. */
		gender?: string;
	};
	'candidates.delete': {
		/** identifier of the candidate. */
		id: string;
	};
	'candidates.get': {
		/** list of candidate identifiers. */
		id: string;
	};
	'candidates.list': {
		/** list of candidate identifiers. */
		ids?: Array<string>;
		/** list of candidate emails. */
		emails?: Array<string>;
		/** list of team identifiers, refers to teams/teams endpoint. */
		team_ids?: Array<string>;
		/** list of location identifiers, refers to locations/locations endpoint. */
		location_ids?: Array<string>;
		/** source of the candidate. */
		source?: Array<string>;
		/** is the candidate remote? */
		remote?: boolean;
		/** list of job posting identifiers, refers to ats/job_postings endpoint. */
		job_posting_ids?: Array<string>;
		/** minimum average rating of the candidate. */
		minimum_average_rating?: number;
		/** is the candidate active? */
		active?: boolean;
		/** is the candidate part of talent pool? */
		talent_pool?: boolean;
		/** is the candidate archived? */
		archived?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'candidates.update': {
		/** identifier of the candidate. */
		id: string;
		/** email of the candidate. */
		email?: string;
		/** first name of the candidate. */
		first_name?: string;
		/** last name of the candidate. */
		last_name?: string;
		/** is the candidate part of talent pool? */
		talent_pool?: boolean;
		/** date when the consent was given. */
		consent_given_at?: string;
		/** phone number of the candidate. */
		phone_number?: string;
		/** personal web resource from the candidate. */
		personal_url?: string;
	};
	'cardPayments.get': {
		/** An array of card payment IDs to filter by. */
		id: string;
	};
	'cardPayments.list': {
		/** An array of card payment IDs to filter by. */
		ids?: Array<string>;
		/** An array of banking accounts ID to filter */
		account_ids?: Array<string>;
		/** The status of the card payment. */
		status?: 'pending' | 'closed' | 'reversed' | 'rejected';
		/** Date from which the card payment was created in factorial. */
		from?: string;
		/** Date until which the card payment was created in factorial. */
		to?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'categories.get': {
		/** Search categories by ID */
		id: string;
	};
	'categories.list': {
		/** Search categories by ID */
		ids?: Array<string>;
		/** Search categories by company IDs */
		company_ids?: Array<string>;
		/** Search subcategories by parent category ID */
		parent_category_ids?: Array<string>;
		/** Filter by category level */
		category_level: 'category' | 'subcategory' | 'all';
		/** Filter by category type */
		type: 'mileage' | 'expense' | 'perdiem' | 'all';
		/** Filter by category status */
		statuses: Array<'deleted' | 'disabled' | 'enabled'>;
		/** Search by category label or identifier */
		search?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'codes.create': {
		/** Code Value */
		code: string;
		/** Related object ID. Used together with codeable_type */
		codeable_id: string;
		/** Related object type. Used together with codeable_id */
		codeable_type: string;
		/** Integration name */
		integration:
			| 'a3innuva'
			| 'a3nom'
			| 'agenda'
			| 'paierh'
			| 'yeap_paierh'
			| 'silae'
			| 'sage100'
			| 'datev'
			| 'datev_api'
			| 'datev_lug_api'
			| 'datev_lauds'
			| 'team_system'
			| 'zucchetti'
			| 'gispaghe'
			| 'job_sistemi';
	};
	'codes.delete': {
		id: string;
	};
	'codes.list': {
		/** Code Value */
		code?: string;
		/** Payroll Integration names */
		integrations: Array<
			| 'a3innuva'
			| 'a3nom'
			| 'agenda'
			| 'paierh'
			| 'yeap_paierh'
			| 'silae'
			| 'sage100'
			| 'datev'
			| 'datev_api'
			| 'datev_lug_api'
			| 'datev_lauds'
			| 'team_system'
			| 'zucchetti'
			| 'gispaghe'
			| 'job_sistemi'
		>;
		/** Related object ID. Used together with codeable_type */
		codeable_id?: string;
		/** Related object type. Used together with codeable_id */
		codeable_type?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'codes.update': {
		/** Code identifier */
		id: string;
		/** Code Value */
		code: string;
	};
	'comments.create': {
		/** identifier of the post */
		post_id: string;
		/** Text of the comment */
		text: string;
	};
	'comments.delete': {
		/** identifier of the comment */
		id: string;
	};
	'comments.get': {
		/** identifiers of the comment */
		id: string;
	};
	'comments.list': {
		/** identifiers of the post */
		post_ids: Array<string>;
		/** identifiers of the comment */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'comments.update': {
		/** identifier of the comment */
		id: string;
		/** identifier of the post */
		post_id: string;
		/** Text of the comment */
		text: string;
	};
	'companyEmployeeScoreScales.get': {
		/** Filter by company IDs */
		id: string;
	};
	'companyEmployeeScoreScales.list': {
		/** Filter by company IDs */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'companyEmployeeScoreScales.set': {
		id: string;
		scale_id: string;
	};
	'companyHolidays.get': {
		/** Return only the company holidays with these ids. */
		id: string;
	};
	'companyHolidays.list': {
		/** Return only the company holidays with these ids. */
		ids?: Array<string>;
		/** Return only the holidays declared for these locations. A company holiday always belongs to exactly one location. */
		location_ids?: Array<string>;
		/** Return only the holidays of the locations that are the default workplace of somebody in these teams. It reaches teams through employees, not directly. */
		team_ids?: Array<string>;
		/** Filter by the default location of these employees */
		employee_ids?: Array<string>;
		/** Return only the holidays falling on or after this date. Usable on its own, as an open-ended lower bound. */
		start_at?: string;
		/** Return only the holidays falling on or before this date. Usable on its own, as an open-ended upper bound. */
		end_at?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'compensations.create': {
		contract_version_id: string;
		contracts_taxonomy_id: string;
		description?: string;
		compensation_type?: string;
		amount?: number;
		unit?: string;
		sync_with_supplements?: boolean;
		payroll_policy_id?: string;
		recurrence_count?: number;
		starts_on?: string;
		recurrence?: string;
		first_payment_on?: string;
		calculation?: string;
		time_condition?: 'full_day' | 'half_day' | 'custom';
		minimum_amount_of_hours?: number;
		minimum_amount_of_hours_in_cents?: number;
	};
	'compensations.delete': {
		id: string;
	};
	'compensations.get': {
		/** Return only the compensations with these ids. */
		id: string;
	};
	'compensations.list': {
		/** Return only the compensations with these ids. */
		ids?: Array<string>;
		/** Return only the compensations belonging to these contract versions. */
		contract_version_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'compensations.update': {
		id: string;
		contracts_taxonomy_id: string;
		description?: string;
		compensation_type?: string;
		amount?: number;
		unit?: string;
		sync_with_supplements?: boolean;
		payroll_policy_id?: string;
		recurrence_count?: number;
		starts_on?: string;
		recurrence?: string;
		first_payment_on?: string;
		calculation?: string;
		time_condition?: 'full_day' | 'half_day' | 'custom';
		minimum_amount_of_hours?: number;
		minimum_amount_of_hours_in_cents?: number;
	};
	'concepts.create': {
		/** Concept category */
		category:
			| 'earnings_fixed_salary'
			| 'earnings_variable'
			| 'earnings_benefits_in_kind'
			| 'earnings_others'
			| 'deductions'
			| 'company_contribution'
			| 'summarized_values';
		/** Company id that owns the concept */
		company_id: string;
		/** Concept description */
		description?: string;
		/** Display label */
		label: string;
		/** Unit type */
		unit_type?: 'distance' | 'money' | 'time' | 'unit';
	};
	'concepts.get': {
		/** Filter by concept ids */
		id: string;
	};
	'concepts.list': {
		/** Filter by concept ids */
		ids?: Array<string>;
		/** Return only the concepts in these categories: `earnings_fixed_salary`, `earnings_variable`, `earnings_benefits_in_kind`, `earnings_others`, `deductions`, `company_contribution` or `summarized_values`. */
		categories?: Array<
			| 'earnings_fixed_salary'
			| 'earnings_variable'
			| 'earnings_benefits_in_kind'
			| 'earnings_others'
			| 'deductions'
			| 'company_contribution'
			| 'summarized_values'
		>;
		/** When true, returns only active concepts */
		with_active_status?: boolean;
		/** When true, returns active concepts only; when false, only inactive */
		enabled?: boolean;
		/** Set to true to return only the concepts Factorial ships by default, leaving out the ones the company created itself. Passing false has no effect. */
		default?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'concepts.update': {
		/** The identifier of the concept to update */
		id: string;
		/** Concept category (custom concepts only) */
		category?:
			| 'earnings_fixed_salary'
			| 'earnings_variable'
			| 'earnings_benefits_in_kind'
			| 'earnings_others'
			| 'deductions'
			| 'company_contribution'
			| 'summarized_values';
		/** Concept description (custom concepts only) */
		description?: string;
		/** Display label (custom concepts only) */
		label?: string;
		/** Unit type (custom concepts only). It can't be changed once the concept is created, so a different value is rejected */
		unit_type?: 'distance' | 'money' | 'time' | 'unit';
		/** Marks the concept as labor cost (custom concepts only) */
		labor_cost?: boolean;
		/** Activates / deactivates the concept (default and custom concepts) */
		enabled?: boolean;
	};
	'contacts.create': {
		/** The commercial name of the Contact. */
		name: string;
		/** Tax identification number assigned to the Contact. */
		tax_id?: string;
		/** The official or legal name of the Contact. */
		legal_name?: string;
		/** The address object containing street, city, etc. */
		address: {
			/** Street address line 1. */
			line1: string;
			/** Street address line 2 or additional info. */
			line2?: string;
			/** City where the Contact is located. */
			city: string;
			/** Postal or ZIP code. */
			postal_code: string;
			/** State or region for the Contact. */
			state: string;
			/** Two-letter ISO country code. */
			country_code: string;
		};
		/** International Bank Account Number if provided. */
		iban?: string;
		/** Bank or branch code for the Contact if relevant. */
		bank_code?: string;
		/** The external id of the contact. */
		external_id?: string;
		/** List of project IDs associated with the Contact. */
		project_ids?: Array<string>;
		/** The website of the Contact. */
		website?: string;
		/** The email of the Contact. */
		email?: string;
		/** The phone number of the Contact. */
		phone_number?: string;
	};
	'contacts.get': {
		/** List of Contact IDs to filter by. */
		id: string;
	};
	'contacts.list': {
		/** List of Contact IDs to filter by. */
		ids?: Array<string>;
		/** List of Tax IDs to filter by. */
		tax_ids?: Array<string>;
		/** Filter by partial match of a contact's legal name. */
		legal_name?: string;
		/** The commercial name of the Contact. */
		name?: string;
		/** Type of the contact (defaults to Vendor). */
		contact_type?: 'client' | 'vendor';
		/** The website of the Contact. */
		website?: string;
		/** The email of the Contact. */
		email?: string;
		/** The phone number of the Contact. */
		phone_number?: string;
		/** Start date for filtering Contacts records based on their last update. */
		updated_from?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'contacts.update': {
		/** ID of the Contact to update. */
		id: string;
		/** Tax identification number assigned to the Contact. */
		tax_id?: string;
		/** The official or legal name of the Contact. */
		legal_name?: string;
		/** The commercial name of the Contact. */
		name?: string;
		/** The address object containing street, city, etc. Example: { "city": "East Ariana", "country_code": "SC", "line1": "93402 Spencer Points", "line2": "Apt. 555", "postal_code": "61471", "state": "Oklahoma" } */
		address: {
			/** Street address line 1. */
			line1: string;
			/** Street address line 2 or additional info. */
			line2?: string;
			/** City where the Contact is located. */
			city: string;
			/** Postal or ZIP code. */
			postal_code: string;
			/** State or region for the Contact. */
			state: string;
			/** Two-letter ISO country code. */
			country_code: string;
		};
		/** The website of the Contact. */
		website?: string;
		/** The email of the Contact. */
		email?: string;
		/** The phone number of the Contact. */
		phone_number?: string;
	};
	'contractActivityPeriods.list': {
		/** The contract whose periods are returned. Required — periods are computed per contract rather than stored, so they cannot be listed across a company. */
		contract_id: string;
	};
	'contractChanges.get': {
		/** filter by contract change incidence ids. */
		id: string;
	};
	'contractChanges.list': {
		/** filter by contract change incidence ids. */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'contractTemplates.get': {
		/** Filter by contract template IDs */
		id: string;
	};
	'contractTemplates.list': {
		/** Filter by contract template IDs */
		ids?: Array<string>;
		/** Filter by company ID */
		company_id?: string;
		/** Filter by contract version type (e.g., es for Spain, fr for France) */
		contract_version_type?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'contractVersionHistories.get': {
		/** the ids of the contract versions. */
		id: string;
	};
	'contractVersionHistories.list': {
		/** the ids of the contract versions. */
		ids?: Array<string>;
		/** the ids of the contract versions. */
		contract_version_ids?: Array<string>;
		/** the ids of the employees. */
		employee_ids?: Array<string>;
		/** the date to filter the contract version histories. */
		current_on?: string;
		/** the date to filter the contract version histories. */
		changes_lteq?: string;
		/** the date to filter the contract version histories. */
		changes_gteq?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'contractVersionMetaData.list': {
		/** list of contract version ids identifiers. */
		contract_version_ids: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'contractVersions.create': {
		/** employee identifier, refers to /employees/employees endpoint. */
		employee_id: string;
		/** the day the specific contract starts, in case of hiring the same than starts_on. */
		effective_on: string;
		/** the day the employee is hired. */
		starts_on: string;
		/** the day the employee is terminated. */
		ends_on?: string;
		/** the frequency of the working hours. */
		working_hours_frequency?: string;
		/** the days of the week the employee works. */
		working_week_days?: string;
		/** the amount of hours the employee works. */
		working_hours?: number;
		/** the maximum amount of hours the employee can work in a year. */
		max_legal_yearly_hours?: number;
		/** the maximum amount of hours the employee can work in a week. */
		maximum_weekly_hours?: number;
		/** the minimum amount of minutes the employee must rest between working periods. */
		min_rest_minutes_between_days?: number;
		/** the maximum amount of minutes the employee can work in a day. */
		max_work_minutes_per_day?: number;
		/** the maximum amount of days the employee can work in a row. */
		max_work_days_in_row?: number;
		/** the minimum amount of hours the employee must rest in a row. */
		min_rest_hours_in_row?: number;
		/** the frequency of the salary payment. When adding a salary to a contract that previously had none, both salary_amount and salary_frequency must be provided together. */
		salary_frequency?: string;
		/** the amount of money the employee earns in cents. */
		salary_amount?: number;
		/** job title of the employee. */
		job_title?: string;
		/** a flag that indicates if the employee has a trial period. */
		has_trial_period?: boolean;
		/** when the trial period ends. */
		trial_period_ends_on?: string;
		/** Working time percentage in cents (e.g., when an employee is working part-time, the percentage of full-time hours they are working). */
		working_time_percentage_in_cents?: number;
		/** Allows companies to define how annual working hours are spread across the year to ensure compliance with legal limits. */
		annual_working_time_distribution?: 'limit_workdays' | 'limit_daily_hours';
		/** wether to copy the current contract version. */
		copy_current_contract_version?: boolean;
		/** Defines whether a bank holiday should be considered as a workable or non-workable day. */
		bank_holiday_treatment?: 'workable' | 'non_workable';
		/** the uuid node in the job catalog tree. For now it only supports level nodes. From this point in the job catalog tree you can get the full ancestor path to the root node including the role. Refer to job_catalog/tree_nodes endpoint. */
		job_catalog_tree_node_uuid?: string;
		/** Identifier for the German base salary type. References a payroll concept available via the /payroll/concepts endpoint. */
		de_base_salary_type_id?: string;
		/** List of country-specific field inputs (e.g. contract_type). Each entry sets one templated field. Discover valid field_name/value_id combinations per country and legal entity via GET /resources/contracts/materialized_templates. */
		country_data_inputs?: Array<{
			/** The templated field to set (e.g. contract_type). */
			field_name: string;
			/** The id of the option to assign to the field. */
			value_id: string;
			/** Only used when the option was sourced from an installed payroll integration (e.g. A3innuva). Leave unset for regular field inputs. */
			integration_source?: string;
			/** Only used together with integration_source, to label an option that does not yet exist locally. Leave unset for regular field inputs. */
			label?: string;
		}>;
	};
	'contractVersions.delete': {
		/** contract version identifier. */
		id: string;
	};
	'contractVersions.get': {
		/** Return only the contract versions with these ids. */
		id: string;
	};
	'contractVersions.list': {
		/** Return only the contract versions with these ids. */
		ids?: Array<string>;
		/** Return only the contract versions of these employees. */
		employee_ids?: Array<string>;
		/** filters contracts of employees with effective_on date less or equal than the given date. */
		date?: string;
		/** the uuid of nodes in the job catalog tree. As only level nodes are accepted and persisted, so filtering with other node types will return no results. Refer to job_catalog/tree_nodes endpoint. */
		job_catalog_tree_node_uuids: Array<string>;
		/** Filter contract versions updated on or after this timestamp (ISO 8601). */
		updated_at_gteq?: string;
		/** Filter contract versions updated on or before this timestamp (ISO 8601). */
		updated_at_lteq?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'contractVersions.update': {
		/** contract version identifier. */
		id: string;
		/** employee identifier, refers to /employees/employees endpoint. */
		employee_id?: string;
		/** the day the specific contract starts, in case of hiring the same than starts_on. */
		effective_on?: string;
		/** the day the employee is hired. */
		starts_on?: string;
		/** the day the employee is terminated. */
		ends_on?: string;
		/** the frequency of the working hours. */
		working_hours_frequency?: string;
		/** the days of the week the employee works. */
		working_week_days?: string;
		/** the amount of hours the employee works. */
		working_hours?: number;
		/** the frequency of the salary payment. When adding a salary to a contract that previously had none, both salary_amount and salary_frequency must be provided together. */
		salary_frequency?: string;
		/** the amount of money the employee earns. When adding a salary to a contract that previously had none, both salary_amount and salary_frequency must be provided together. */
		salary_amount?: number;
		/** job title of the employee. */
		job_title?: string;
		/** the uuid node in the job catalog tree. For now it only supports level nodes. From this point in the job catalog tree you can get the full ancestor path to the root node including the role. Refer to job_catalog/tree_nodes endpoint. */
		job_catalog_tree_node_uuid?: string;
		/** cotization group identifier. */
		es_cotization_group?: number;
		/** professional category identifier. */
		es_professional_category_id?: string;
		/** education level identifier. */
		es_education_level_id?: string;
		/** contract type identifier. */
		es_contract_type_id?: string;
		/** working day type identifier. */
		es_working_day_type_id?: string;
		/** a flag that indicates if the employee has a trial period. */
		has_trial_period?: boolean;
		/** when the trial period ends. */
		trial_period_ends_on?: string;
		/** Defines whether a bank holiday should be considered as a workable or non-workable day. */
		bank_holiday_treatment?: 'workable' | 'non_workable';
		/** Working time percentage in cents (e.g., when an employee is working part-time, the percentage of full-time hours they are working). */
		working_time_percentage_in_cents?: number;
		/** Allows companies to define how annual working hours are spread across the year to ensure compliance with legal limits. */
		annual_working_time_distribution?: 'limit_workdays' | 'limit_daily_hours';
		/** Identifier for the German base salary type. References a payroll concept available via the /payroll/concepts endpoint. */
		de_base_salary_type_id?: string;
		/** List of country-specific field inputs (e.g. contract_type). Each entry sets one templated field. Discover valid field_name/value_id combinations per country and legal entity via GET /resources/contracts/materialized_templates. */
		country_data_inputs?: Array<{
			/** The templated field to set (e.g. contract_type). */
			field_name: string;
			/** The id of the option to assign to the field. */
			value_id: string;
			/** Only used when the option was sourced from an installed payroll integration (e.g. A3innuva). Leave unset for regular field inputs. */
			integration_source?: string;
			/** Only used together with integration_source, to label an option that does not yet exist locally. Leave unset for regular field inputs. */
			label?: string;
		}>;
	};
	'contracts.get': {
		/** Return only the contracts with these ids. */
		id: string;
	};
	'contracts.list': {
		/** Return only the contracts with these ids. */
		ids?: Array<string>;
		/** Return only the contracts of these employees. */
		employee_ids?: Array<string>;
		/** Return only the contracts starting exactly on this date. This is an equality match on the contract's start date, not a lower bound. */
		starts_on?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'costCenterMemberships.bulkCreateUpdate': {
		employee_id: string;
		memberships: Array<{
			id?: string;
			cost_center_id: string;
			start_date: string;
			end_date?: string;
			percentage: number;
		}>;
		company_id: string;
	};
	'costCenterMemberships.list': {
		/** To retreive active cost center memberships for a specific cost center */
		cost_center_id?: string;
		/** To retreive active cost center memberships for a specific employee */
		employee_id?: string;
		/** To retreive active cost center memberships for a specific date */
		active_on?: string;
		/** To retreive only active cost center memberships, this is the default behavior */
		only_active?: boolean;
		/** To retreive cost center memberships applying on a specific date */
		applying_on?: string;
		/** retrieve the cost center memberships for a specific company */
		company_id?: string;
		/** retrieve the cost center memberships for a list of cost centers */
		cost_center_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'costCenters.create': {
		/** Name of the cost center. */
		name: string;
		/** Company id the cost center belongs to. */
		company_id: string;
		/** Legal entity id the cost center belongs to. */
		legal_entity_id?: string;
		/** Optional unique code of the cost center. */
		code?: string;
		/** Optional free text describing the cost center. */
		description?: string;
	};
	'costCenters.delete': {
		id: string;
	};
	'costCenters.edit': {
		/** Id of the cost center to edit. */
		id: string;
		/** New name of the cost center. */
		name?: string;
		/** New code of the cost center. */
		code?: string;
		/** New description of the cost center. */
		description?: string;
		/** Deprecated and unused; the company is derived from the authenticated credentials. */
		company_id?: string;
	};
	'costCenters.get': {
		id: string;
	};
	'costCenters.list': {
		ids?: Array<string>;
		/** Company id to filter cost centers by. */
		company_id?: string;
		legal_entity_ids?: Array<string>;
		include_actives_on_date?: string;
		search?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'credentials.list': {
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'customResourcesValues.create': {
		/** Identifier of the schema this value belongs to */
		schema_id: string;
		/** The identifier of the employee that owns the resource value */
		employee_id: string;
		/** The identifier of the resource that owns the resource value */
		custom_resource_id?: string;
		/** Identifier of the field this value belongs to */
		field_id: string;
		/** Value for schema custom field */
		value: string;
	};
	'customResourcesValues.get': {
		/** Values identifiers */
		id: string;
	};
	'customResourcesValues.list': {
		/** Values identifiers */
		ids?: Array<string>;
		/** Employee identifiers */
		employee_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'cycles.get': {
		/** Compensation cycle ids */
		id: string;
	};
	'cycles.list': {
		/** Compensation cycle ids */
		ids?: Array<string>;
		/** Filter by single company id */
		company_id?: string;
		/** Filter by company ids */
		company_ids?: Array<string>;
		/** Cycle recurrence (e.g. monthly) */
		recurrence?: string;
		/** Cycle currency (ISO-4217) */
		currency?: string;
		/** Cycle country (ISO-3166 alpha-2 lowercase) */
		country?: string;
		/** Include archived cycles in the response */
		include_archived?: boolean;
		/** Include hidden cycles in the response */
		include_hidden?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'dayConfigurations.bulkCud': {
		overlap_period_id: string;
		day_configurations: Array<{
			id?: string;
			weekday: string;
			start_at?: string;
			duration_in_seconds: number;
		}>;
	};
	'dayConfigurations.get': {
		id: string;
	};
	'dayConfigurations.list': {
		ids?: Array<string>;
		overlap_period_id?: string;
		schedule_id?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'documents.delete': {
		id: string;
	};
	'documents.get': {
		/** list of document identifiers. */
		id: string;
	};
	'documents.list': {
		/** flag to indicate if the document belongs to a bookkeeper. */
		by_bookkeeper_documents?: boolean;
		/** flag to indicate if the document is pending assignment. */
		by_pending_assignment: boolean;
		/** flag to indicate if the document is in the trash bin. */
		by_trash_bin: boolean;
		/** flag to indicate if the document doesn't have a folder. */
		by_without_folder?: boolean;
		/** list of employee identifiers. */
		employee_ids?: Array<string>;
		/** folder identifier. */
		folder_id?: string;
		/** list of document identifiers. */
		ids?: Array<string>;
		/** leave identifier associated to the document, refers to /timeoff/leaves endpoint. */
		leave_id?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'documents.moveToTrashBin': {
		/** list of document identifiers. */
		document_ids: Array<string>;
	};
	'documents.restoreFromTrashBin': {
		/** list of document identifiers. */
		document_ids: Array<string>;
	};
	'documents.update': {
		/** document identifiers. */
		id: string;
		/** flag to indicate if the document is public. */
		public: boolean;
		/** employee identifier associated to the document. */
		employee_id?: string;
		/** folder identifier, references to documents/folders endpoint. */
		folder_id?: string;
		/** flag to indicate if the document requires an electronic signature. */
		request_esignature: boolean;
		/** list of user access identifiers associated to the document, refers to /employees/employees endpoint. */
		signee_ids: Array<string>;
	};
	'editTimesheetRequests.create': {
		/** Id of the employee related. */
		employee_id: string;
		/** Type of the request. Could be create_shift, update_shift or delete_shift. */
		request_type: 'create_shift' | 'delete_shift' | 'update_shift';
		/** Reason or comment justifying the edit timesheet request. */
		reason?: string;
		/** Date of the shift in case the request is to create a new shift. */
		date?: string;
		/** Clock in of the shift in case is for create or edit a shift. */
		clock_in?: string;
		/** Clock in of the shift in case is for create or edit a shift. */
		clock_out?: string;
		/** If the shift is a workable shift or a break in case is for create or edit a shift. */
		workable?: boolean;
		/** The id of the shift in case is for edit or delete a shift. */
		attendance_shift_id?: string;
		/** Reference date of the shift in case is for create or edit a shift. */
		reference_date?: string;
		/** Id of the break in case is for create or editing a break. */
		time_settings_break_configuration_id?: string;
		/** Type of the location in case is for create or edit a shift. */
		location_type?: 'office' | 'business_trip' | 'work_from_home';
		/** Shift observations in case is for create or edit a shift. */
		observations?: string;
		/** Id of the workplace (location) for the shift. */
		workplace_id?: string;
		/** Id of the clock-in work area within the workplace. */
		clock_in_work_area_id?: string;
		/** Id of the clock-out work area within the workplace. */
		clock_out_work_area_id?: string;
	};
	'editTimesheetRequests.delete': {
		id: string;
	};
	'editTimesheetRequests.get': {
		/** Return only the timesheet-edit requests with these ids. */
		id: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'editTimesheetRequests.list': {
		/** Return only the timesheet-edit requests with these ids. */
		ids?: Array<string>;
		/** Return only the requests raised for these employees. */
		employee_ids?: Array<string>;
		/** Return only the requests targeting this existing attendance shift. Requests that propose a brand-new shift have no shift yet and are never matched. */
		shift_id?: string;
		/** Set to true to return only the requests still awaiting a decision (`approved` is null). Passing false has no effect: it does not restrict the result to already-decided requests. */
		pending?: boolean;
		/** Return only the requests about a timesheet day on or after this date. This is the day the request refers to, not the day it was created. Given without `end_on` it matches that single day. */
		start_on?: string;
		/** Return only the requests about a timesheet day on or before this date. Given without `start_on` it matches every request up to that day. */
		end_on?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'editTimesheetRequests.update': {
		/** Id of the edit timesheet request to update. */
		id: string;
		/** The id of the shift. */
		attendance_shift_id?: string;
		/** Clock in of the shift. */
		clock_in?: string;
		/** Clock in of the shift. */
		clock_out?: string;
		/** Date of the shift in case the request. */
		date?: string;
		/** Reference date of the shift. */
		reference_date?: string;
		/** Id of the employee related. */
		employee_id: string;
		/** Type of the location. */
		location_type?: 'office' | 'business_trip' | 'work_from_home';
		/** Shift observations. */
		observations?: string;
		/** Reason or comment justifying the edit timesheet request. */
		reason?: string;
		/** Id of the break. */
		time_settings_break_configuration_id?: string;
		/** Id of the workplace (location) for the shift. */
		workplace_id?: string;
		/** Id of the clock-in work area within the workplace. */
		clock_in_work_area_id?: string;
		/** Id of the clock-out work area within the workplace. */
		clock_out_work_area_id?: string;
	};
	'employeeScoreScales.get': {
		/** Filter by employee score scale IDs */
		id: string;
	};
	'employeeScoreScales.list': {
		/** Filter by employee score scale IDs */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'employees.createWithContract': {
		/** company id of the employee, you can get it in companies/legal_entities endpoint. */
		company_id: string;
		/** name of the employee. */
		first_name: string;
		/** last name of the employee. */
		last_name: string;
		/** login email of the new employee. Not the personal email. */
		email: string;
		/** the day the specific contract starts, in case of hiring the same than contract_starts_on. */
		contract_effective_on?: string;
		/** the day the employee is hired. */
		contract_starts_on?: string;
		/** the day the contract ends. */
		ends_on?: string;
		/** gender of the employee (male | female). */
		gender?: string;
		/** national identifier number. */
		identifier?: string;
		/** type of identifier (ex passport). */
		identifier_type?: string;
		/** identifier expiration date. */
		identifier_expiration_date?: string;
		/** birthday of the employee. */
		birthday_on?: string;
		/** nationality country code of the employee (Spain ES, United Kingdom GB). */
		nationality?: string;
		/** address of the employee. */
		address_line1?: string;
		/** address of the employee. */
		address_line_2?: string;
		/** postal code of the employee. */
		postal_code?: string;
		/** city of the employee. */
		city?: string;
		/** state/province/region of the employee. */
		state?: string;
		/** country code of the employee (Spain ES, United Kingdom GB). */
		country?: string;
		/** bank account number of the employee. */
		bank_number?: string;
		/** code to identify banks and financial institutions globally. */
		swift_bic?: string;
		/** id of manager, you can get the manager_id from employees endpoint. */
		manager_id?: string;
		/** id of manager, you can get the manager_id from employees endpoint. */
		timeoff_manager_id?: string;
		/** legal entity of the employee, references to companies/legal_entities. */
		legal_entity_id?: string;
		/** identity number or string used inside a company to internally identify the employee. */
		company_identifier?: string;
		/** date since when the employee is working in the company. */
		seniority_calculation_date?: string;
		/** the uuid of nodes in the job catalog tree. For now it only supports level nodes. From this point in the job catalog tree you can get the full ancestor path to the root node including the role. Refer to job_catalog/tree_nodes endpoint. */
		job_catalog_tree_node_uuid?: string;
		/** team id of the employee. */
		team_id?: string;
		/** location id of the employee, references to locations/locations. */
		location_id?: string;
		/** social security number of the employee. */
		social_security_number?: string;
		/** does the employee have a trial period? */
		has_trial_period?: boolean;
		/** when the trial period ends. */
		trial_period_ends_on?: string;
		/** name of the emergency contact. */
		contact_name?: string;
		/** phone number of the emergency contact. */
		contact_number?: string;
		/** phone number of the employee. */
		phone_number?: string;
		/** A3Innuva employee code. */
		a3_innuva_code?: string;
		/** A3Nom employee code. */
		a3_nom_code?: string;
		/** Defines whether a bank holiday should be considered as a workable or non-workable day. */
		contracts_bank_holiday_treatment?: 'workable' | 'non_workable';
		/** the annual working time distribution of the employee. */
		contracts_annual_working_time_distribution?:
			| 'limit_workdays'
			| 'limit_daily_hours';
		/** Working time percentage in cents (e.g., when an employee is working part-time, the percentage of full-time hours they are working). */
		contracts_working_time_percentage_in_cents?: number;
		/** the maximum amount of hours the employee can work in a year. */
		contracts_max_legal_yearly_hours?: number;
		/** the maximum amount of hours the employee can work in a week. */
		contracts_maximum_weekly_hours?: number;
	};
	'employees.get': {
		/** Return only the employees with these ids. Ids outside what the reader may see are dropped, rather than failing the whole read. */
		id: string;
	};
	'employees.invite': {
		/** id of the unconfirmed employee */
		id: string;
		/** id of the company */
		company_id: string;
	};
	'employees.list': {
		/** Return only the employees with these ids. Ids outside what the reader may see are dropped, rather than failing the whole read. */
		ids?: Array<string>;
		/** filter by employee access ids. */
		access_ids?: Array<string>;
		/** filter by employee emails. */
		emails?: Array<string>;
		/** filter by employee name. */
		full_text_name?: string;
		/** Filter employees by their latest update timestamp (`updated_at`), on or after this date. Only the date is considered; any time component is ignored (matching starts at 00:00:00 of the given date). Note: `updated_at` only stores the most recent update, so an employee updated multiple times is… */
		updated_at_gteq?: string;
		/** Return only the employees whose contract is under these legal entities. */
		legal_entity_ids?: Array<string>;
		/** filter by employee company identifier. */
		company_identifier?: string;
		/** Set to true to keep only the employees not terminated as of today: those with no termination date, or one still in the future. Passing false has no effect, and it is ignored altogether when `include_active_and_terminated` is set. */
		only_active?: boolean;
		/** Return only the employees who belong to these teams. */
		team_ids?: Array<string>;
		/** Return only the employees whose default workplace is one of these locations. */
		location_ids?: Array<string>;
		/** Set to true to return only the employees who have at least one direct report. Passing false has no effect. */
		only_managers?: boolean;
		/** filter by employee names that start with the given text. */
		name_starts_with?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'employees.setRegularAccessStartDate': {
		/** id of the employee. */
		id: string;
		/** the date the employee will start working in the company. */
		starts_on?: string;
	};
	'employees.terminate': {
		/** id of the employee. */
		id: string;
		/** when the employee will be terminated. */
		terminated_on: string;
		/** A reason for the termination. */
		termination_reason?: string;
		/** id of manager that terminates the employee, you can get the manager_id from employees endpoint. */
		termination_assigned_manager_id?: string;
		/** When true, automatically opens a backfill position (vacancy or requisition) for the terminated employee. Requires ATS to be enabled with an automatic backfill setting configured. When false or omitted, no backfill is created. */
		open_backfill?: boolean;
	};
	'employees.unterminate': {
		/** id of the employee. */
		id: string;
	};
	'employees.update': {
		/** id of the employee. */
		id: string;
		/** access_id of the creator. */
		access_id?: string;
		/** gender of the employee (male | female). */
		gender?: string;
		/** name of the employee. */
		first_name?: string;
		/** last name of the employee. */
		last_name?: string;
		/** national identifier number. */
		identifier?: string;
		/** type of identifier (ex passport). */
		identifier_type?: string;
		/** birthday of the employee. */
		birthday_on?: string;
		/** nationality country code of the employee (Spain ES, United Kingdom GB). */
		nationality?: string;
		/** address of the employee. */
		address_line_1?: string;
		/** address of the employee. */
		address_line_2?: string;
		/** postal code of the employee. */
		postal_code?: string;
		/** city of the employee. */
		city?: string;
		/** state/province/region of the employee. */
		state?: string;
		/** country code of the employee (Spain ES, United Kingdom GB). */
		country?: string;
		/** bank account number of the employee, in the format given by bank_number_format. */
		bank_number?: string;
		/** format of bank_number. Required when bank_number is set. */
		bank_number_format?:
			| 'iban'
			| 'sort_code_and_account_number'
			| 'routing_number_and_account_number'
			| 'clabe'
			| 'other'
			| 'bank_name_and_account_number';
		/** SWIFT/BIC for iban, the sort code for sort_code_and_account_number, the routing number for routing_number_and_account_number, the bank name for bank_name_and_account_number. Required for those three formats. */
		swift_bic?: string;
		/** id of manager, you can get the manager_id from employees endpoint. */
		manager_id?: string;
		/** id of manager, you can get the manager_id from employees endpoint. */
		timeoff_manager_id?: string;
		/** social security number of the employee. */
		social_security_number?: string;
		/** does the employee have work permit? */
		has_work_permit?: boolean;
		/** phone number of the employee. */
		phone_number?: string;
		/** identity number or string used inside a company to internally identify the employee. */
		company_identifier?: string;
		/** date since when the employee is working in the company. */
		seniority_calculation_date?: string;
		/** legal entity of the employee, references to companies/legal_entities. */
		legal_entity_id?: string;
		/** location id of the employee, references to locations/locations. */
		location_id?: string;
		/** nickname of the employee or a name that defines the employee better. */
		preferred_name?: string;
		/** pronouns that an employee uses to define themselves. */
		pronouns?: string;
		/** name of the employee contact. */
		contact_name?: string;
		/** phone number of the employee contact . */
		contact_number?: string;
		/** personal email of the employee. */
		personal_email?: string;
		/** Email address for company communications and notifications. Separate from login email. */
		communications_email?: string;
		/** officially certified level of disability granted by public administration for individuals with physical or mental impairments, expressed in cents */
		disability_percentage_cents?: number;
		/** identifier expiration date */
		identifier_expiration_date?: string;
	};
	'employeesCompensations.create': {
		/** Parent payroll run id, refers to compensations/payroll_runs endpoint. */
		payroll_run_id: string;
		/** Employee id (participant of the payroll run), refers to employees/employees endpoint. */
		employee_id: string;
		/** Payroll concept id, refers to compensations/concepts endpoint. */
		concept_id: string;
		/** Amount value (nullable; required when is_overwritten=true) */
		amount?: number;
		/** When true, the provided `amount` becomes `amount_overwritten` */
		is_overwritten: boolean;
		/** Amount strategy discriminator */
		strategy_type?:
			| 'compensations_fixed_amount_strategy'
			| 'compensations_variable_amount_strategy'
			| 'compensations_per_worked_day_amount_strategy';
		/** Unit symbol (e.g. `EUR`) */
		unit_symbol?: string;
		/** Upper limit for variable strategy (ignored for fixed / per_worked_day) */
		upper_limit?: number;
		/** Per-day rate (only used for per_worked_day strategy) */
		per_day_rate?: number;
	};
	'employeesCompensations.delete': {
		/** Employee compensation id to delete */
		id: string;
	};
	'employeesCompensations.get': {
		/** Return only the employee compensation rows with these ids. */
		id: string;
	};
	'employeesCompensations.list': {
		/** Return only the employee compensation rows with these ids. */
		ids?: Array<string>;
		/** Filter by payroll run ids, refers to compensations/payroll_runs endpoint. */
		payroll_run_ids?: Array<string>;
		/** Filter by parent cycle ids, refers to compensations/cycles endpoint. */
		cycle_ids?: Array<string>;
		/** Filter by employee ids (participants of the payroll run) */
		payroll_run_employee_ids?: Array<string>;
		/** Filter by payroll concept ids, refers to compensations/concepts endpoint. */
		payroll_concept_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'employeesCompensations.update': {
		/** Employee compensation id */
		id: string;
		amount?: number;
		/** Manual override of the strategy-computed amount; not allowed on fixed-strategy records (422 `overwrite_not_applicable`) */
		amount_overwritten?: number;
		/** When true, the provided `amount` becomes `amount_overwritten` */
		is_overwritten: boolean;
		/** Amount strategy discriminator */
		strategy_type?:
			| 'compensations_fixed_amount_strategy'
			| 'compensations_variable_amount_strategy'
			| 'compensations_per_worked_day_amount_strategy';
		/** Unit symbol (e.g. `EUR`) */
		unit_symbol?: string;
		/** Upper limit for variable-strategy compensations (nullable; ignored on fixed / per_worked_day strategies) */
		upper_limit?: number;
		/** Per-day rate for per_worked_day strategies (nullable; ignored on fixed / variable strategies) */
		per_day_rate?: number;
	};
	'estimatedTimes.list': {
		start_on: string;
		end_on: string;
		employee_ids: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'evaluationForms.get': {
		/** List of IDs of the evaluation forms to be fetched. */
		id: string;
	};
	'evaluationForms.list': {
		/** List of IDs of the evaluation forms to be fetched. */
		ids?: Array<string>;
		/** List of IDs of the job postings to filter the evaluation forms by. */
		ats_job_posting_ids?: Array<string>;
		/** If true, only the evaluation forms that are templates will be fetched. */
		template?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'evaluationForms.saveAsTemplate': {
		/** Id of the evaluation form to be saved as a template. */
		id: string;
	};
	'expensables.bulkSetToPaid': {
		/** The IDs of the expensables to set to paid */
		ids: Array<string>;
	};
	'expensables.get': {
		/** Return only the expensables with these ids. */
		id: string;
	};
	'expensables.list': {
		/** Return only the expensables with these ids. */
		ids?: Array<string>;
		company_id?: string;
		/** Return only the expensables filed inside these expense groups, the report or trip bundles an employee submits several expensables in. */
		group_ids?: Array<string>;
		by_resources?: Array<Record<string, FactorialJsonValue>>;
		/** Return only the expensables whose spending employee is one of these. When `reporter_ids` is given too the two are OR'ed, not intersected: the result holds the expensables owned by these employees plus the ones submitted by those reporters. */
		employee_ids?: Array<string>;
		/** Return only the expensables submitted by these employees on somebody else's behalf, such as an assistant or an office manager. OR'ed with `employee_ids` when both are given. */
		reporter_ids?: Array<string>;
		/** Return only the expensables in these states: `draft`, `pending`, `changes_requested`, `approved`, `rejected`, `reversed`, `in_payroll`, `sent_to_pay` or `paid`. */
		status?: Array<
			| 'pending'
			| 'changes_requested'
			| 'approved'
			| 'paid'
			| 'rejected'
			| 'reversed'
			| 'draft'
			| 'in_payroll'
			| 'sent_to_pay'
		>;
		/** Return only the expensables created this way: `manual` (entered by a person) or `automatic` (raised from a card transaction). Those are the only two values the filter understands, and any other string makes the read return nothing at all rather than ignoring the filter. */
		creation_type?: Array<string>;
		/** Start of the window of expense dates (`effective_on`) to return, inclusive. It only takes effect together with `to`: given on its own it is ignored and no date narrowing happens. */
		from?: string;
		/** End of the window of expense dates (`effective_on`) to return, inclusive. It only takes effect together with `from`. */
		to?: string;
		search?: string;
		include_grouped: boolean;
		include_attachments: boolean;
		include_manual_drafts: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'expensables.updateReimbursableAmount': {
		/** The ID of the expensable */
		id: string;
		/** The reimbursable amount in cents */
		reimbursable_amount: number;
	};
	'expenseRecords.get': {
		/** Retrieve only the expense records that matches the project ids provided in the request. */
		id: string;
	};
	'expenseRecords.list': {
		/** Retrieve only the expense records that matches the project ids provided in the request. */
		ids?: Array<string>;
		/** Retrieve only the expense records with end date greater than or equal to the start date provided in the request. */
		start_date?: string;
		/** Retrieve only the expense records with start date less than or equal to the end date provided in the request. */
		end_date?: string;
		/** Retrieve only the expense records that matches the expense ids provided in the request. */
		expense_ids?: Array<string>;
		/** Retrieve only the expense records that matches the project ids provided in the request. */
		project_ids?: Array<string>;
		/** Retrieve only the expense records that matches the subproject ids provided in the request. */
		subproject_ids?: Array<string>;
		/** Retrieve only the expense records that matches the updated after date provided in the request. */
		updated_after?: string;
		/** Retrieve only the expense records that matches the employee user name like provided in the request. */
		employee_user_name_like?: string;
		/** Retrieve only the expense records that matches the project worker ids provided in the request. */
		project_worker_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'expenses.get': {
		/** Return only the expenses with these ids. */
		id: string;
	};
	'expenses.list': {
		/** Return only the expenses with these ids. */
		ids?: Array<string>;
		/** Return only the expenses attached to these expensables. An expense is the detail record of an expensable, so this is the usual way to reach it from the header. */
		expenses_expensable_ids?: Array<string>;
		/** Whether to include manual drafts */
		include_manual_drafts: boolean;
		/** Return only the expenses of these employees. */
		employee_ids?: Array<string>;
		/** The ids of the external authorizations to filter by */
		external_authorization_ids?: Array<string>;
		/** Return only the expenses paid with these cards. */
		card_ids?: Array<string>;
		/** Return only the expenses raised from these card payments. */
		card_payment_ids?: Array<string>;
		/** Wether to include the attachments */
		include_attachments: boolean;
		/** Start of the window of expense dates (`effective_on`) to return, inclusive. It only takes effect together with `to`: given on its own it is ignored. */
		from?: string;
		/** End of the window of expense dates (`effective_on`) to return, exclusive. It only takes effect together with `from`. */
		to?: string;
		/** Return only the expenses under these payment disputes. */
		dispute_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'exportableExpenses.list': {
		/** Export only the expenses with an effective date on or after this date */
		start_date: string;
		/** Export only the expenses with an effective date on or before this date */
		end_date: string;
		/** Export only the expenses of these projects */
		project_ids: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'familySituations.create': {
		/** Employee id. */
		employee_id: string;
		/** Civil status of the employee. */
		civil_status?:
			| 'single'
			| 'cohabitating'
			| 'divorced'
			| 'married'
			| 'civil_partnership'
			| 'separated'
			| 'widow'
			| 'not_applicable'
			| 'unknown';
		/** Number of dependants of the employee. */
		number_of_dependants?: number;
	};
	'familySituations.list': {
		/** employee ids. */
		employee_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'familySituations.update': {
		/** Family situation id. */
		id: string;
		/** Employee id. */
		employee_id: string;
		/** Civil status of the employee. */
		civil_status?:
			| 'single'
			| 'cohabitating'
			| 'divorced'
			| 'married'
			| 'unknown'
			| 'civil_partnership'
			| 'separated'
			| 'widow'
			| 'not_applicable';
		/** Number of dependants of the employee. */
		number_of_dependants?: number;
	};
	'feedbacks.create': {
		/** the ID of the candidate to whom the new feedback will be associated. */
		ats_candidate_id: string;
		/** the overall rating from 1 to 5 to be given to the candidate's application. */
		rating?: number;
		/** the ID of the application related to the feedback. */
		ats_application_id?: string;
		/** the ID of the phase within the application related to the feedback. */
		ats_application_phase_id?: string;
		/** a string describing the feedback provided. */
		description?: string;
		/** the IDs of the accesses for sending notifications if they have it enabled. They must have permissions to see the assosiated application. */
		mention_ids?: Array<string>;
		/** IDs of the form to which the feedback belongs if the evaluation forms feature is active. */
		ats_evaluation_forms_id?: string;
	};
	'feedbacks.delete': {
		id: string;
	};
	'feedbacks.get': {
		/** retrieve only the feedbacks that match the IDs passed in the request. */
		id: string;
	};
	'feedbacks.list': {
		/** retrieve only the feedbacks that match the IDs passed in the request. */
		ids?: Array<string>;
		/** filter feedbacks based on multiple application IDs. */
		ats_application_ids?: Array<string>;
		/** fetch feedbacks related to a specific candidate. */
		ats_candidate_id?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'feedbacks.update': {
		/** the ID of the feedback entry to be updated. */
		id: string;
		/** the overall rating from 1 to 5 for the candidate's application. */
		rating?: number;
		/** the description of the feedback provided. */
		description?: string;
		/** the ID of the phase within the application related to the feedback. */
		ats_application_phase_id?: string;
	};
	'fields.create': {
		/** Company identifier where this field belongs */
		company_id: string;
		/** Group of employees that can edit the field */
		editable?:
			| 'owned'
			| 'reportees'
			| 'team_leader'
			| 'legal_entity'
			| 'everybody';
		/** Group of employees that can see the field */
		visible?:
			| 'owned'
			| 'reportees'
			| 'team_leader'
			| 'legal_entity'
			| 'everybody';
		/** Field label */
		label?: string;
		field_type:
			| 'text'
			| 'long_text'
			| 'date'
			| 'rating'
			| 'checkbox'
			| 'single_choice'
			| 'multiple_choice'
			| 'money'
			| 'cents';
		/** Minimum value in range field type */
		min_value?: number;
		/** Maximum value in range field type */
		max_value?: number;
		/** Requirement to fill this field */
		required?: boolean;
		/** Array of options */
		options?: Array<string>;
		position?: number;
	};
	'fields.delete': {
		id: string;
	};
	'fields.get': {
		/** Field identifiers */
		id: string;
	};
	'fields.list': {
		/** Field identifiers */
		ids?: Array<string>;
		/** Filter fields by type */
		field_type?:
			| 'text'
			| 'long_text'
			| 'date'
			| 'rating'
			| 'checkbox'
			| 'single_choice'
			| 'multiple_choice'
			| 'money'
			| 'cents';
		/** Field label */
		label?: string;
		/** Custom field slug */
		slug?: string;
		/** Company identifier where this field belongs */
		company_id?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'financialDocuments.get': {
		/** Return only the financial documents with these ids. */
		id: string;
	};
	'financialDocuments.list': {
		/** Return only the documents of this company. It must be a company the reader has access to: an id outside that set makes the read fail rather than come back empty. */
		company_id?: string;
		/** Return only the financial documents with these ids. */
		ids?: Array<string>;
		/** Return only the documents issued by this vendor contact. */
		vendor_id?: string;
		/** Return only the documents in this currency, as an uppercase ISO 4217 code. It takes one code, not a list. */
		currency?: string;
		/** Return only the documents in these states: `processing`, `review` (awaiting approval), `sent_to_pay` or `paid`. */
		statuses?: Array<'processing' | 'review' | 'sent_to_pay' | 'paid'>;
		/** Return only the documents booked against these legal entities. */
		legal_entity_ids?: Array<string>;
		/** Return only the documents of these kinds: `invoice`, `receipt` or `credit_note`. */
		document_types?: Array<'invoice' | 'receipt' | 'credit_note'>;
		/** Filter financial documents updated from a specific date */
		updated_from?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'financialDocuments.update': {
		/** Identifier of the financial document to update. */
		id: string;
		/** Company identifier, as returned by the credentials endpoint (`/resources/api_public/credentials`). */
		company_id: string;
		/** Document currency (ISO 4217). */
		currency?: string;
		/** Total amount in cents. Ignored when line_items are provided, since the line items own the totals. */
		total_amount_cents?: number;
		/** Document number. Must be unique per vendor for purchases; a duplicate returns a 409 with the same machine-readable invoice_number error key as the create endpoint. */
		document_number?: string;
		/** Document date. */
		document_date?: string;
		/** Due date. */
		due_date?: string;
		/** Status of the document. Transitions have real side effects: `sent_to_pay` enqueues a payment request in Factorial, and `paid` marks the document as paid (manual payment). Once a document is `sent_to_pay`, its payment lifecycle is owned by the payment flow in Factorial — do not set `paid`… */
		status: 'processing' | 'review' | 'sent_to_pay' | 'paid';
		/** Validation timestamp, as returned by the read endpoint (e.g. `2020-01-01T00:00:00.000Z`). Setting it on a not-yet-validated document validates it: the strict required-field set (currency, amounts, document number, dates, vendor, legal entity) is enforced on that transition, not before. */
		validated_at?: string;
		/** Tax breakdown, as returned by the read endpoint — send back what you read (adjusted to your changes). Replaced as sent; ignored when line_items are provided, since the line items own the totals. */
		taxes: Array<{
			amount_cents?: number;
			percentage?: number;
			base_amount_cents?: number;
			type?: 'vat' | 'personal_income';
			tax_type_id?: string;
			tax_type_name?: string;
			tax_rates?: Array<{
				percentage: number;
			}>;
		}>;
		/** Purchase-invoice line items. Rows are addressed by id, never by position: rows carrying an id update the matching line item, rows without an id create new ones, and persisted rows missing from the set are deleted. Send an empty array to remove all line items, or omit the field entirely to leave… */
		line_items?: Array<{
			id?: string;
			description: string;
			quantity: number;
			unit_price_cents: number;
			tax_rate_id?: string;
			discount_percentage?: number;
		}>;
		/** Legal entity identifier of the financial document. */
		legal_entity_id?: string;
		/** Vendor identifier (Finance contact). */
		vendor_id?: string;
		/** Type of the financial document. One of `invoice`, `credit_note`, `receipt`. */
		document_type?: 'invoice' | 'credit_note' | 'receipt';
		/** For credit notes, the referenced original document by internal id (e.g. `135`). */
		parent_financial_document_id?: string;
		/** Free-text internal notes about the financial document. Kept unchanged when the field is absent. */
		additional_information?: string;
	};
	'folders.create': {
		/** Company ID */
		company_id: string;
		/** Folder name */
		name: string;
		/** The space of the folder is related to the type of documents that will be stored in it. You should always use "employee_my_documents" */
		space: string;
	};
	'folders.get': {
		/** ids of the folders. */
		id: string;
	};
	'folders.list': {
		/** Active folder. */
		active?: boolean;
		/** Employee id */
		employee_id?: string;
		/** ids of the folders. */
		ids?: Array<string>;
		/** Name of the folder. */
		name?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'folders.update': {
		/** Folder id */
		id: string;
		/** Company ID */
		company_id: string;
		/** Folder name */
		name: string;
	};
	'frenchContractTypes.get': {
		/** list of contract type identifiers. */
		id: string;
	};
	'frenchContractTypes.list': {
		/** list of contract type identifiers. */
		ids?: Array<string>;
		/** whether to show archived types or not. */
		archived?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'frenchLeaveDayCounts.list': {
		/** Only return day counts for these leaves. Required unless `from` and `to` are sent */
		leave_ids?: Array<string>;
		/** Only return day counts for leaves belonging to these employees */
		employee_ids?: Array<string>;
		/** Start of the period the count is computed over (YYYY-MM-DD). Leaves are filtered to those overlapping the period, and a leave extending beyond it is counted only for the days inside. Must be sent together with `to`. Required unless `leave_ids` is sent. */
		from?: string;
		/** End of the period the count is computed over (YYYY-MM-DD). Must be sent together with `from`. Required unless `leave_ids` is sent. */
		to?: string;
		/** Include leaves that have been deleted */
		include_deleted: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'germanContractTypes.get': {
		/** list of contract type identifiers. */
		id: string;
	};
	'germanContractTypes.list': {
		/** list of contract type identifiers. */
		ids?: Array<string>;
		/** whether to show archived types or not. */
		archived?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'germanEmployeeData.create': {
		/** Identifier of the employee */
		employee_id: string;
		/** Birth name of the employee, if different from the current surname */
		birth_name?: string;
		/** Country of birth of the employee, as a DATEV nationality key */
		country_of_birth?: string;
		/** Place of birth (city) of the employee */
		place_of_birth?: string;
		/** Expiration date of the employee's work permit */
		work_permit_expiration_date?: string;
		/** Expiration date of the employee's residence permit */
		residency_permit_expiration_date?: string;
		/** Expiration date of the employee's certificate of study */
		certificate_of_study_expiration_date?: string;
		/** Company number of the employee's health insurance company */
		health_insurer_company_number?: string;
		/** Health insurance contribution class. 0: No contribution (private health insurance or voluntary health insurance as self-payer), 1: General contribution, 3: Reduced contribution, 4: Contribution to agricultural health insurance, 5: Employer's contribution to agricultural health insurance, 6:… */
		contribution_class_health_insurance?: number;
		/** Unemployment insurance contribution class. 0: No contribution, 1: Full contribution, 2: Half contribution */
		contribution_class_unemployment_insurance?: number;
		/** Pension insurance contribution class. 0: No contribution, 1: Full contribution, 3: Half contribution, 5: Flat-rate contribution for marginal employees */
		contribution_class_pension_insurance?: number;
		/** Long-term (nursing) insurance contribution class. 0: No contribution, 1: Full contribution, 2: Half contribution */
		contribution_class_nursing_insurance?: number;
		/** Whether the employee pays an additional contribution to the nursing insurance institution */
		additional_contribution_to_nursing_insurance?: boolean;
		/** Tax class of the employee */
		tax_class?: number;
		/** Requested annual tax allowance */
		requested_annual_allowance?: number;
		/** Factor used for the factor method (Faktorverfahren) in German income tax */
		factor?: number;
		/** Annual tax allowance */
		annual_tax_allowance?: number;
		/** Monthly tax allowance */
		monthly_tax_allowance?: number;
		/** Child tax allowance */
		child_tax_allowance?: number;
		/** Denomination of the employee. ev: Protestant Church Tax, rk: Roman Catholic Church Tax, ak: Old Catholic Church Tax, fa: Free Religious Community Alzey, fb: Free Religious State Community Baden, fg: Free Religious State Community Palatinate, fm: Free Religious Community Mainz, fr: French… */
		denomination?: string;
		/** Denomination of the employee's spouse. ev: Protestant Church Tax, rk: Roman Catholic Church Tax, ak: Old Catholic Church Tax, fa: Free Religious Community Alzey, fb: Free Religious State Community Baden, fg: Free Religious State Community Palatinate, fm: Free Religious Community Mainz, fr:… */
		spouses_denomination?: string;
		/** Personnel leasing status of the employee. 0: such as client data, 1: no, 2: yes */
		personnel_leasing?: number;
		/** Highest level of professional training of the employee. 0: No specification, 1: Without vocational qualification, 2: Completion of recognized vocational training, 3: Master craftsman/technician or equivalent technical school degree, 4: Bachelor, 5: Diploma/Magister/Master/State examination, 6:… */
		highest_level_of_professional_training?: number;
		/** Highest level of education of the employee. 0: No specification, 1: Without school qualification, 2: Secondary school diploma, 3: Intermediate school diploma or equivalent, 4: High school diploma/vocational diploma, 9: Qualification unknown */
		highest_level_of_education?: number;
	};
	'germanEmployeeData.get': {
		/** Filter by identifiers of the German employee data records */
		id: string;
	};
	'germanEmployeeData.list': {
		/** Filter by identifiers of the German employee data records */
		ids?: Array<string>;
		/** Filter by employee identifiers */
		employee_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'germanEmployeeData.update': {
		/** Identifier of the German employee data record */
		id: string;
		/** Birth name of the employee, if different from the current surname */
		birth_name?: string;
		/** Country of birth of the employee, as a DATEV nationality key */
		country_of_birth?: string;
		/** Place of birth (city) of the employee */
		place_of_birth?: string;
		/** Expiration date of the employee's work permit */
		work_permit_expiration_date?: string;
		/** Expiration date of the employee's residence permit */
		residency_permit_expiration_date?: string;
		/** Expiration date of the employee's certificate of study */
		certificate_of_study_expiration_date?: string;
		/** Company number of the employee's health insurance company */
		health_insurer_company_number?: string;
		/** Health insurance contribution class. 0: No contribution (private health insurance or voluntary health insurance as self-payer), 1: General contribution, 3: Reduced contribution, 4: Contribution to agricultural health insurance, 5: Employer's contribution to agricultural health insurance, 6:… */
		contribution_class_health_insurance?: number;
		/** Unemployment insurance contribution class. 0: No contribution, 1: Full contribution, 2: Half contribution */
		contribution_class_unemployment_insurance?: number;
		/** Pension insurance contribution class. 0: No contribution, 1: Full contribution, 3: Half contribution, 5: Flat-rate contribution for marginal employees */
		contribution_class_pension_insurance?: number;
		/** Long-term (nursing) insurance contribution class. 0: No contribution, 1: Full contribution, 2: Half contribution */
		contribution_class_nursing_insurance?: number;
		/** Whether the employee pays an additional contribution to the nursing insurance institution */
		additional_contribution_to_nursing_insurance?: boolean;
		/** Tax class of the employee */
		tax_class?: number;
		/** Requested annual tax allowance */
		requested_annual_allowance?: number;
		/** Factor used for the factor method (Faktorverfahren) in German income tax */
		factor?: number;
		/** Annual tax allowance */
		annual_tax_allowance?: number;
		/** Monthly tax allowance */
		monthly_tax_allowance?: number;
		/** Child tax allowance */
		child_tax_allowance?: number;
		/** Denomination of the employee. ev: Protestant Church Tax, rk: Roman Catholic Church Tax, ak: Old Catholic Church Tax, fa: Free Religious Community Alzey, fb: Free Religious State Community Baden, fg: Free Religious State Community Palatinate, fm: Free Religious Community Mainz, fr: French… */
		denomination?: string;
		/** Denomination of the employee's spouse. ev: Protestant Church Tax, rk: Roman Catholic Church Tax, ak: Old Catholic Church Tax, fa: Free Religious Community Alzey, fb: Free Religious State Community Baden, fg: Free Religious State Community Palatinate, fm: Free Religious Community Mainz, fr:… */
		spouses_denomination?: string;
		/** Personnel leasing status of the employee. 0: such as client data, 1: no, 2: yes */
		personnel_leasing?: number;
		/** Highest level of professional training of the employee. 0: No specification, 1: Without vocational qualification, 2: Completion of recognized vocational training, 3: Master craftsman/technician or equivalent technical school degree, 4: Bachelor, 5: Diploma/Magister/Master/State examination, 6:… */
		highest_level_of_professional_training?: number;
		/** Highest level of education of the employee. 0: No specification, 1: Without school qualification, 2: Secondary school diploma, 3: Intermediate school diploma or equivalent, 4: High school diploma/vocational diploma, 9: Qualification unknown */
		highest_level_of_education?: number;
	};
	'groups.archive': {
		/** identifier of the group. */
		id: string;
	};
	'groups.create': {
		/** title of the group. */
		title: string;
		/** description of the group. */
		description: string;
		/** Identifier of the company, this value can be retrieved from core/me endpoint */
		company_id: string;
	};
	'groups.delete': {
		/** identifier of the group. */
		id: string;
	};
	'groups.get': {
		/** identifier of the group. */
		id: string;
	};
	'groups.list': {
		/** identifier of the group. */
		ids?: Array<string>;
		/** search term to filter groups by title or description. */
		search?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'groups.update': {
		/** Identifier of the group. */
		id: string;
		/** title of the group. */
		title?: string;
		/** description of the group. */
		description?: string;
	};
	'hiringStages.get': {
		/** Identifiers of the hiring stages */
		id: string;
	};
	'hiringStages.list': {
		/** Identifiers of the hiring stages */
		ids?: Array<string>;
		/** Identifier of the application phase that belongs to a hiring stage */
		ats_application_phase_id?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'identifiers.create': {
		/** identifier of the employee */
		employee_id: string;
		/** social security number of the employee */
		social_security_number?: string;
		/** tax id of the employee */
		tax_id?: string;
		/** country code of the employee pt | it | de */
		country: 'pt' | 'de' | 'it';
	};
	'identifiers.delete': {
		/** payroll employee identifier */
		id: string;
	};
	'identifiers.get': {
		id: string;
	};
	'identifiers.list': {
		ids?: Array<string>;
		/** filters by employee identifiers */
		employees_ids?: Array<string>;
		legal_entities_ids?: Array<string>;
		/** filters by country code pt | it | de */
		country: 'pt' | 'de' | 'it';
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'identifiers.update': {
		/** payroll employee identifier */
		id: string;
		/** social security number of the employee */
		social_security_number?: string;
		/** tax id of the employee */
		tax_id?: string;
		/** country code of the employee pt | it | de */
		country: 'pt' | 'de' | 'it';
	};
	'imputableProjects.get': {
		/** Retrieve only the imputable projects that match the ids provided in the request. */
		id: string;
	};
	'imputableProjects.list': {
		/** Retrieve only the imputable projects that match the ids provided in the request. */
		ids?: Array<string>;
		/** Retrieve only the imputable projects that match the name or code passed in the request. */
		name_or_code?: string;
		/** If true, retrieve only active imputable projects. */
		only_active?: boolean;
		/** If true, retrieve only imputable projects that have at least one assigned project worker. */
		assigned?: boolean;
		/** Retrieve only the imputable projects in which the employees passed in the request are project workers. */
		employee_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'incidences.get': {
		/** A list of incidence identifiers. */
		id: string;
	};
	'incidences.list': {
		/** A list of incidence identifiers. */
		ids?: Array<string>;
		/** A list of legal entities identifiers. */
		legal_entities_ids?: Array<string>;
		/** A list of statuses. */
		status?: Array<string>;
		/** Get the incidence (aka employee update) that start safter this date (included). */
		starts_on?: string;
		/** Get the incidence (aka employee update) that ends before this date (included). */
		ends_on?: string;
		/** A list of types. It can be any of the following address, bank, cost_center, contract, gender, health_insurance, hiring, id, irpf, legal_entity, manual_incidence, name, nationality, parental, permits_and_certificates, phone_number, sick, tax_id, taxes_and_deductions, termination, work_activity,… */
		type?: Array<string>;
		/** Field to sort by. It can be any of the following employee_first_name, employee_last_name, type, legal_entity_name, effective_date, status, created_at. */
		sort_by?: string;
		/** Sort direction. It can be 'asc' or 'desc'. */
		direction?: string;
		/** Filter the result by the name of the employee. */
		search?: string;
		/** A list of employee identifiers. */
		employee_ids?: Array<string>;
		/** Boolean that filters incidences that does or does not contains messages. */
		contains_message?: boolean;
		/** Filter by message sender. */
		message_from?: string;
		/** A list of custom leave names. */
		custom_leave_name?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'incidences.update': {
		/** incidence (aka employee update) identifier to update. */
		id: string;
		/** status of the incidence (aka employee update). It can be any of 'in-preparation', 'to-do', 'doing', 'done', 'discarded' */
		status?: string;
		/** Boolean that indicates is the incidence (aka employee update) has message */
		has_message?: boolean;
		message_from?: string;
		/** Date in which the incidence (aka employee update) was read */
		read_at?: string;
		/** Boolean that indicate if the incidence is read */
		mark_as_read?: boolean;
	};
	'installationSettings.list': {
		/** Identifier of the company */
		company_id: string;
		/** UUID of the integration */
		integration_uuid: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'installations.create': {
		/** Identifier of the company */
		company_id: string;
		/** UUID of the integration */
		integration_uuid: string;
	};
	'itAssetModels.create': {
		/** Deprecated: legacy IT-only type. Possible values are 'laptop', 'desktop', 'tablet', 'phone', 'screen', 'mouse', 'keyboard', 'headset', 'other'. Prefer `asset_category_id`, which covers the full catalog (IT and beyond). Ignored when `asset_category_id` is also given. */
		type_name?: string;
		/** ID of the asset subtype from the `it_management.asset_category` catalog (e.g. the id of 'vehicles.car'). Takes precedence over `type_name` when both are given. */
		asset_category_id?: string;
		/** Brand of the IT asset model */
		brand: string;
		/** Name/model of the IT asset model */
		name: string;
		/** Company identifier */
		company_id?: string;
	};
	'itAssetModels.get': {
		/** IT Asset Model identifiers to retrieve */
		id: string;
	};
	'itAssetModels.list': {
		/** IT Asset Model identifiers to retrieve */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'itAssetModels.update': {
		/** IT Asset Model identifier */
		id: string;
		/** Deprecated: legacy IT-only type. Possible values are 'laptop', 'desktop', 'tablet', 'phone', 'screen', 'mouse', 'keyboard', 'headset', 'other'. Prefer `asset_category_id`, which covers the full catalog (IT and beyond). Ignored when `asset_category_id` is also given. */
		type_name?: string;
		/** ID of the asset subtype from the `it_management.asset_category` catalog (e.g. the id of 'vehicles.car'). Takes precedence over `type_name` when both are given. */
		asset_category_id?: string;
		/** Brand of the IT asset model */
		brand: string;
		/** Name/model of the IT asset model */
		name: string;
		/** Company identifier */
		company_id?: string;
	};
	'itAssets.create': {
		/** IT Asset Model identifier */
		it_asset_model_id: string;
		/** Serial number of the IT asset */
		serial_number: string;
		/** Owner (employee) identifier */
		owner_id?: string;
		/** Space identifier */
		location_id?: string;
		/** Workplace identifier */
		workplace_id?: string;
		/** Team identifier */
		team_id?: string;
		/** Purchase date of the IT asset (YYYY-MM-DD) */
		purchase_date?: string;
		/** Purchase price in cents */
		purchase_price_cents?: number;
		/** Currency of the purchase price */
		currency?: string;
		/** Warranty end date of the IT asset (YYYY-MM-DD) */
		warranty_end_date?: string;
		/** Label of the IT asset */
		label?: string;
		/** Notes about the IT asset */
		notes?: string;
		/** Company identifier */
		company_id?: string;
	};
	'itAssets.delete': {
		/** IT Asset identifier to delete */
		id: string;
	};
	'itAssets.get': {
		/** IT Asset identifiers to retrieve */
		id: string;
	};
	'itAssets.list': {
		/** IT Asset identifiers to retrieve */
		ids?: Array<string>;
		/** Serial numbers of IT assets to retrieve */
		serial_numbers?: Array<string>;
		/** Type names of IT assets to filter */
		type_names?: Array<string>;
		/** Asset category IDs to filter assets by group */
		asset_category_ids?: Array<string>;
		/** Owner (employee) identifiers to filter assets */
		owner_ids?: Array<string>;
		/** Location identifiers to filter assets */
		location_ids?: Array<string>;
		/** Workplace identifiers to filter assets */
		workplace_ids?: Array<string>;
		/** Team identifiers to filter assets */
		team_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'itAssets.update': {
		/** IT Asset identifier */
		id: string;
		/** IT Asset Model identifier (Endpoints related to ItManagement/it_asset_models). */
		it_asset_model_id?: string;
		/** Serial number of the IT asset */
		serial_number?: string;
		/** Status of the IT asset. Possible values: - `assigned`: Asset is assigned to an employee - `in_stock`: Asset is available in inventory - `maintenance`: Asset is under maintenance or repair - `retired`: Asset has been retired or decommissioned Note: Not all status transitions are allowed. For… */
		status?: string;
		/** Owner (employee) identifier */
		owner_id?: string;
		/** Space identifier */
		location_id?: string;
		/** Workplace identifier */
		workplace_id?: string;
		/** Team identifier */
		team_id?: string;
		/** Purchase date of the IT asset (YYYY-MM-DD) */
		purchase_date?: string;
		/** Purchase price in cents */
		purchase_price_cents?: number;
		/** Currency of the purchase price */
		currency?: string;
		/** Warranty end date of the IT asset (YYYY-MM-DD) */
		warranty_end_date?: string;
		/** Label of the IT asset */
		label?: string;
		/** Notes about the IT asset */
		notes?: string;
		/** Company identifier */
		company_id?: string;
	};
	'jobPostings.create': {
		title: string;
		description?: string;
		contract_type?:
			| 'indefinite'
			| 'temporary'
			| 'intern'
			| 'training'
			| 'freelance'
			| 'vendor_contractor'
			| 'volunteer'
			| 'per_hour'
			| 'other'
			| 'alternant'
			| 'interim'
			| 'minijob'
			| 'werkstudent'
			| 'apprenticeship'
			| 'pj'
			| 'clt'
			| 'jovem_aprendiz'
			| 'a_termo_incerto'
			| 'a_termo_certo'
			| 'de_curta_duracao'
			| 'de_muita_curta_duracao'
			| 'promessa_de_trabalho'
			| 'a_tempo_parcial'
			| 'com_pluralidade_de_empregadores'
			| 'teletrabalho'
			| 'pre_reforma'
			| 'recibos_verdes'
			| 'estagio'
			| 'sem_termo'
			| 'apprentissage'
			| 'fixed_discontinued'
			| 'apprendistato';
		category?:
			| 'administration_and_secretariat'
			| 'design_and_architecture'
			| 'education_and_social_policy'
			| 'engineering'
			| 'finance'
			| 'hr'
			| 'it'
			| 'legal'
			| 'management_and_consulting'
			| 'marketing_and_communication'
			| 'nursing_and_therapy'
			| 'physicians'
			| 'public_sector'
			| 'purchasing_materials_administration_and_logistics'
			| 'sales'
			| 'sciences_and_research'
			| 'service_industry_and_manufacturing'
			| 'sports_art_and_creative_jobs'
			| 'other';
		workplace_type?: 'onsite' | 'remote' | 'hybrid';
		status:
			| 'draft'
			| 'published'
			| 'unlisted'
			| 'archived'
			| 'cancelled'
			| 'deleted';
		schedule_type?: 'full_time' | 'part_time';
		team_id?: string;
		location_id?: string;
		salary_format?: 'fixed_amount' | 'range';
		salary_from_amount_in_cents?: number;
		salary_to_amount_in_cents?: number;
		cv_requirement: 'mandatory' | 'optional' | 'do_not_ask';
		cover_letter_requirement: 'mandatory' | 'optional' | 'do_not_ask';
		phone_requirement: 'mandatory' | 'optional' | 'do_not_ask';
		photo_requirement: 'mandatory' | 'optional' | 'do_not_ask';
		personal_url_requirement: 'mandatory' | 'optional' | 'do_not_ask';
		salary_period?: 'annual' | 'monthly' | 'daily';
	};
	'jobPostings.delete': {
		id: string;
	};
	'jobPostings.duplicate': {
		/** The Job ID of the job posting that you want to duplicate. */
		id: string;
	};
	'jobPostings.get': {
		id: string;
	};
	'jobPostings.list': {
		ids?: Array<string>;
		status?:
			| 'draft'
			| 'published'
			| 'unlisted'
			| 'archived'
			| 'cancelled'
			| 'deleted';
		team_id?: string;
		location_id?: string;
		legal_entity_id?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'jobPostings.update': {
		id: string;
		title?: string;
		description?: string;
		contract_type?:
			| 'indefinite'
			| 'temporary'
			| 'intern'
			| 'training'
			| 'freelance'
			| 'vendor_contractor'
			| 'volunteer'
			| 'per_hour'
			| 'other'
			| 'alternant'
			| 'interim'
			| 'minijob'
			| 'werkstudent'
			| 'apprenticeship'
			| 'pj'
			| 'clt'
			| 'jovem_aprendiz'
			| 'a_termo_incerto'
			| 'a_termo_certo'
			| 'de_curta_duracao'
			| 'de_muita_curta_duracao'
			| 'promessa_de_trabalho'
			| 'a_tempo_parcial'
			| 'com_pluralidade_de_empregadores'
			| 'teletrabalho'
			| 'pre_reforma'
			| 'recibos_verdes'
			| 'estagio'
			| 'sem_termo'
			| 'apprentissage'
			| 'fixed_discontinued'
			| 'apprendistato';
		category?:
			| 'administration_and_secretariat'
			| 'design_and_architecture'
			| 'education_and_social_policy'
			| 'engineering'
			| 'finance'
			| 'hr'
			| 'it'
			| 'legal'
			| 'management_and_consulting'
			| 'marketing_and_communication'
			| 'nursing_and_therapy'
			| 'physicians'
			| 'public_sector'
			| 'purchasing_materials_administration_and_logistics'
			| 'sales'
			| 'sciences_and_research'
			| 'service_industry_and_manufacturing'
			| 'sports_art_and_creative_jobs'
			| 'other';
		workplace_type?: 'onsite' | 'remote' | 'hybrid';
		status?:
			| 'draft'
			| 'published'
			| 'unlisted'
			| 'archived'
			| 'cancelled'
			| 'deleted';
		schedule_type?: 'full_time' | 'part_time';
		team_id?: string;
		location_id?: string;
		salary_format?: 'fixed_amount' | 'range';
		salary_from_amount_in_cents?: number;
		salary_to_amount_in_cents?: number;
		cv_requirement?: 'mandatory' | 'optional' | 'do_not_ask';
		cover_letter_requirement?: 'mandatory' | 'optional' | 'do_not_ask';
		phone_requirement?: 'mandatory' | 'optional' | 'do_not_ask';
		photo_requirement?: 'mandatory' | 'optional' | 'do_not_ask';
		personal_url_requirement?: 'mandatory' | 'optional' | 'do_not_ask';
		salary_period?: 'annual' | 'monthly' | 'daily';
	};
	'journalEntries.create': {
		/** External identifier for the journal entry */
		external_id?: string;
		/** The associated Legal Entity ID */
		legal_entity_id: string;
		/** Journal entry type (e.g. bank, invoice, tax) */
		type?:
			| 'bank'
			| 'bill'
			| 'invoice'
			| 'credit_note'
			| 'merged_ledger_account'
			| 'reconciliation'
			| 'tax'
			| 'receipt'
			| 'payroll_result'
			| 'external';
		/** Array of journal lines for this entry, example: [{"account_id": 9876, "debit_amount_cents": 0, "credit_amount_cents": 100, "external_id": "LINE-001"}, {"account_id": 9876, "debit_amount_cents": 100, "credit_amount_cents": 0, "external_id": "LINE-002"}] */
		lines: Array<{
			/** The debit amount in cents */
			debit_amount_cents: number;
			/** The credit amount in cents */
			credit_amount_cents: number;
			/** External identifier for the journal line */
			external_id?: string;
			/** ID of the associated account */
			account_id: string;
		}>;
		/** Date of the associate source */
		reference_date: string;
		/** Description of the journal entry */
		description?: string;
		/** Status of the journal entry (reversed, published, etc.) */
		status?: 'published' | 'reversed';
	};
	'journalEntries.get': {
		/** Filter by JournalEntry IDs */
		id: string;
	};
	'journalEntries.list': {
		/** Filter by JournalEntry IDs */
		ids?: Array<string>;
		/** Filter by Legal Entity IDs */
		legal_entity_ids?: Array<string>;
		/** Filter by Source IDs */
		source_ids?: Array<string>;
		/** Filter by related source type */
		source_type?:
			| 'bank_transaction'
			| 'invoice'
			| 'reconciliation'
			| 'finance_reconciliation'
			| 'account'
			| 'expense'
			| 'payroll_result'
			| 'journal_entry';
		/** Filter by entry type */
		types?: Array<
			| 'bank'
			| 'bill'
			| 'invoice'
			| 'credit_note'
			| 'merged_ledger_account'
			| 'reconciliation'
			| 'tax'
			| 'receipt'
			| 'payroll_result'
			| 'external'
		>;
		/** Filter by Journal Entry Status */
		status?: 'published' | 'reversed';
		/** Start date for filtering journal entries records based on their last update. */
		updated_from?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'journalLines.get': {
		/** Filter by specific JournalLine IDs */
		id: string;
	};
	'journalLines.list': {
		/** Filter by specific JournalLine IDs */
		ids?: Array<string>;
		/** Filter by specific JournalEntry IDs */
		journal_entry_ids?: Array<string>;
		/** Filter by specific Account IDs */
		account_ids?: Array<string>;
		/** Filter by JournalEntry types, accepted values: bank, bill, invoice, credit_note, merged_ledger_account, reconciliation, tax, receipt, payroll_result, external */
		journal_entry_types?: Array<
			| 'bank'
			| 'bill'
			| 'invoice'
			| 'credit_note'
			| 'merged_ledger_account'
			| 'reconciliation'
			| 'tax'
			| 'receipt'
			| 'payroll_result'
			| 'external'
		>;
		/** The reconciliation status of the journal line */
		reconciliation_status?: 'pending' | 'reconciled' | 'snoozed';
		description?: string;
		/** Start date for filtering journal line records based on their last update. */
		updated_from?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'leaveTypes.create': {
		/** Whether the leave type accrues over time */
		accrues: boolean;
		/** Whether approval is required for this leave type */
		approval_required: boolean;
		/** A unique identifier for the leave type */
		identifier: string;
		/** Whether an attachment is required for this leave type */
		attachment?: boolean;
		/** The color associated with this leave type */
		color: string;
		/** The name of the leave type */
		name: string;
		/** Whether the leave type is visible to employees */
		visibility?: boolean;
		/** Whether the leave type is workable (can be worked on during leave) */
		workable: boolean;
		/** Whether the leave type is payable */
		payable?: boolean;
		/** Whether the attachment is mandatory */
		is_attachment_mandatory?: boolean;
		/** Whether half-day units are enabled for this leave type */
		half_days_units_enabled?: boolean;
		/** Maximum days in cents that can be taken */
		max_days_in_cents?: number;
		/** Minimum days in cents that must be taken */
		min_days_in_cents?: number;
		/** Identifier of the company associated with this leave type */
		company_id: string;
		/** Whether the leave type is editable */
		editable?: boolean;
		/** Whether endless leave is allowed */
		allow_endless?: boolean;
		/** Whether the leave type is restricted */
		restricted?: boolean;
		/** Description of the leave type */
		description?: string;
		/** Whether additional details are required for the leave type */
		details_required: boolean;
	};
	'leaveTypes.get': {
		/** Return only the leave types with these ids. */
		id: string;
	};
	'leaveTypes.list': {
		/** Return only the leave types with these ids. */
		ids?: Array<string>;
		/** Return only the leave types of these companies. */
		company_ids?: Array<string>;
		/** Set to true for the leave types currently in use, false for the retired ones. Leave it unset to get both. */
		active?: boolean;
		/** Set to true for the leave types that are paid, false for the unpaid ones. Leave it unset to get both. */
		payable?: boolean;
		/** A unique identifier for the leave type, or an array of identifiers */
		identifier?: FactorialJsonValue;
		/** Return only the leave types the time-off policy in force for this employee grants. It REQUIRES `reference_date`, which says on which date to resolve that policy: without it the read raises. */
		employee_id?: string;
		/** The date on which to resolve the employee's time-off policy. Only meaningful alongside `employee_id`, and mandatory whenever that is given. */
		reference_date?: string;
		/** Identifier of a specific leave type */
		leave_type_id?: string;
		/** Whether the leave type allows for no end date */
		allow_endless?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'leaveTypes.update': {
		/** Identifier of the leave type to update */
		id: string;
		/** Whether the leave type accrues over time */
		accrues?: boolean;
		/** Whether approval is required for this leave type */
		approval_required?: boolean;
		/** A unique identifier for the leave type */
		identifier?: string;
		/** Whether an attachment is required for this leave type */
		attachment?: boolean;
		/** The color associated with this leave type (hex code) */
		color?: string;
		/** The name of the leave type */
		name?: string;
		/** Whether the leave type is visible to employees */
		visibility?: boolean;
		/** Whether the leave type is workable (can be worked on during leave) */
		workable?: boolean;
		/** Whether the leave type is payable */
		payable?: boolean;
		/** Whether the attachment is mandatory or a status description (boolean or string) */
		is_attachment_mandatory?: FactorialJsonValue;
		/** Whether half-day units are enabled for this leave type */
		half_days_units_enabled?: boolean;
		/** Maximum days in cents that can be taken */
		max_days_in_cents?: number;
		/** Minimum days in cents that must be taken */
		min_days_in_cents?: number;
		/** Whether the leave type is active */
		active?: boolean;
		/** Whether endless leave is allowed */
		allow_endless?: boolean;
		/** Whether the leave type is restricted */
		restricted?: boolean;
		/** Description of the leave type */
		description?: string;
		/** Whether additional details are required for the leave type */
		details_required?: boolean;
	};
	'leaves.approve': {
		/** Identifier of the Leave */
		id: string;
	};
	'leaves.approveAll': {
		/** Identifier of the Leave */
		id: string;
	};
	'leaves.bulkDelete': {
		/** Identifiers of the leaves to cancel */
		ids: Array<string>;
	};
	'leaves.create': {
		/** The employee id of the leave */
		employee_id: string;
		/** The leave type id */
		leave_type_id?: string;
		/** The description of the leave */
		description?: string;
		/** The valid start date of the leave following the format YYYY-MM-DD */
		start_on: string;
		/** The valid end date of the leave following the format YYYY-MM-DD */
		finish_on?: string;
		/** If the leave is in: [beggining_of_day, end_of_day] */
		half_day?: string;
		/** The start time of a leave */
		start_time?: string;
		/** The hours amount in cents of a leave */
		hours_amount_in_cents?: number;
		/** The medical leave type */
		medical_leave_type?: number;
		/** The effective on date of a leave following the format YYYY-MM-DD */
		effective_on?: string;
		/** The medical discharge reason of a leave */
		medical_discharge_reason?: string;
		/** The colegiate number of a leave */
		colegiate_number?: number;
		/** If the leave has previous relapse */
		has_previous_relapse?: boolean;
		/** The leave relapse id */
		relapse_leave_id?: string;
		/** The leave relapse on date following the format YYYY-MM-DD */
		relapse_on?: string;
		/** The leave accident on date following the format YYYY-MM-DD */
		accident_on?: string;
		/** The leave paternity birth on date following the format YYYY-MM-DD */
		paternity_birth_on?: string;
	};
	'leaves.delete': {
		id: string;
	};
	'leaves.get': {
		/** Return only the leaves with these ids. */
		id: string;
	};
	'leaves.list': {
		/** Return only the leaves with these ids. */
		ids?: Array<string>;
		/** Return only the leaves of these employees. */
		employee_ids?: Array<string>;
		/** Return only the leaves of these leave types. Despite the singular name it takes a list. */
		leave_type_id?: Array<string>;
		/** Return only the leaves that had already started by this date (start date on or before it). Usable on its own; pair it with `from` for a window. */
		to?: string;
		/** Return only the leaves that had not finished before this date, meaning they end on or after it or have no end date at all. Usable on its own; pair it with `to` for a window. */
		from?: string;
		/** Retrieve only active leaves */
		only_active?: boolean;
		/** Whether to include deleted leaves (not included by default if not specified) */
		include_deleted_leaves: boolean;
		/** Set to true for leaves that were approved, false for leaves that were rejected. Leave it unset for every leave whatever its decision. Combining `approved: true` with `include_pending: true` returns approved and still-pending leaves together. */
		approved?: boolean;
		/** Set to true to include leaves still awaiting a decision. On its own it returns ONLY the pending ones; alongside `approved: true` it returns approved and pending together. */
		include_pending?: boolean;
		/** Retrieve leave types */
		include_leave_type?: boolean;
		/** Retrieve leave duration */
		include_duration?: boolean;
		/** Retrieve the per-day breakdown of the leave's duration (`duration_by_day_attributes`) */
		include_duration_by_day?: boolean;
		/** Set to true for leaves whose leave type counts as worked time, false for those that do not. Leave it unset to get both. */
		type_is_workable?: boolean;
		/** Set to true for leaves whose leave type is paid, false for unpaid ones. Leave it unset to get both. */
		type_is_payable?: boolean;
		/** Caps the per-day duration walk at this date. For endless leaves (`finish_on = nil`) it pins the walk end; for closed leaves whose `finish_on` sits past this date it truncates the walk. Never extends a leave past its real `finish_on`. Must fall inside the read window (from/to or… */
		forced_finish_on?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'leaves.reject': {
		/** Identifier of the Leave */
		id: string;
		/** Reason for rejecting the leave */
		reason?: string;
	};
	'leaves.update': {
		/** The leave id */
		id: string;
		/** The employee id of the leave */
		employee_id?: string;
		/** The leave type id */
		leave_type_id?: string;
		/** The description of the leave */
		description?: string;
		/** The valid start date of the leave following the format YYYY-MM-DD */
		start_on?: string;
		/** The valid end date of the leave following the format YYYY-MM-DD */
		finish_on?: string;
		/** If the leave is in: [beggining_of_day, end_of_day] */
		half_day?: string;
		/** The start time of a leave */
		start_time?: string;
		/** The hours amount in cents of a leave */
		hours_amount_in_cents?: number;
		/** Whether the leave is approved */
		approved?: boolean;
		/** Whether to skip notifications for this update */
		skip_notifications?: boolean;
		/** Whether to skip validations for this update */
		skip_validations?: boolean;
		/** Whether to skip medical leave processing for this update */
		skip_medical_leave?: boolean;
	};
	'ledgerAccountResources.get': {
		/** Search ledger account resources by ID */
		id: string;
	};
	'ledgerAccountResources.list': {
		/** Search ledger account resources by ID */
		ids?: Array<string>;
		/** Filter ledger account resources by resource ID */
		resource_ids?: Array<string>;
		/** Filter ledger account resources by resource type */
		resource_type?:
			| 'bankaccount'
			| 'vendor'
			| 'taxtype'
			| 'payrollconcept'
			| 'customcategory'
			| 'invoice';
		/** Filter ledger account resources by legal entity ID */
		legal_entity_ids?: Array<string>;
		/** Filter ledger account resources by updated at */
		updated_from?: string;
		/** Filter ledger account resources by finance account ID */
		finance_account_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'ledgerAccountResources.upsert': {
		/** Factorial unique identifier. */
		id?: string;
		/** Name of the ledger account resource. */
		name?: string;
		/** Number of the ledger account resource. */
		number?: string;
		/** External identifier. */
		external_id?: string;
		/** Legal entity identifier. */
		legal_entity_id: string;
		/** Finance account identifier. */
		account_id?: string;
		/** Factorial unique identifier of the resource associated to the ledger account resource. */
		resource_id?: string;
		/** Ledger account resource type. */
		resource_type:
			| 'customcategory'
			| 'bankaccount'
			| 'vendor'
			| 'taxtype'
			| 'invoice'
			| 'payrollconcept';
		/** Ledger account balance type. */
		balance_type?: 'credit' | 'debit';
		/** Ledger account operation type. */
		operation_type?: 'purchase' | 'sale';
	};
	'legalEntities.create': {
		/** company identifier */
		company_id: string;
		/** country code of the legal entity */
		country: string;
		/** Legal name of the legal entity */
		legal_name: string;
		/** The currency code in ISO 4217 format */
		currency: string;
		/** Tax identification number */
		tin?: string;
		/** City of the legal entity */
		city?: string;
		/** State of the legal entity */
		state?: string;
		/** Postal code of the legal entity */
		postal_code?: string;
		/** Address line 1 of the legal entity */
		address_line_1?: string;
		/** Address line 2 of the legal entity */
		address_line_2?: string;
	};
	'legalEntities.get': {
		/** Return only the legal entities with these ids. */
		id: string;
	};
	'legalEntities.list': {
		/** Return only the legal entities with these ids. */
		ids?: Array<string>;
		/** identifier of the employees asigned to the legal entity */
		employees_ids?: Array<string>;
		/** identifier of the companies to which the legal entity belongs */
		companies_ids?: Array<string>;
		/** country code of the legal entity */
		country_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'legalEntityChanges.create': {
		/** The legal entity the employee is moving to. A new contract and contract version are created under this legal entity. */
		target_legal_entity_id: string;
		/** The terms of the contract version that opens the new contract. Same fields as the contract version create endpoint. */
		contract_details: {
			/** the day the new contract version takes effect. The employee moves to the target legal entity on this date. */
			effective_on: string;
			/** employee identifier, refers to /employees/employees endpoint. */
			employee_id: string;
			/** the day the employee is terminated. */
			ends_on?: string;
			/** a flag that indicates if the employee has a trial period. */
			has_trial_period?: boolean;
			/** the uuid node in the job catalog tree. For now it only supports level nodes. Refer to job_catalog/tree_nodes endpoint. */
			job_catalog_tree_node_uuid?: string;
			/** job title of the employee. */
			job_title?: string;
			/** the amount of money the employee earns in cents. When adding a salary to a contract that previously had none, both salary_amount and salary_frequency must be provided together. */
			salary_amount?: number;
			/** the frequency of the salary payment. When adding a salary to a contract that previously had none, both salary_amount and salary_frequency must be provided together. */
			salary_frequency?: string;
			/** when the trial period ends. */
			trial_period_ends_on?: string;
			/** the amount of hours the employee works. */
			working_hours?: number;
			/** the frequency of the working hours. */
			working_hours_frequency?: string;
			/** the days of the week the employee works. */
			working_week_days?: string;
			/** the maximum amount of hours the employee can work in a year. */
			max_legal_yearly_hours?: number;
			/** the maximum amount of hours the employee can work in a week. */
			maximum_weekly_hours?: number;
			/** Defines whether a bank holiday should be considered as a workable or non-workable day. */
			bank_holiday_treatment?: 'workable' | 'non_workable';
			/** Working time percentage in cents (e.g., when an employee is working part-time, the percentage of full-time hours they are working). */
			working_time_percentage_in_cents?: number;
			/** Allows companies to define how annual working hours are spread across the year to ensure compliance with legal limits. */
			annual_working_time_distribution?: 'limit_workdays' | 'limit_daily_hours';
			/** Identifier for the German base salary type. References a payroll concept available via the /payroll/concepts endpoint. */
			de_base_salary_type_id?: string;
			/** List of country-specific field inputs (e.g. contract_type) for the new version. They are validated against the TARGET legal entity's template: discover valid field_name/value_id combinations via GET /resources/contracts/materialized_templates. */
			country_data_inputs?: Array<{
				/** The templated field to set (e.g. contract_type). */
				field_name: string;
				/** The id of the option to assign to the field. */
				value_id: string;
				/** Only used when the option was sourced from an installed payroll integration (e.g. A3innuva). Leave unset for regular field inputs. */
				integration_source?: string;
				/** Only used together with integration_source, to label an option that does not yet exist locally. Leave unset for regular field inputs. */
				label?: string;
			}>;
		};
	};
	'levels.get': {
		/** filter by level ids. */
		id: string;
	};
	'levels.list': {
		/** filter by level ids. */
		ids?: Array<string>;
		/** filter by role ids. */
		role_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'locations.create': {
		/** name of the location */
		name: string;
		/** country code of the location */
		country: string;
		/** whether the location is the main one */
		main?: boolean;
		/** City of the location */
		city?: string;
		/** State of the location */
		state?: string;
		/** phone number of the location */
		phone_number?: string;
		/** Postal code of the location */
		postal_code?: string;
		/** Address line 1 of the location */
		address_line_one?: string;
		/** Address line 2 of the location */
		address_line_two?: string;
		/** latitude of the location */
		latitude?: number;
		/** longitude of the location */
		longitude?: number;
		/** timezone of the location */
		timezone: string;
		/** radius of the location */
		radius?: number;
		/** company identifier */
		company_id: string;
		/** siret of the location (only for France) */
		siret?: string;
	};
	'locations.delete': {
		id: string;
	};
	'locations.get': {
		/** The location IDs to filter the results. */
		id: string;
	};
	'locations.list': {
		/** The location IDs to filter the results. */
		ids?: Array<string>;
		/** Return only the locations assigned to these employees. */
		employee_ids?: Array<string>;
		/** Set to true to return only the company's main location. Passing false has no effect. */
		main?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'locations.update': {
		/** identifier of the location */
		id: string;
		/** name of the location */
		name?: string;
		/** country code of the location */
		country?: string;
		/** whether the location is the main one */
		main?: boolean;
		/** City of the location */
		city?: string;
		/** State of the location */
		state?: string;
		/** phone number of the location */
		phone_number?: string;
		/** Postal code of the location */
		postal_code?: string;
		/** Address line 1 of the location */
		address_line_one?: string;
		/** Address line 2 of the location */
		address_line_two?: string;
		/** timezone of the location */
		timezone?: string;
		/** latitude of the location */
		latitude?: number;
		/** longitude of the location */
		longitude?: number;
		/** radius of the location */
		radius?: number;
		/** siret of the location (only for France) */
		siret?: string;
	};
	'materializedApprovalsFlows.approveResource': {
		/** Id of the resource to approve. */
		resource_id: string;
		/** Type of the resource to approve (e.g. Timeoff::Leave). */
		resource_type: string;
	};
	'materializedApprovalsFlows.rejectResource': {
		/** Id of the resource to reject. */
		resource_id: string;
		/** Type of the resource to reject (e.g. Timeoff::Leave). */
		resource_type: string;
		/** Optional reason for the rejection. */
		reason?: string;
	};
	'materializedProcesses.create': {
		/** identifier of the company the workflow belongs to. */
		company_id: string;
		/** identifier of the workflow to assign. Read /processes/processes to find it. */
		process_id: string;
		/** identifier of the employee to assign, refers to the /employees/employees endpoint. The employee needs whatever the workflow's steps read about them — typically manager, team and contract — before being assigned; a step that cannot resolve them blocks until an admin unblocks it. */
		employee_id?: string;
	};
	'materializedTemplates.list': {
		/** The identifier of the company whose templates you want to retrieve. All results are scoped to this company. */
		company_id: string;
		/** Optional list of legal entity identifiers to filter results. When provided alongside template_type: legal_entity, returns only the materialized templates for those legal entities. Ignored for company and country template types. */
		legal_entity_ids?: Array<string>;
		/** Optional list of ISO 3166-1 alpha-2 country codes to filter results. When provided alongside template_type: country, returns only templates for those countries. When used with template_type: legal_entity, narrows results to legal entities operating in those countries. */
		countries?: Array<string>;
		/** The template level to retrieve. Use company to get the organization-wide base field definitions. Use country to get country-specific overrides merged with company defaults. Use legal_entity to get the final effective template for a specific legal entity, which is the most common use case when… */
		template_type: 'company' | 'country' | 'legal_entity' | 'contract_type';
		/** Optional list of field identifiers to filter the template fields returned. When provided, each materialized template will only include fields whose field_id matches one of the values in this list. Use this to retrieve a specific subset of fields (e.g. ["contract_type"]) without fetching the full… */
		field_ids?: Array<string>;
		/** When true, archived options are included in the response alongside active ones. Defaults to false, which returns only active options. Set to true when you need to display contracts that reference options that have since been archived. */
		include_archived: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'memberships.create': {
		/** Team id. */
		team_id: string;
		/** Employee id. */
		employee_id: string;
		/** Makes the employee a lead of the team. Omit it to leave an existing row's flag untouched; a new row is created without leadership. */
		lead?: boolean;
	};
	'memberships.delete': {
		/** Membership id. */
		id: string;
	};
	'memberships.get': {
		/** Return only the memberships with these ids. */
		id: string;
	};
	'memberships.list': {
		/** Return only the memberships with these ids. */
		ids?: Array<string>;
		/** Whether the employee is a lead of the team or not */
		lead?: boolean;
		/** Return only the memberships of these teams. */
		team_ids?: Array<string>;
		/** Return only the memberships of these employees. */
		employee_ids?: Array<string>;
		/** Populate `direct`, `source_team_ids` and `parent_team_ids` on each returned membership (nested teams). Only honoured when filtering by a single `employee_ids` value without `team_ids` — the read that attributes one employee's own memberships. Reads filtered by a single team already return all… */
		with_source_attribution?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'memberships.move': {
		/** ID of the membership to move (must be a direct membership) */
		id: string;
		/** ID of the destination team */
		destination_team_id: string;
		/** Whether the employee should be a lead in the destination team. Omit it to keep the membership's current lead flag; pass false to move the employee and drop their leadership. Worth being explicit when restructuring: omitting it carries leadership across, so a lead of a small team who lands in a… */
		lead?: boolean;
	};
	'memberships.update': {
		/** Membership id. */
		id: string;
		/** Assign an employee as a lead for their respective team. */
		lead?: boolean;
	};
	'messages.get': {
		id: string;
	};
	'messages.list': {
		id?: string;
		ids?: Array<string>;
		ats_conversation_id?: string;
		ats_conversation_ids?: Array<string>;
		last_per_conversation: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'mileages.get': {
		/** Return only the mileage records with these ids. */
		id: string;
	};
	'mileages.list': {
		/** Return only the mileage records with these ids. */
		ids?: Array<string>;
		/** Return only the mileage records attached to these expensables. A mileage record is the detail record of an expensable, so this is the usual way to reach it from the header. */
		expenses_expensable_ids?: Array<string>;
		include_manual_drafts: boolean;
		/** Return only the mileage records of these employees. */
		employee_ids?: Array<string>;
		external_authorization_ids?: Array<string>;
		/** Return only the mileage records paid with these cards. */
		card_ids?: Array<string>;
		/** Return only the mileage records raised from these card payments. */
		card_payment_ids?: Array<string>;
		include_attachments: boolean;
		/** Start of the window of travel dates (`effective_on`) to return, inclusive. It only takes effect together with `to`: given on its own it is ignored. */
		from?: string;
		/** End of the window of travel dates (`effective_on`) to return, exclusive. It only takes effect together with `from`. */
		to?: string;
		/** Return only the mileage records under these payment disputes. */
		dispute_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'newHires.get': {
		/** filter by new hire incidence ids. */
		id: string;
	};
	'newHires.list': {
		/** filter by new hire incidence ids. */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'nodeAttributes.list': {
		/** Preferred identifier of the node to fetch attributes for. Required unless `node_id` + `node_type` are provided. */
		node_uuid: string;
		/** Restrict the response to attributes of these classes (e.g., competency, salary_range). */
		attribute_types: Array<
			'working_conditions' | 'competency' | 'salary_range' | 'it_management'
		>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'openShifts.list': {
		/** Optional. Employee ids to filter the open shifts by. When omitted, callers holding the SeeAttendancePeriods permission receive all open shifts in the company; other callers receive only their own open shift. */
		employee_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'options.create': {
		/** Title for option */
		label: string;
		/** Flag to make the option available */
		is_active?: boolean;
		/** Custom Fields identifier */
		field_id: string;
	};
	'options.get': {
		/** Options identifiers */
		id: string;
	};
	'options.list': {
		/** Options identifiers */
		ids?: Array<string>;
		/** Identifiers for the fields where the options belong to */
		field_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'overlapPeriods.create': {
		/** Identifier of the schedule this overlap period belongs to */
		schedule_id: string;
		/** Attributes for the new overlap period (default flag, start/end day and month, and schedule type) */
		create_params?: {
			default: boolean;
			start_day: number;
			start_month: number;
			end_day: number;
			end_month: number;
			schedule_type: string;
		};
	};
	'overlapPeriods.delete': {
		id: string;
	};
	'overlapPeriods.get': {
		/** List of overlap period identifiers to retrieve. If provided, returns only overlap periods matching these IDs */
		id: string;
	};
	'overlapPeriods.list': {
		/** List of overlap period identifiers to retrieve. If provided, returns only overlap periods matching these IDs */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'overlapPeriods.update': {
		/** Identifier of the overlap period to update */
		id: string;
		/** Attributes to update on the overlap period (start/end day and month) */
		update_params?: {
			start_day?: number;
			start_month?: number;
			end_day?: number;
			end_month?: number;
		};
	};
	'overtimeRequests.approve': {
		id: string;
		reason?: string;
		approver_id?: string;
	};
	'overtimeRequests.create': {
		date: string;
		description?: string;
		hours_amount?: number;
		employee_id: string;
		author_id: string;
	};
	'overtimeRequests.delete': {
		id: string;
	};
	'overtimeRequests.get': {
		/** Return only the overtime requests with these ids. */
		id: string;
	};
	'overtimeRequests.list': {
		/** Return only the overtime requests with these ids. */
		ids?: Array<string>;
		/** Return only the overtime requests of these employees. */
		employee_ids?: Array<string>;
		/** Return only the requests for an overtime day on or after this date. Given without `end_on` it matches that single day. */
		start_on?: string;
		/** Return only the requests for an overtime day on or before this date. Given without `start_on` it matches every request up to that day. */
		end_on?: string;
		/** Return only the requests in this state: `pending` (the state of a newly created request), `approved`, `rejected` or `none`. */
		status?: 'pending' | 'approved' | 'rejected' | 'none';
		include_approval_flow: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'overtimeRequests.reject': {
		id: string;
		reason: string;
		approver_id?: string;
	};
	'overtimeRequests.update': {
		id: string;
		date?: string;
		description?: string;
		hours_amount?: number;
		reason?: string;
	};
	'payrollResults.bulkCreate': {
		/** Parent payroll run id, refers to compensations/payroll_runs endpoint. The run must already exist; find it through compensations/cycles and compensations/payroll_runs. */
		payroll_run_id: string;
		/** One entry per employee (maximum 1000 amounts in total per request) */
		results: Array<{
			/** Employee id, refers to employees/employees endpoint. Must be part of the payroll run. */
			employee_id: string;
			/** One entry per payroll concept */
			items: Array<{
				/** Payroll concept id, refers to compensations/concepts endpoint. */
				payroll_concept_id: string;
				/** Signed amount in the concept's minor unit (cents for money concepts), between -2147483648 and 2147483647 */
				amount: number;
			}>;
		}>;
	};
	'payrollResults.get': {
		/** Payroll result ids */
		id: string;
	};
	'payrollResults.list': {
		/** Payroll result ids */
		ids?: Array<string>;
		/** Filter by payroll run ids, refers to compensations/payroll_runs endpoint. */
		payroll_run_ids?: Array<string>;
		/** Filter by parent cycle ids, refers to compensations/cycles endpoint. */
		cycle_ids?: Array<string>;
		/** Filter by employee ids (participants of the payroll run) */
		payroll_run_employee_ids?: Array<string>;
		/** Filter by payroll concept ids, refers to compensations/concepts endpoint. */
		payroll_concept_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'payrollRunEmployeesCompensations.get': {
		/** Payroll run employee compensation ids */
		id: string;
	};
	'payrollRunEmployeesCompensations.list': {
		/** Payroll run employee compensation ids */
		ids?: Array<string>;
		/** Filter by payroll run ids, refers to compensations/payroll_runs endpoint. */
		payroll_run_ids?: Array<string>;
		/** Filter by employee ids (participants of the payroll run) */
		payroll_run_employee_ids?: Array<string>;
		/** Filter by payroll concept ids, refers to compensations/concepts endpoint. */
		payroll_concept_ids?: Array<string>;
		/** Filter by record projection type — `compensation` (input) or `payroll_result` (computed) */
		result_type?: 'compensation' | 'payroll_result';
		/** Filter by legal entity ids, refers to companies/legal_entities endpoint. */
		legal_entity_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'payrollRuns.get': {
		/** Filter by payroll run ids */
		id: string;
	};
	'payrollRuns.list': {
		/** Filter by payroll run ids */
		ids?: Array<string>;
		/** Lower bound for the run end date (ends_on >= from) */
		from?: string;
		/** Upper bound for the run start date (starts_on <= to) */
		to?: string;
		/** Filter by company id (single) */
		company_id?: string;
		/** Filter by parent cycle ids */
		cycle_ids?: Array<string>;
		/** Filter by run statuses */
		statuses?: Array<string>;
		/** Filter by payment types (regular, extra_pay) */
		payment_types?: Array<
			| 'regular'
			| 'severance'
			| 'extra_pay'
			| 'delayed_payment'
			| 'bonus_benefit'
			| 'salary_advance'
			| 'rate_difference'
		>;
		/** Include hidden cycles' runs in the response */
		include_hidden?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'perDiems.get': {
		/** The IDs of the per diem to read. */
		id: string;
	};
	'perDiems.list': {
		/** The IDs of the per diem to read. */
		ids?: Array<string>;
		/** The IDs of the expensables to read per diems for. */
		expenses_expensable_ids?: Array<string>;
		/** Whether to exclude drafts from the results. */
		exclude_drafts?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'personalChanges.get': {
		/** filter by personal change incidence ids. */
		id: string;
	};
	'personalChanges.list': {
		/** filter by personal change incidence ids. */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'plannedBreaks.bulkCreate': {
		/** List of planned breaks to create */
		planned_breaks: Array<{
			/** Planned break identifier */
			id?: string;
			/** Break start time */
			start_at?: string;
			/** Break end time */
			end_at?: string;
			duration?: number;
			/** Type of the break */
			break_type?: string;
			/** Break configuration identifier */
			break_configuration_id: string;
			/** Default shift identifier */
			default_shift_id?: string;
			/** Shift identifier */
			shift_id?: string;
			/** Day configuration identifier */
			day_configuration_id?: string;
			/** Shift configuration identifier */
			shift_configuration_id?: string;
		}>;
	};
	'plannedBreaks.get': {
		/** List of planned break identifiers */
		id: string;
	};
	'plannedBreaks.list': {
		/** List of planned break identifiers */
		ids: Array<string>;
		/** Filter by paid or unpaid breaks */
		paid: boolean;
		/** List of default shift identifiers */
		default_shift_ids: Array<string>;
		/** List of shift identifiers */
		shift_ids: Array<string>;
		/** List of day configuration identifiers */
		day_configuration_ids: Array<string>;
		/** List of shift configuration identifiers */
		shift_configuration_ids: Array<string>;
		/** Filter by active break configurations only */
		active_break_configuration: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'plannedRecords.bulkCreate': {
		/** The project worker ids to create the planned records for */
		project_worker_ids: Array<string>;
		/** The start date to create the planned records for */
		start_date: string;
		/** The end date to create the planned records for */
		end_date: string;
		/** The daily minutes to create the planned records for */
		daily_minutes: number;
		/** The subproject id to create the planned records for */
		subproject_id?: string;
		/** The week days to create the planned records for, start in Sunday 0 and end in Saturday 6 */
		week_days?: Array<number>;
	};
	'plannedRecords.delete': {
		/** The id of the planned record to delete */
		id: string;
	};
	'plannedRecords.get': {
		/** Retrieve only the planned records that matches the ids provided in the request. */
		id: string;
	};
	'plannedRecords.list': {
		/** Retrieve only the planned records that matches the ids provided in the request. */
		ids?: Array<string>;
		/** Retrieve only the planned records that matches the project worker ids provided in the request. */
		project_worker_ids?: Array<string>;
		/** Retrieve only the planned records that matches the start date provided in the request. */
		start_date?: string;
		/** Retrieve only the planned records that matches the end date provided in the request. */
		end_date?: string;
		/** Retrieve only the planned records that matches the subproject ids provided in the request. */
		subproject_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'plannedRecords.update': {
		/** The id of the planned record to update */
		id: string;
		/** The start date to update the planned record for */
		start_date: string;
		/** The end date to update the planned record for */
		end_date: string;
		/** The daily minutes to update the planned record for */
		daily_minutes: number;
		/** The project worker id to update the planned record for */
		project_worker_id?: string;
		/** The week days to update the planned record for, start in Sunday 0 and end in Saturday 6 */
		week_days?: Array<number>;
	};
	'planningVersions.bulkCreate': {
		/** Start date of the planning version */
		effective_at: string;
		/** Type of planning tool (shift_management, work_schedule, contract_hours) */
		planning_tool: string;
		/** Amount of rest days per week if applicable (in cents) */
		number_of_rest_days_in_cents?: number;
		/** List of employee identifiers */
		employee_ids: Array<string>;
		/** Work schedule identifier to include if applicable */
		schedule_id?: string;
	};
	'planningVersions.create': {
		/** Planning version start date */
		effective_at: string;
		/** Type of planning tool (shift_management, work_schedule, contract_hours) */
		planning_tool: string;
		/** Amount of rest days per week if applicable (in cents) */
		number_of_rest_days_in_cents?: number;
		/** Employee identifier */
		employee_id: string;
		/** Work schedule identifier to include if applicable */
		schedule_id?: string;
	};
	'planningVersions.delete': {
		id: string;
	};
	'planningVersions.list': {
		/** List of employee identifiers */
		employee_ids?: Array<string>;
		/** Filter by shift management planning tool */
		for_shifts?: boolean;
		/** Filter by active planning versions only */
		only_active: boolean;
		/** Type of planning tool (shift_management, work_schedule, contract_hours) */
		planning_tool?: 'shift_management' | 'work_schedule' | 'contract_hours';
		/** List of work schedule identifiers to include */
		schedule_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'planningVersions.update': {
		/** Planning version identifier */
		id: string;
		/** Planning version start date */
		effective_at: string;
		/** Amount of rest days per week if applicable (in cents) */
		number_of_rest_days_in_cents?: number;
		/** Type of planning tool (shift_management, work_schedule, contract_hours) */
		planning_tool: string;
		/** Work schedule identifier to include if applicable */
		schedule_id?: string;
	};
	'poFieldValues.get': {
		/** An array of field value IDs to filter by. */
		id: string;
	};
	'poFieldValues.list': {
		/** An array of field value IDs to filter by. */
		ids?: Array<string>;
		/** An array of purchase order IDs to filter values for. */
		purchase_order_ids?: Array<string>;
		/** Restrict results to values belonging to these line items. Header-level values (not associated with any line item) are never returned when this is set. Mutually exclusive with `exclude_line_items=true` — combining both returns no results. */
		line_item_ids?: Array<string>;
		/** When true, excludes per-line values and returns only values not associated with any line item (i.e. header-level). Mutually exclusive with `line_item_ids`. */
		exclude_line_items?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'poLineItems.get': {
		/** An array of line item IDs to filter by. */
		id: string;
	};
	'poLineItems.list': {
		/** An array of line item IDs to filter by. */
		ids?: Array<string>;
		/** An array of purchase order IDs to filter line items for. */
		purchase_order_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'poTemplateFieldDefinitions.get': {
		/** An array of field definition IDs to filter by. */
		id: string;
	};
	'poTemplateFieldDefinitions.list': {
		/** An array of field definition IDs to filter by. */
		ids?: Array<string>;
		/** An array of PO template version IDs to filter fields for. This is the primary way to introspect a version's schema: pass the id of the active version (or a historical one) to obtain all its fields. */
		po_template_version_ids?: Array<string>;
		/** Filter by section type. "general_information", "vendor_contact" and "notes_and_delivery" are header-level (one value per PO); "line_item_columns" describes the per-line-item columns. */
		section_type?: Array<
			| 'general_information'
			| 'vendor_contact'
			| 'notes_and_delivery'
			| 'line_item_columns'
		>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'poTemplateVersions.get': {
		/** An array of PO template version IDs to filter by. Use the po_template_version_id pinned on a purchase order to retrieve the exact (possibly historical, non-active) schema it was created with. */
		id: string;
	};
	'poTemplateVersions.list': {
		/** An array of PO template version IDs to filter by. Use the po_template_version_id pinned on a purchase order to retrieve the exact (possibly historical, non-active) schema it was created with. */
		ids?: Array<string>;
		/** An array of PO template IDs to filter versions for. */
		po_template_ids?: Array<string>;
		/** Filter by version status. Use "active" to retrieve the single currently-active version of each template (the schema new POs are created against). Other values: "draft", "archived". */
		status?: Array<'draft' | 'active' | 'archived'>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'poTemplates.get': {
		/** An array of PO template IDs to filter by. */
		id: string;
	};
	'poTemplates.list': {
		/** An array of PO template IDs to filter by. */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'policies.create': {
		/** The name of the policy. */
		name: string;
		/** If the policy is the main policy. */
		main?: boolean;
		/** Policy description. */
		description?: string;
		/** Company ID. */
		company_id?: string;
		/** ID of an existing policy to copy. When set, the new policy is created with a copy of that policy's allowances and no employees assigned. Omit it to create a policy from scratch. */
		based_on_policy_id?: string;
	};
	'policies.delete': {
		/** Id of the policy to delete. */
		id: string;
	};
	'policies.get': {
		/** The policies ids to retrieve. */
		id: string;
	};
	'policies.list': {
		/** The policies ids to retrieve. */
		ids?: Array<string>;
		/** The company ids to retrieve policies. */
		company_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'policies.update': {
		/** Id of the policy to update. */
		id: string;
		/** The name of the policy. */
		name?: string;
		/** Policy description. */
		description?: string;
		/** If the policy is the main policy. */
		main?: boolean;
	};
	'policyAssignments.create': {
		/** The time off policy id */
		timeoff_policy_id: string;
		/** The employee id */
		employee_id: string;
		/** The effective date of the policy assignment */
		effective_at: string;
	};
	'policyAssignments.delete': {
		/** Unique identifier of the policy assignment */
		id: string;
	};
	'policyAssignments.get': {
		/** An array of time off policy assignment ids */
		id: string;
	};
	'policyAssignments.list': {
		/** An array of time off policy assignment ids */
		ids?: Array<string>;
		/** Filter policy assignments by employee ids */
		employee_ids?: Array<string>;
		/** Filter policy assignments by time off policy ids */
		timeoff_policy_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'policyAssignments.update': {
		/** Unique identifier of the policy assignment */
		id: string;
		/** The time off policy id */
		timeoff_policy_id: string;
		/** The effective date of the policy assignment */
		effective_at: string;
	};
	'policyPeriods.changeStatus': {
		/** Policy period id */
		id: string;
		/** Status of the policy period */
		status:
			| 'preparation'
			| 'supplements_definition'
			| 'under_review'
			| 'payroll_calculation'
			| 'payment_processing'
			| 'paid';
		/** Flag to notify employees */
		notify_employee: boolean;
		/** Ids of the employees */
		employee_ids: Array<string>;
	};
	'policyTimelines.list': {
		employee_id: string;
		reference_date: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'portugueseContractTypes.get': {
		/** list of contract type identifiers. */
		id: string;
	};
	'portugueseContractTypes.list': {
		/** list of contract type identifiers. */
		ids?: Array<string>;
		/** whether to show archived types or not. */
		archived?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'posts.create': {
		/** title of the post */
		title: string;
		/** description of the post */
		description: string;
		/** group identifier of the post, references to posts/groups endpoint */
		post_group_id: string;
		/** date when the post is published. A past or current date publishes the post right away, a future date schedules it, and leaving it empty creates the post as a draft */
		published_at?: string;
		/** allow comments and reactions on the post */
		allow_comments_and_reactions?: boolean;
	};
	'posts.delete': {
		/** identifier of the post */
		id: string;
	};
	'posts.get': {
		/** identifiers of the post */
		id: string;
	};
	'posts.list': {
		/** group identifiers of the posts */
		groups?: Array<string>;
		/** date from which posts will be retrieved */
		from?: string;
		/** date until which the posts will be retrieved */
		until?: string;
		/** identifiers of the post */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'posts.update': {
		/** identifier of the post */
		id: string;
		/** title of the post */
		title?: string;
		/** description of the post */
		description?: string;
		/** group identifier of the post, references to posts/groups endpoint */
		post_group_id?: string;
		/** allow comments and reactions on the post */
		allow_comments_and_reactions?: boolean;
	};
	'processes.get': {
		/** identifiers of the workflows to return. */
		id: string;
	};
	'processes.list': {
		/** identifiers of the workflows to return. */
		ids?: Array<string>;
		/** return only workflows of these categories: `onboarding`, `offboarding`, `training` or `custom`. */
		categories?: Array<'onboarding' | 'offboarding' | 'training' | 'custom'>;
		/** return only workflows whose name contains this text. */
		name?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'projectTasks.bulkDestroy': {
		ids: Array<string>;
	};
	'projectTasks.bulkDuplicate': {
		/** Project id where the tasks will be duplicated */
		project_id?: string;
		/** Subproject id where the tasks will be duplicated */
		subproject_id?: string;
		/** Task ids to be duplicated */
		ids: Array<string>;
		/** Set this to true if you want to exclude assignees from the duplicated tasks */
		exclude_assignees?: boolean;
	};
	'projectTasks.get': {
		/** Retrieve only the projects tasks that matches the ids passed in the request. */
		id: string;
	};
	'projectTasks.list': {
		/** Retrieve only the projects tasks that matches the ids passed in the request. */
		ids: Array<string>;
		/** Retrieve only the projects tasks from the projects that matched the ids passed in the request. */
		project_ids: Array<string>;
		/** Retrieve only the projects tasks from the subprojects that matched the ids passed in the request. */
		subproject_ids: Array<string>;
		task_ids?: Array<string>;
		/** Retrieve only the projects tasks with the status completed. */
		completed: boolean;
		/** Retrieve only the projects tasks that are overdue. */
		overdue: boolean;
		/** Retrieve only the projects tasks that their name match with the content passed as argument. */
		search: string;
		/** Retrieve only the project tasks that their due status match with the content passed as argument. */
		due_status: 'no_due' | 'due_today' | 'over_due' | 'due_in_future';
		/** Retrieve only the projects tasks from the clients that matched the ids passed in the request. */
		client_ids: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'projectWorkers.bulkAssign': {
		/** **DEPRECATED** in favor of `project_ids`. Please use `project_ids` instead */
		project_id?: string;
		/** Set of project_ids to assign to the employees specified in the next param. */
		project_ids?: Array<string>;
		/** Set of a employee_ids that must be **assigned** after execution. */
		employee_ids: Array<string>;
	};
	'projectWorkers.bulkCreate': {
		/** The id of the project to assign the given employees. */
		project_id: string;
		/** The id of the employee to be assigned to the projects. */
		employee_ids: Array<string>;
	};
	'projectWorkers.create': {
		/** The id of the project to assign the employee project worker. */
		project_id: string;
		/** The id of the employee to be assigned to the project. */
		employee_id: string;
	};
	'projectWorkers.get': {
		/** Retrieve only the project workers that matches the ids provided in the request. */
		id: string;
	};
	'projectWorkers.list': {
		/** Retrieve only the project workers that matches the ids provided in the request. */
		ids?: Array<string>;
		/** Retrieve only the project workers that matches the project_ids provided in the request. */
		project_ids?: Array<string>;
		/** Retrieve only the project workers that matches the subproject_ids provided in the request. */
		subproject_ids?: Array<string>;
		/** Retrieve the project workers that are not assigned to any subproject (can be combined with subproject_ids). */
		no_subproject?: boolean;
		/** Retrieve only the project workers that are related to the employee_ids provided in the request. */
		employee_ids?: Array<string>;
		/** Retrieve project workers that are assigned if true or in not-assigned status if false. */
		assigned?: boolean;
		/** Retrieve the project workers that are assigned to active projects if turew or closed projects if false. */
		project_active?: boolean;
		/** Retrieve only the project workers that matches the given employee's name provided in the request. */
		employee_name?: string;
		/** If true we will perform the minutes calculations and will be return the total inputed_minutes. If false, 0 will be returned and no minutes calculations will be performed. */
		include_inputed_minutes?: boolean;
		/** If true, costs of the project worker will be included to the response. */
		include_cost?: boolean;
		/** Retrieve only the project workers that were created or updated after the date provided in the request. */
		updated_after?: string;
		include_labor_cost?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'projectWorkers.unassign': {
		/** The id of the project worker to be unassigned. */
		id: string;
	};
	'projects.activate': {
		id: string;
	};
	'projects.changeAssignment': {
		id: string;
		employees_assignment: string;
	};
	'projects.changeStatus': {
		/** Id project. */
		id: string;
		/** new status of the projects */
		status: 'active' | 'closed' | 'draft';
	};
	'projects.close': {
		id: string;
	};
	'projects.create': {
		/** Mandatory to pass a name of the project. */
		name: string;
		/** Optional unique code for the project to be identifiable and searchable. */
		code?: string;
		/** Description of the project. */
		description?: string;
		/** Optional start date for the project. If given must be in iso-8601 format (YYYY-MM-DD). */
		start_date?: string;
		/** Optional due date for the project. If given must be in iso-8601 format (YYYY-MM-DD). */
		due_date?: string;
		/** Project status. Can be `active` or `closed` */
		status?: string;
		/** Optional param to define the kind of assignation the project has. Can be `manual` or `company` */
		employees_assignment?: string;
		/** Array of employee IDs who are project administrators */
		project_admins?: Array<string>;
		/** Array of employee IDs who are project managers */
		project_managers?: Array<string>;
		/** Array of employee IDs who are project viewers */
		project_viewers?: Array<string>;
		/** Whether the project is billable to clients */
		is_billable?: boolean;
		/** Fixed cost of the project in cents */
		fixed_cost_cents?: number;
		/** Budget allocation in minutes for the project, it's exclusive of the budget_allocation_cents */
		budget_allocation?: number;
		/** The legal entity ID associated with the project */
		legal_entity_id?: string;
		/** Budget allocation amount in cents, it's exclusive of the budget_allocation */
		budget_allocation_cents?: number;
		/** Fee amount in cents for the project */
		fee_amount_cents?: number;
		/** Client associated to the project, refers to finance/contacts. */
		client_id?: string;
	};
	'projects.get': {
		/** Retrieve only the projects that matches the ids provided in the request. */
		id: string;
	};
	'projects.list': {
		/** Retrieve only the projects that matches the ids provided in the request. */
		ids?: Array<string>;
		/** Retrieve only the projects that match the name passed in the request. (deprecated) */
		name?: string;
		/** Retrieve only the projects that match the name or code passed in the request. */
		name_or_code?: string;
		/** If true we will perform the minutes calculations and will be return the total inputed_minutes. If false, 0 will be returned and no minutes calculations will be performed. */
		include_inputed_minutes: boolean;
		/** If true we will perform the costs calculations and will be return the total cost. If false, 0 will be returned and no costs calculations will be performed. */
		include_costs?: boolean;
		/** Retrieve only the projects that were created or updated after the date provided in the request. */
		updated_after?: string;
		/** Retrieve only the projects that are related to the legal entity passed in the request. */
		legal_entity_id?: string;
		/** Retrieve only the projects that are related to the clients passed in the request, refers to finance/contacts. */
		client_ids?: Array<string>;
		/** Retrieve only the projects that are not related to any client, refers to finance/contacts. */
		no_clients?: boolean;
		/** Retrieve only the projects that have the total cost in the currency passed in the request. */
		total_currency?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'projects.softDelete': {
		id: string;
	};
	'projects.update': {
		/** Id project. */
		id: string;
		/** Name of the project. */
		name: string;
		/** Code for the project to be identifiable and searchable. */
		code?: string;
		/** Description of the project. */
		description?: string;
		/** Start date for the project. If given must be in iso-8601 format (YYYY-MM-DD). */
		start_date?: string;
		/** Due date for the project. If given must be in iso-8601 format (YYYY-MM-DD). */
		due_date?: string;
		/** Client associated to the project, refers to finance/contacts. */
		client_id?: string;
		/** Id of the legal entity for the currency of the project */
		legal_entity_id?: string;
	};
	'purchaseOrders.create': {
		/** Company identifier, refers to /api/me endpoint. */
		company_id: string;
		/** Identifier of the legal entity that owns the purchase order. Must belong to the company. */
		legal_entity_id: string;
		/** Identifier of the vendor (Finance contact) by internal Factorial id. Vendors synced from an external system must be resolved to their Factorial id first (e.g. via the vendors read endpoint). */
		vendor_id?: string;
		/** Currency code in ISO 4217 format. */
		currency: string;
		/** Purchase order date. Defaults to today when omitted. */
		date?: string;
		/** Deadline date for the purchase order delivery or completion. */
		deadline?: string;
		/** Status of the purchase order. Defaults to `draft`. `processing` is an internal transient status and is rejected. */
		status?:
			| 'draft'
			| 'pending'
			| 'ordered'
			| 'partial'
			| 'received'
			| 'closed';
		/** Description or notes about the purchase order. */
		description?: string;
		/** Preferred payment method for this purchase order. */
		preferred_payment_method?: 'banktransfer' | 'cash' | 'virtualcard';
		/** Header field values of the ACTIVE purchase order template version, as an array of `{field_key, value}` pairs. Only custom (non-predefined, non-computed) field keys are accepted; predefined fields (vendor, order_date, currency, due_date, payment_method, legal_entity) are populated from the… */
		header_field_values?: Array<{
			/** Stable field key of the template field. */
			field_key: string;
			/** Value for the field. */
			value?: string;
		}>;
		/** Line items of the purchase order, each carrying its values as an array of `{field_key, value}` pairs addressed by the line-item field keys of the ACTIVE template version (e.g. concept, quantity, unit_price, tax_rate). Computed keys (subtotal, tax_amount, total, discount_amount) are derived… */
		line_items?: Array<{
			/** Zero-based position of the line item. */
			position: number;
			/** Line-item values as `{field_key, value}` pairs. */
			fields: Array<{
				field_key: string;
				value?: string;
			}>;
		}>;
	};
	'purchaseOrders.get': {
		/** An array of purchase order IDs to filter by. */
		id: string;
	};
	'purchaseOrders.list': {
		/** An array of purchase order IDs to filter by. */
		ids?: Array<string>;
		/** An array of purchase request IDs to filter by. */
		purchase_request_ids?: Array<string>;
		/** Status to filter by. */
		status?:
			| 'processing'
			| 'draft'
			| 'pending'
			| 'ordered'
			| 'partial'
			| 'received'
			| 'closed';
		/** Vendor IDs to filter by. */
		vendor_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'purchaseOrders.update': {
		/** Identifier of the purchase order to update. */
		id: string;
		/** Company identifier, as returned by the credentials endpoint (`/resources/api_public/credentials`). */
		company_id: string;
		/** Formatted purchase order number with prefix, as returned by the read endpoint — send back the value you read. */
		formatted_po_number: string;
		/** Description or notes about the purchase order. */
		description: string;
		/** Preferred payment method for this purchase order. Send null to clear it. */
		preferred_payment_method?: 'banktransfer' | 'cash' | 'virtualcard' | null;
		/** Status of the purchase order. Omitted or null keeps the current status; send a new one to transition. Once closed, the purchase order becomes immutable. */
		status?:
			| 'draft'
			| 'pending'
			| 'ordered'
			| 'partial'
			| 'received'
			| 'closed';
		/** Identifier of the legal entity that owns the purchase order. Must belong to the company. */
		legal_entity_id: string;
		/** Total cost of the purchase order, as returned by the read endpoint — send back what you read. The currency is applied as sent; on template-versioned purchase orders the amounts are owned by the line items and recomputed server-side. */
		cost: {
			/** Total cost in cents (smallest currency unit). */
			cents: number;
			/** Currency code in ISO 4217 format. */
			currency: string;
		};
		/** Identifier of the vendor (Finance contact) by internal Factorial id. Null clears the vendor on template-versioned purchase orders. */
		vendor_id?: string;
		/** Purchase order date. Omit or send null to keep the current one. */
		date?: string | null;
		/** Deadline date for the purchase order delivery or completion. Omitted or null keeps the current deadline (clearing a deadline through this endpoint is not supported). */
		deadline?: string;
		/** Header field values of the purchase order's template version, as an array of `{field_key, value}` pairs — the same shape the read returns. Replaced as sent: send the complete set; an empty array deletes all custom header values, and omitting the field leaves them untouched. Only custom field… */
		header_field_values_by_key?: Array<{
			field_key: string;
			value?: string;
		}>;
		/** Line items of the purchase order, replaced as sent — the same shape the read returns. Rows with an id update the matching line item, rows without an id create new ones, and persisted rows missing from the set are deleted. Send an empty array to remove all line items, or omit the field to leave… */
		line_items_by_key?: Array<{
			id?: string;
			position: number;
			fields: Array<{
				field_key: string;
				value?: string;
			}>;
		}>;
	};
	'purchaseRequests.get': {
		/** An array of purchase request IDs to filter by. */
		id: string;
	};
	'purchaseRequests.list': {
		/** An array of purchase request IDs to filter by. */
		ids?: Array<string>;
		/** An array of employee IDs to filter by as the purchase requester requesters. */
		requester_employee_ids?: Array<string>;
		/** An array of purchase type IDs to filter by. */
		type_ids?: Array<string>;
		/** Status to filter by. */
		status?:
			| 'approved'
			| 'draft'
			| 'pending'
			| 'rejected'
			| 'changes_requested';
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'questions.create': {
		/** job posting identifier. */
		ats_job_posting_id: string;
		/** company identifier, refers to /core/me endpoint. */
		company_id: string;
		/** text of the question. */
		label: string;
		/** position of the question in the list. */
		position: number;
		/** is the question mandatory or not */
		mandatory?: boolean;
		/** type of the question. */
		question_type:
			| 'text'
			| 'long_text'
			| 'single_choice'
			| 'multiple_choice'
			| 'file';
		/** if the question autodisqualifies the candidate depending on it's response. */
		auto_disqualify?: boolean;
		/** options for the question. */
		options?: Array<{
			text: string;
			disqualifies?: boolean;
		}>;
	};
	'questions.delete': {
		/** identifier of the question */
		id: string;
	};
	'questions.get': {
		/** identifiers of the questions */
		id: string;
	};
	'questions.list': {
		/** identifiers of the questions */
		ids?: Array<string>;
		/** identifiers of the related job postings */
		ats_job_posting_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'questions.update': {
		/** identifier of the question */
		id: string;
		/** text of the question */
		label?: string;
		/** position of the question in the list */
		position?: number;
		/** is the question mandatory or not */
		mandatory?: boolean;
		/** if the question autodisqualifies the candidate depending on it's response. */
		auto_disqualify?: boolean;
		/** options for the question. */
		options?: Array<{
			text: string;
			disqualifies?: boolean;
		}>;
	};
	'rates.get': {
		/** Filter rates by IDs */
		id: string;
	};
	'rates.list': {
		/** Filter rates by IDs */
		ids?: Array<string>;
		/** Filter rates by company ID */
		company_id?: string;
		/** Filter rates by project ID */
		project_id?: string;
		/** Filter rates by canonical resource identity (numeric id or tree node uuid) */
		resource_ids?: Array<string>;
		/** Filter rates by the kind of resource they apply to. */
		resource_kind?:
			| 'project_worker'
			| 'project'
			| 'employee'
			| 'job_catalog_tree_node';
		/** Filter rates by reference rate ID */
		reference_rate_id?: string;
		/** Filter rates by job catalog role or level name */
		role_or_level?: string;
		/** Filter rates by employee name */
		employee_name?: string;
		/** Filter rates by quote ID */
		quote_id?: string;
		/** If true, retrieve only currently active rates. */
		only_active?: boolean;
		/** If true, retrieve only rates that are not linked to a project. */
		without_project?: boolean;
		/** If true, retrieve only rates that are not linked to a quote. */
		without_quote?: boolean;
		/** Filter rates by record type */
		record_type?: string;
		/** Filter rates by reference rate IDs */
		reference_rate_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'referenceContracts.list': {
		/** filter by employee ids. */
		employee_ids?: Array<string>;
		/** the uuid of nodes in the job catalog tree. */
		job_catalog_tree_node_uuids: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'rejectionReasons.get': {
		/** Rejection reasons identifiers */
		id: string;
	};
	'rejectionReasons.list': {
		/** Rejection reasons identifiers */
		ids?: Array<string>;
		/** Rejected application identifiers */
		ats_application_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'resourceFields.create': {
		/** Schema identifier */
		schema_id: string;
		/** Company identifier */
		company_id: string;
		/** Resource field label */
		label?: string;
		/** Type of the value for the resource field */
		field_type:
			| 'text'
			| 'long_text'
			| 'date'
			| 'rating'
			| 'checkbox'
			| 'single_choice'
			| 'multiple_choice'
			| 'money'
			| 'cents';
		/** Requirement to fill this resource field */
		required: boolean;
		/** Maximum value for range field type */
		max_value?: number;
		/** Minimum value for range field type */
		min_value?: number;
		/** Field position within schema */
		position?: number;
		/** Group for which this field is editable */
		editable:
			| 'owned'
			| 'reportees'
			| 'team_leader'
			| 'legal_entity'
			| 'everybody';
		/** Group for which this field is visible */
		visible:
			| 'owned'
			| 'reportees'
			| 'team_leader'
			| 'legal_entity'
			| 'everybody';
		/** Array of options to choose from */
		options?: Array<string>;
	};
	'resourceFields.get': {
		/** Resource field identifiers */
		id: string;
	};
	'resourceFields.list': {
		/** Resource field identifiers */
		ids?: Array<string>;
		/** Custom Field identifiers */
		field_ids?: Array<string>;
		/** Custom Resources Schema identifiers */
		schema_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'resources.get': {
		/** Resource identifiers */
		id: string;
	};
	'resources.list': {
		/** Resource identifiers */
		ids?: Array<string>;
		/** Employee identifiers */
		employee_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'reviewEvaluationAnswers.list': {
		/** Filter by review evaluation IDs */
		performance_review_evaluation_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'reviewEvaluationScores.get': {
		/** Filter by evaluation score IDs */
		id: string;
	};
	'reviewEvaluationScores.list': {
		/** Filter by evaluation score IDs */
		ids?: Array<string>;
		/** Filter by review process IDs */
		review_process_ids?: Array<string>;
		/** Filter by evaluation IDs */
		review_evaluation_ids?: Array<string>;
		/** Filter by employee access IDs */
		target_access_ids?: Array<string>;
		/** Filter by who scored the employee */
		reviewer_strategies?: Array<
			'self' | 'manager' | 'direct_reports' | 'peers'
		>;
		/** Filter by review process target IDs */
		review_process_target_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'reviewEvaluations.get': {
		/** Filter by evaluation IDs */
		id: string;
	};
	'reviewEvaluations.list': {
		/** Filter by evaluation IDs */
		ids?: Array<string>;
		/** Filter by review process IDs */
		performance_review_process_ids?: Array<string>;
		/** Only published or unpublished evaluations */
		published?: boolean;
		/** Filter by reviewer access IDs */
		reviewer_ids?: Array<string>;
		/** Filter by reviewer strategies */
		reviewer_strategies?: Array<
			'self' | 'manager' | 'direct_reports' | 'peers'
		>;
		/** Filter by participant access IDs */
		target_access_ids?: Array<string>;
		/** Filter by review process target IDs. Composite key format: review_process_id-target_access_id */
		review_process_target_ids?: Array<string>;
		/** Only evaluations where the participant is managed by the specified employee ID */
		with_targets_managed_by_filter?: {
			manager_employee_id: string;
			only_direct_reports: boolean;
		};
		/** Exclude evaluations by IDs */
		exclude_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'reviewEvaluations.replaceReviewer': {
		/** Evaluation ID */
		id: string;
		/** New reviewer access ID */
		new_reviewer_access_id: string;
	};
	'reviewOwners.bulkCreate': {
		/** Review process ID */
		review_process_id: string;
		/** List of access IDs to be added as owners */
		owner_access_ids: Array<string>;
	};
	'reviewOwners.delete': {
		/** Review owner ID */
		id: string;
	};
	'reviewOwners.list': {
		/** Filter by review process IDs */
		performance_review_process_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'reviewProcessCustomTemplates.get': {
		/** Filter by template IDs */
		id: string;
	};
	'reviewProcessCustomTemplates.list': {
		/** Filter by template IDs */
		ids?: Array<string>;
		/** Filter by author IDs */
		author_ids?: Array<string>;
		/** Filter by template name */
		search?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'reviewProcessEstimatedTargets.list': {
		/** Filter by review process IDs */
		performance_review_process_ids?: Array<string>;
		/** Filter by access IDs */
		access_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'reviewProcessTargets.addPeers': {
		/** Review process target ID */
		id: string;
		/** List of access IDs to be added as peers for the participant */
		peer_access_ids: Array<string>;
	};
	'reviewProcessTargets.bulkCreate': {
		/** Review process ID */
		performance_review_process_id: string;
		/** List of access IDs to be added as participants */
		targets_access_ids: Array<string>;
	};
	'reviewProcessTargets.delete': {
		/** Process Target ID */
		id: string;
	};
	'reviewProcessTargets.get': {
		/** Filter by review process target IDs */
		id: string;
	};
	'reviewProcessTargets.list': {
		/** Filter by review process target IDs */
		ids?: Array<string>;
		/** Filter by access IDs */
		access_ids?: Array<string>;
		/** Only participants for peer assignment */
		only_for_peer_assignment?: boolean;
		/** Only participants with no manager assigned */
		without_manager?: boolean;
		/** Filter by reviewer process IDs */
		performance_review_process_ids?: Array<string>;
		/** Filter by agreement status */
		agreement_completion_status?:
			| 'canbeinitiated'
			| 'notinitiated'
			| 'haspendingagreement'
			| 'hassignedagreement'
			| 'haspendingesignaturesagreement'
			| 'haspartiallyesignedagreement'
			| 'hasesignedagreement'
			| 'hasdeclinedagreement'
			| 'hasbouncedemailagreement'
			| 'hascancelledagreement'
			| 'haserroragreement'
			| 'hasexpiredagreement';
		/** Only participants with no peer evaluations */
		pending_peer_evaluations?: boolean;
		/** Only participants managed by the specified employee ID */
		managed_by_filter?: {
			manager_employee_id: string;
			only_direct_reports: boolean;
		};
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'reviewProcessTargets.removePeerEvaluations': {
		id: string;
		evaluation_ids: Array<string>;
	};
	'reviewProcesses.create': {
		/** Access identifier of the author of the review process */
		author_access_id: string;
		/** Name of the review process */
		name?: string;
		/** A brief description of the review process */
		description?: string;
		/** Review types that will be assigned to the review process. It'll be used to create the evaluations when the process starts */
		reviewer_strategies?: 'self' | 'manager' | 'direct_reports' | 'peers';
		/** Condition that defines the employees that will be evaluated (participants). Calculated when the review process starts */
		target_strategy?:
			| 'all_employees'
			| 'by_locations'
			| 'by_teams'
			| 'by_employees'
			| 'manual_selection';
		/** IDs of target strategy groups selected */
		arguments?: Array<string>;
		/** Date when the review process should end */
		ends_at?: string;
		/** Action plans help track goal progress, and facilitate performance review discussions. */
		agreements_enabled?: boolean;
		/** Include one question at the end of the review to rate participants' performance. This rating will be reflected on the results page. */
		employee_score_enabled?: boolean;
		/** Include one question at the end of the review to rate participants' potential. This rating will be reflected in the 9 box grid. */
		employee_potential_score_enabled?: boolean;
		/** Assess employees based on their assigned competencies through both manager and self-reviews. Ensure roles with designated competencies are properly set up. */
		competencies_assessments_enabled?: boolean;
	};
	'reviewProcesses.createFromTemplate': {
		/** Access ID to be set as author of the new review process */
		author_access_id: string;
		/** Review process template ID */
		template_id: string;
		/** Type of the template, custom or predefined */
		template_type: 'predefined' | 'custom';
		/** Name of the new review process */
		name?: string;
	};
	'reviewProcesses.delete': {
		/** Review process ID */
		id: string;
	};
	'reviewProcesses.duplicate': {
		/** Review process ID to duplicate */
		id: string;
		/** Access ID to be set as author of the new review process */
		author_access_id: string;
	};
	'reviewProcesses.get': {
		/** Filter by review process IDs */
		id: string;
	};
	'reviewProcesses.list': {
		/** Filter by review process IDs */
		ids?: Array<string>;
		/** Filter by review process name */
		search?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'reviewProcesses.remindInBulk': {
		/** Review process ID */
		id: string;
		/** Reviewer strategies to remind about */
		evaluation_types?: 'self' | 'manager' | 'direct_reports' | 'peers';
	};
	'reviewProcesses.removeSchedule': {
		/** Review process ID */
		id: string;
	};
	'reviewProcesses.reopen': {
		/** Review process ID */
		id: string;
		/** New deadline of the review process */
		ends_at: string;
	};
	'reviewProcesses.schedule': {
		/** Review process ID */
		id: string;
		/** Date when the review process should start */
		starts_at: string;
	};
	'reviewProcesses.start': {
		/** Review process ID */
		id: string;
	};
	'reviewProcesses.stop': {
		/** Review process ID */
		id: string;
	};
	'reviewProcesses.toggleArchive': {
		/** Review process ID */
		id: string;
	};
	'reviewProcesses.updateAgreementsConfiguration': {
		/** Review process ID */
		id: string;
		enabled: boolean;
	};
	'reviewProcesses.updateBasicInfo': {
		/** Review process ID */
		id: string;
		/** New name of the review process */
		name?: string;
		/** New description of the review process */
		description?: string;
	};
	'reviewProcesses.updateCompetenciesAssessmentsConfiguration': {
		/** Review process ID */
		id: string;
		enabled: boolean;
	};
	'reviewProcesses.updateDeadline': {
		/** Review process ID */
		id: string;
		/** New deadline of the review process */
		ends_at: string;
	};
	'reviewProcesses.updateEmployeeScoreConfiguration': {
		/** Review process ID */
		id: string;
		enabled: boolean;
	};
	'reviewProcesses.updateReviewerStrategies': {
		/** Review process ID */
		id: string;
		/** New review types to be applied */
		reviewer_strategies: 'self' | 'manager' | 'direct_reports' | 'peers';
	};
	'reviewProcesses.updateSchedule': {
		/** Review process ID */
		id: string;
		/** Date when the review process should start */
		starts_at: string;
	};
	'reviewProcesses.updateTargetStrategy': {
		/** Review process ID */
		id: string;
		/** Condition that defines the employees that will be evaluated (participants) */
		target_strategy?:
			| 'all_employees'
			| 'by_locations'
			| 'by_teams'
			| 'by_employees'
			| 'manual_selection';
		/** IDs of target strategy groups selected */
		arguments?: Array<string>;
	};
	'reviewQuestionnaireByStrategies.get': {
		/** Filter by review process IDs */
		id: string;
	};
	'reviewQuestionnaireByStrategies.list': {
		/** Filter by review process IDs */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'reviewQuestionnaireByStrategies.updateDefaultRatingScale': {
		/** Review process ID */
		performance_review_process_id: string;
		/** ###### **What should each range object look like?** - `value`: Range value (0 to 10) - `text`: Range description */
		default_rating_scale: Array<{
			value: number;
			text: string;
		}>;
	};
	'reviewQuestionnaireByStrategies.updateQuestionnaireForStrategy': {
		/** Review process ID */
		performance_review_process_id: string;
		/** Reviewer strategy to update the questionnaire for */
		strategy: 'self' | 'manager' | 'direct_reports' | 'peers';
		/** List of grouped questions to be evaluated by the reviewer. ###### **What should each group object look like?** - `uuid`: Unique identifier for the group - `type`: Group type (`section` or `question`). If it's `section`, the questions will be grouped under a section with a given title -… */
		questionnaire_content: Array<{
			uuid: string;
			type: 'question' | 'section';
			section_title?: string;
			questions: Array<{
				uuid: string;
				mandatory: boolean;
				with_comment?: boolean;
				title: string;
				answer_type: 'text' | 'rating' | 'number' | 'multiple_choice';
				scale?: Array<{
					value: number;
					text: string;
				}>;
				max_choices?: number;
				choice_options?: Array<string>;
				metadata?: {
					competency_id?: string;
					competency_level_id?: string;
					competency_level_name?: string;
					competency_level_description?: string;
				};
				description?: string;
			}>;
		}>;
	};
	'reviewVisibilitySettings.list': {
		/** Filter by review process IDs */
		performance_review_process_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'reviewVisibilitySettings.update': {
		/** Review process ID */
		id: string;
		/** Review process ID */
		performance_review_process_id?: string;
		/** When enabled, employees don't have access to their results */
		restrict_answers_visibility_to_reportees: boolean;
		/** When enabled, managers can access the results of their reports before deadline */
		early_access_to_answers_for_managers: boolean;
		/** When enabled, peer evaluations are anonymous so employees don't know who reviewed them */
		anonymous_peer_evaluation_for_target: boolean;
	};
	'reviews.bulkCreate': {
		/** Employee identifiers to review */
		employee_ids: Array<string>;
		/** Start date of the reviews */
		start_on: string;
		/** End date of the reviews */
		end_on: string;
		/** Reviewed by employee identifier */
		reviewed_by: string;
	};
	'reviews.bulkDestroy': {
		/** Employee identifiers */
		employee_ids: Array<string>;
		/** Start date of the reviews to delete */
		start_on: string;
		/** End date of the reviews to delete */
		end_on: string;
	};
	'reviews.list': {
		/** Employee identifiers */
		employee_ids: Array<string>;
		/** Start date of the reviews */
		start_on: string;
		/** End date of the reviews */
		end_on: string;
		/** Reviewed at date(ISO 8601 format string) */
		reviewed_at: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'roles.get': {
		/** Return only the job roles with these ids. */
		id: string;
	};
	'roles.list': {
		/** Return only the job roles with these ids. */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'schedules.create': {
		/** Name of the new schedule */
		name: string;
		/** Whether the schedule is flexible or fixed */
		schedule_type: string;
	};
	'schedules.get': {
		id: string;
	};
	'schedules.list': {
		ids?: Array<string>;
		with_employee_ids: boolean;
		with_periods: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'schedules.toggleArchive': {
		id: string;
	};
	'schedules.update': {
		/** Identifier of the schedule to update */
		id: string;
		/** The new name for the schedule */
		name?: string;
	};
	'schemas.create': {
		/** Schema name */
		name: string;
		/** Company identifier where this schema belongs */
		company_id: string;
		/** Custom field identifier */
		effective_at_id?: string;
		/** Manages visibility of the schema */
		hidden: boolean;
		/** Schema position within employee profile */
		position?: number;
		/** Schema slug */
		usage_group_slug?: string;
	};
	'schemas.get': {
		/** Schemas identifiers */
		id: string;
	};
	'schemas.list': {
		/** Schemas identifiers */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'sessionAccessMemberships.bulkCreate': {
		access_ids?: Array<string>;
		employee_ids?: Array<string>;
		session_id: string;
		notify: boolean;
	};
	'sessionAccessMemberships.bulkDestroy': {
		ids: Array<string>;
		notify: boolean;
	};
	'sessionAccessMemberships.get': {
		/** Filter memberships by specific IDs */
		id: string;
	};
	'sessionAccessMemberships.list': {
		/** Filter memberships by session ID */
		session_id: string;
		/** Filter memberships by specific IDs */
		ids?: Array<string>;
		/** Filter memberships by user name */
		search?: string;
		/** ID of the team associated with this membership */
		team_ids?: Array<string>;
		/** Current status of the session attendance */
		status?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'sessionAttendances.bulkUpdate': {
		/** List of session attendance IDs to update */
		ids: Array<string>;
		/** New status for the session attendances */
		status?: string;
		/** Completed duration in hours (decimal format, e.g. 1.5 means 1h 30m) */
		completed_duration?: string;
	};
	'sessionAttendances.get': {
		id: string;
	};
	'sessionAttendances.list': {
		session_id?: string;
		id?: string;
		ids?: Array<string>;
		session_access_membership_ids?: Array<string>;
		access_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'sessions.create': {
		/** Session name */
		name: string;
		/** Training this session belongs to */
		training_id: string;
		/** Session specific description */
		description?: string;
		/** Training class it belongs to */
		training_class_id?: string;
		/** Start date for the session, if scheduled, starts at and ends at needs to happen within the same day. */
		starts_at?: string;
		/** End date for the session, if scheduled, starts at and ends at needs to happen within the same day. */
		ends_at?: string;
		/** Only necessary for self paced sessions. */
		due_date?: string;
		/** Duration in hours of the session */
		duration?: string;
		/** Online, In person or mixed */
		modality?: 'online' | 'inperson' | 'mixed';
		/** Scheduled or Self paced. Scheduled needs to have a start time and end time within the same day, self paced can start and end in different days and specific time won't be shown in the frontend app. */
		schedule?: 'selfpaced' | 'scheduled';
		/** Link to join the session if it's online, or to access or download related material for the session. */
		link?: string;
		/** Place where the session will happen if modality is mixed or in person. */
		location?: string;
		/** Mark the session as subsidized */
		subsidized?: boolean;
		/** - */
		recurrent?: boolean;
		/** Session reminder notifications for those assigned to the session */
		reminders?: Array<{
			session_id?: string;
			name: string;
			content?: string;
			scheduled_at?: string;
			timeframe?:
				| 'onehour'
				| 'oneday'
				| 'twodays'
				| 'threedays'
				| 'oneweek'
				| 'custom';
		}>;
		/** Send calendar invites to attendees assigned to the session */
		send_calendar_invites?: boolean;
	};
	'sessions.delete': {
		id: string;
	};
	'sessions.get': {
		/** This field is used to filter those sessions whose id match with the given. */
		id: string;
	};
	'sessions.list': {
		/** This field is used to filter those sessions whose id match with the given. */
		ids?: Array<string>;
		/** This field is used to filter those sessions whose belong to these trainings. */
		training_ids?: Array<string>;
		/** This field is used to filter those sessions whose name include some of the text written. */
		search?: string;
		/** This field is used to filter those sessions whose starts date is after the given. */
		start_after?: string;
		/** This field is used to filter those sessions whose starts date is before the given. */
		start_before?: string;
		/** access_id associated to the employee, refers to employees/employees endpoint. */
		access_id?: string;
		/** employee_id associated to the employee, refers to employees/employees endpoint. */
		employee_id?: string;
		/** This field is used to filter those sessions whose belong to this training groups. */
		training_class_ids?: Array<string>;
		/** When this field is active, it filters and orders those sessions that are closest in time, with the first element being the closest. */
		next?: boolean;
		/** The mode the session will be handled, online, in person or hybrid. */
		modality?: string;
		/** This field is used to filter the sessions that start at a given date. */
		starts_at?: Array<string>;
		/** When this field is active, filter by only active sessions */
		active?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'sessions.update': {
		/** The session id you want to update */
		id: string;
		/** Session name */
		name: string;
		/** Start date for the session, if scheduled, starts at and ends at needs to happen within the same day. */
		starts_at?: string;
		/** End date for the session, if scheduled, starts at and ends at needs to happen within the same day. */
		ends_at?: string;
		/** Only necessary for self paced sessions. */
		due_date?: string;
		/** Duration in hours of the session */
		duration?: string;
		/** Online, In person or mixed */
		modality?: string;
		/** Scheduled or Self paced. Scheduled needs to have a start time and end time within the same day, self paced can start and end in different days and specific time won't be shown in the frontend app. */
		schedule?: 'selfpaced' | 'scheduled';
		/** Link to join the session if it's online, or to access or download related material for the session. */
		link?: string;
		/** Place where the session will happen if modality is mixed or in person. */
		location?: string;
		/** Mark the session as subsidized */
		subsidized?: boolean;
		/** - */
		recurrent?: boolean;
		/** Send calendar invites to attendees assigned to the session */
		send_calendar_invites?: boolean;
	};
	'shiftManagementShifts.bulkCreate': {
		/** Array of shift objects to create. Each shift object represents a scheduled work period for an employee */
		shifts: Array<{
			/** Display name of the shift. If not explicitly set, falls back to the default shift title or template week name */
			name?: string;
			/** Timestamp indicating when the shift starts. Required parameter */
			start_at: string;
			/** Timestamp indicating when the shift ends. Required parameter */
			end_at: string;
			/** Optional notes or comments about the shift, visible to managers and schedulers */
			notes?: string;
			/** Indicates whether this shift counts as extra hours beyond the employee's regular schedule. Used for overtime calculations */
			extra_hours?: boolean;
			/** Initial state of the shift. 'draft' means the shift is not yet visible to employees, 'published' means it's visible and confirmed, 'backup' indicates a backup shift that can be replaced. Default is 'draft' */
			state: 'draft' | 'published' | 'backup';
			/** Indicates how the shift is created. 'manual' means it's created by a user, 'automatic' means it's generated by the system (e.g., from templates or scheduling algorithms). Default is 'manual' */
			creation_mode: 'manual' | 'automatic';
			/** Identifier of the employee assigned to this shift. Required parameter */
			employee_id: string;
			/** Identifier of the location where the shift takes place. Can be null if the shift uses the employee's default location */
			location_id?: string;
			/** Identifier of the specific work area within the location where the shift occurs. Work areas allow further subdivision of locations */
			work_area_id?: string;
			/** Identifier of the company that owns this shift. Required parameter */
			company_id: string;
			/** Identifier of the default shift template used to create this shift. Default shifts provide reusable shift patterns (start/end times, titles) */
			default_shift_id?: string;
			/** Identifier of the template week used to generate this shift. Template weeks allow bulk creation of shifts following a pattern */
			template_week_id?: string;
			/** Identifier of the unassigned shift placeholder that is being converted to create this shift. Unassigned shifts are temporary placeholders */
			unassigned_shift_id?: string;
			/** Identifier of the leave (time off) associated with this shift, if applicable. Used when shifts are created or modified due to leave requests */
			leave_id?: string;
			/** Identifier of the user/access who is creating this shift. Used for audit purposes. If null, uses the current authenticated user */
			author_id?: string;
		}>;
		/** An array of planned breaks to be added to the shifts created. */
		planned_breaks?: Array<{
			id?: string;
			start_at?: string;
			end_at?: string;
			duration?: number;
			break_type?: string;
			break_configuration_id: string;
			default_shift_id?: string;
			shift_id?: string;
			day_configuration_id?: string;
			shift_configuration_id?: string;
		}>;
	};
	'shiftManagementShifts.bulkDelete': {
		/** Filter shifts by their unique identifiers. Deletes only shifts matching the provided IDs. If not provided, uses other filters to determine which shifts to delete */
		ids?: Array<string>;
		/** Filter shifts that end on or after this date. Only the date (calendar day) is used; the time part is ignored (treated as start of day, 00:00:00). Shifts are included if their end time is at or after the start of the specified day */
		start_at?: string;
		/** Filter shifts that start before this date. Only the date (calendar day) is used; the time part is ignored (treated as end of day, 23:59:59). Shifts are included if their start time is before the end of the specified day */
		end_at?: string;
		/** Filter shifts by employee identifiers. Deletes only shifts assigned to the specified employees. Can be combined with start_at and end_at for precise bulk deletion */
		employee_ids?: Array<string>;
		/** Also destroys shifts with status backup when true, which by default are being kept */
		destroy_backup_shifts?: boolean;
		/** Identifier of the user/access who is performing the bulk delete operation. Used for audit purposes and tracking who deleted the shifts */
		author_id: string;
	};
	'shiftManagementShifts.create': {
		/** Display name of the shift. If not explicitly set, falls back to the default shift title or template week name */
		name?: string;
		/** Timestamp indicating when the shift starts. Required parameter */
		start_at: string;
		/** Timestamp indicating when the shift ends. Required parameter */
		end_at: string;
		/** Optional notes or comments about the shift, visible to managers and schedulers */
		notes?: string;
		/** Identifier of the employee assigned to this shift. Required parameter */
		employee_id: string;
		/** Identifier of the location where the shift takes place. Can be null if the shift uses the employee's default location */
		location_id?: string;
		/** Identifier of the specific work area within the location where the shift occurs. Work areas allow further subdivision of locations */
		work_area_id?: string;
		/** Identifier of the company that owns this shift. Required parameter */
		company_id: string;
	};
	'shiftManagementShifts.delete': {
		/** Shift identifier to delete */
		id: string;
	};
	'shiftManagementShifts.get': {
		/** Filter shifts by their unique identifiers. Returns only shifts matching the provided IDs. If an empty array is provided, returns no results */
		id: string;
	};
	'shiftManagementShifts.list': {
		/** Filter shifts by their unique identifiers. Returns only shifts matching the provided IDs. If an empty array is provided, returns no results */
		ids?: Array<string>;
		/** Exclude shifts with these identifiers from the results. Useful for filtering out specific shifts while keeping others */
		without_ids?: Array<string>;
		/** Filter shifts by employee identifiers. Returns only shifts assigned to the specified employees. If not provided, returns shifts for all accessible employees */
		employee_ids?: Array<string>;
		/** Filter shifts by location identifiers. Returns shifts that occur at the specified locations. Can be combined with employee_ids for more precise filtering */
		location_ids?: Array<string>;
		/** Filter shifts that end on or after this date. Only the date (calendar day) is used; the time part is ignored (treated as start of day, 00:00:00). Shifts are included if their end time is at or after the start of the specified day */
		start_at?: string;
		/** Filter shifts that start before this date. Only the date (calendar day) is used; the time part is ignored (treated as end of day, 23:59:59). Shifts are included if their start time is before the end of the specified day */
		end_at?: string;
		/** When true, returns only shifts with state 'published' (visible to employees). When false, returns shifts in all states (draft, published, backup) based on your permissions */
		only_published?: boolean;
		/** Filter shifts by their state. Provide an array of states ('draft', 'published', 'backup') to include. Can be combined with other filters for precise control */
		only_states?: Array<'draft' | 'published' | 'backup'>;
		/** When true, shifts that span across midnight (overnight shifts) are split into two separate shift objects - one for each calendar day. This makes it easier to display shifts in day-based views */
		split_overnight_shifts?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'shifts.autofill': {
		/** Ids of the employees to be autofilled */
		employee_ids: Array<string>;
		/** Date to start autofilling */
		start_on: string;
		/** Date to end autofilling */
		end_on: string;
		/** Source of the shift creation */
		source?: string;
	};
	'shifts.breakEnd': {
		/** Employee id of the break */
		employee_id?: string;
		/** Current time of the break */
		now: string;
		/** Observations of the break */
		observations?: string;
		project_worker_id?: string;
		subproject_id?: string;
	};
	'shifts.breakStart': {
		/** Employee id of the break */
		employee_id?: string;
		/** Current time of the break */
		now: string;
		/** Observations of the break */
		observations?: string;
		/** Time settings configuration id of the break */
		time_settings_break_configuration_id?: string;
	};
	'shifts.clockIn': {
		/** Employee identifier */
		employee_id?: string;
		/** Clock in time */
		now: string;
		/** Latitude from where user clocked in */
		latitude?: number;
		/** Longitude from where user clocked in */
		longitude?: number;
		/** Location identifier */
		accuracy?: number;
		/** Notes on the shift record */
		observations?: string;
		/** Place where user has clocked in */
		location_type?: 'office' | 'business_trip' | 'work_from_home';
		/** Location identifier */
		workplace_id?: string;
		/** Break configuration identifier */
		time_settings_break_configuration_id?: string;
		/** Project worker identifier */
		project_worker_id?: string;
		/** Subproject identifier */
		subproject_id?: string;
	};
	'shifts.clockOut': {
		/** Employee identifier */
		employee_id?: string;
		/** Clock out time */
		now: string;
		/** Latitude from where user clocked in */
		latitude?: number;
		/** Longitude from where user clocked in */
		longitude?: number;
		/** Location accuracy */
		accuracy?: number;
		/** Notes on the shift record */
		observations?: string;
	};
	'shifts.create': {
		/** Id of the employee related */
		employee_id?: string;
		/** Date of the shift */
		date: string;
		/** Reference date of the shift */
		reference_date?: string;
		/** number of days of the shift */
		day?: number;
		/** Time of the clock in */
		clock_in?: string;
		/** Time of the clock out */
		clock_out?: string;
		/** Comments added to the shift */
		observations?: string;
		/** Boolean that indicates if the shift is a half day */
		half_day?: string;
		/** Boolean that indicates if the shift is workable */
		workable?: boolean;
		/** Type of the location */
		location_type?: 'office' | 'business_trip' | 'work_from_home';
		/** Source of the shift creation */
		source?:
			| 'desktop'
			| 'mobile'
			| 'face_recognition'
			| 'qr_code'
			| 'mobile_geolocation'
			| 'shared_device'
			| 'api'
			| 'system'
			| 'desktop_via_one_assistant'
			| 'mobile_via_one_assistant'
			| 'mobile_geolocation_via_one_assistant'
			| 'whatsapp_via_one_assistant'
			| 'whatsapp'
			| 'slack'
			| 'teams'
			| 'one_assistant';
		/** Id of the break configuration */
		time_settings_break_configuration_id?: string;
		/** Id of the location related */
		workplace_id?: string;
		/** Id of the project worker the shift is imputed to. A time record for that project is created with the shift. */
		project_worker_id?: string;
	};
	'shifts.delete': {
		id: string;
	};
	'shifts.get': {
		/** Return only the shifts with these ids. */
		id: string;
	};
	'shifts.list': {
		/** Return only the shifts of these employees. */
		employee_ids?: Array<string>;
		/** Return only the shifts whose reference date (the day the shift counts towards, which for an overnight shift is the day it started) is on or after this date. Can be given on its own, as an open-ended lower bound. */
		start_on?: string;
		/** Return only the shifts whose reference date is on or before this date. Can be given on its own, as an open-ended upper bound. */
		end_on?: string;
		/** Return only the shifts with these ids. */
		ids?: Array<string>;
		/** Set to true to return only the shifts marked as covering half a day. Passing false has no effect: it does not exclude them. */
		half_day: boolean;
		/** Set to true for worked time only, false for the non-workable entries (breaks). Leave it unset to get both. */
		workable?: boolean;
		/** Flag to filter only the latest shift for each employee */
		latest_shift?: boolean;
		/** Flag to sort by created_at asc */
		sort_created_at_asc: boolean;
		/** Flag to include breaks with time configuration */
		breaks_with_time_configuration?: boolean;
		/** Filter by last working shift */
		last_working_shift?: boolean;
		/** Filter shifts by the date they were last updated */
		updated_at?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'shifts.toggleClock': {
		/** Employee identifier */
		employee_id: string;
		/** Clock in or out Timestamp */
		clock_time: string;
		/** Place where user has clocked in */
		location_type?: 'office' | 'business_trip' | 'work_from_home';
		/** Notes on the shift record */
		observations?: string;
		/** Specific break configuration id when toggling the shift into a break and out of a break */
		time_settings_break_configuration_id?: string;
		/** Project identifier to associate the shift with a project. The employee must be assigned to the project, otherwise a 404 error is returned. Only used on clock-in; on clock-out this field is ignored, but the project association is preserved on the shift. Breaks are not associated with any project. */
		project_id?: string;
	};
	'shifts.update': {
		/** Id of the shift */
		id: string;
		/** Time of the clock in */
		clock_in?: string;
		/** Time of the clock out */
		clock_out?: string;
		/** Date of the shift */
		date?: string;
		/** reference date of the shift */
		reference_date?: string;
		/** Comments added to the shift */
		observations?: string;
		/** Type of the location */
		location_type?: 'office' | 'business_trip' | 'work_from_home';
		/** Id of the location related */
		workplace_id?: string;
		/** Id of the break configuration */
		time_settings_break_configuration_id?: string;
	};
	'spanishContractTypes.create': {
		/** Contract type name */
		name: string;
		/** Contract template identifier. Refers to contracts/contract_templates. */
		contracts_contract_template_id: string;
	};
	'spanishContractTypes.get': {
		/** list of contract type identifiers. */
		id: string;
	};
	'spanishContractTypes.list': {
		/** list of contract type identifiers. */
		ids?: Array<string>;
		/** whether to show archived types or not. */
		archived?: boolean;
		/** Contract template identifier. Refers to contracts/contract_templates. */
		contract_template_id?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'spanishEducationLevels.create': {
		/** Education level name */
		name: string;
		/** Contract template identifier, refers to contracts/contract_templates */
		contracts_contract_template_id: string;
	};
	'spanishEducationLevels.get': {
		/** Education level ids */
		id: string;
	};
	'spanishEducationLevels.list': {
		/** Education level ids */
		ids?: Array<string>;
		/** Contract template identifier, refers to contracts/contract_templates */
		contract_template_id?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'spanishProfessionalCategories.create': {
		/** Professional category name */
		name: string;
		/** Contract template identifier, refers to contracts/contract_templates */
		contracts_contract_template_id: string;
	};
	'spanishProfessionalCategories.get': {
		/** Professional category ids */
		id: string;
	};
	'spanishProfessionalCategories.list': {
		/** Professional category ids */
		ids?: Array<string>;
		/** Contract template identifier, refers to contracts/contract_templates */
		contract_template_id?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'spanishWorkingDayTypes.create': {
		/** Working day type name */
		name: string;
		/** Contract template identifier, refers to contracts/contract_templates */
		contracts_contract_template_id?: string;
	};
	'spanishWorkingDayTypes.get': {
		/** Working day type ids */
		id: string;
	};
	'spanishWorkingDayTypes.list': {
		/** Working day type ids */
		ids?: Array<string>;
		/** Contract template identifier, refers to contracts/contract_templates */
		contract_template_id?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'splitCustomTimeRangeCategories.get': {
		/** Split custom time range category IDs to filter by. */
		id: string;
	};
	'splitCustomTimeRangeCategories.list': {
		/** Split custom time range category IDs to filter by. */
		ids?: Array<string>;
		/** Company ID to scope the query to. */
		company_id?: string;
		/** Filter by whether the category is active. */
		active?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'subprojects.create': {
		name: string;
		project_id: string;
	};
	'subprojects.delete': {
		id: string;
	};
	'subprojects.get': {
		/** Retrieve only the subprojects that matches the ids passed in the request. */
		id: string;
	};
	'subprojects.list': {
		/** Retrieve only the subprojects that matches the ids passed in the request. */
		ids?: Array<string>;
		/** Retrieve only the subprojects that belongs to the project ids passed in the request. */
		project_ids?: Array<string>;
		/** Retrieve only the subprojects that matches the name passed in the request. */
		name?: string;
		include_no_subproject?: boolean;
		/** If `true` we will perform the minutes calculations and will be return the total `inputed_minutes`. If the param is not passed in the request, its default value is `FALSE` so it will return `inputed_minutes: 0` and no minutes calculations will be performed. */
		include_inputed_minutes?: boolean;
		/** If `true` we will perform the cost calculations and will be return the total `labor_cost_cents`. If the param is not passed in the request, its default value is `FALSE` so it will return `labor_cost_cents: 0` and no cost calculations will be performed. */
		include_cost?: boolean;
		/** Retrieve only the subprojects that were updated after the date passed in the request. */
		updated_after?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'subprojects.rename': {
		id: string;
		name: string;
	};
	'subprojects.update': {
		/** The id of the subproject. */
		id: string;
		/** The name of the subproject. */
		name: string;
		/** The description of the subproject. */
		description?: string;
		/** The status of the subproject. */
		status: 'active' | 'closed' | 'draft' | 'processing';
		/** The code of the subproject. */
		code?: string;
		/** The start date of the subproject. */
		start_date?: string;
		/** The due date of the subproject. */
		due_date?: string;
	};
	'summaries.get': {
		/** retrieve only the `employee updates` that matches the `ids` passed in the request. */
		id: string;
	};
	'summaries.list': {
		/** retrieve only the `employee updates` that matches the `ids` passed in the request. */
		ids?: Array<string>;
		/** retrieve only the `employee updates` assigned to any `employee` specified in the request. */
		employee_ids?: Array<string>;
		/** retrieve only the `employee updates` assigned to any `legal entity` specified in the request. */
		legal_entities_ids?: Array<string>;
		/** filter `employee updates` that have the given type. The supported types are: sick, parental, name, id, address, irpf, bank, residence, nationality, gender, hiring, custom-leave, termination, contract, workplace, manual_incidence, legal_entity */
		type?: Array<string>;
		/** filter `employee updates` that started **later** the given param. */
		starts_on?: string;
		/** filter `employee updates` that started **before** the given param. */
		ends_on?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'supplements.create': {
		/** Supplement amount in cents */
		amount_in_cents: number;
		/** The employee id of the suplement */
		employee_id: string;
		/** Supplement effective on date following the format YYYY-MM-DD */
		effective_on: string;
		/** Supplement contract taxonomy id */
		contracts_taxonomy_id: string;
		/** Supplement contract compensation id */
		contracts_compensation_id?: string;
		/** Supplement payroll policy period id */
		payroll_policy_period_id: string;
		/** Supplement unit */
		unit?: string;
		/** Supplement worked days */
		worked_days?: number;
	};
	'supplements.delete': {
		id: string;
	};
	'supplements.get': {
		/** ids */
		id: string;
	};
	'supplements.list': {
		/** Valid date following the format YYYY-MM-DD */
		from?: string;
		/** Valid date following the format YYYY-MM-DD */
		to?: string;
		/** The employee ids to retrieve */
		employee_ids?: Array<string>;
		/** The policy period ids to retrieve */
		policy_period_ids: Array<string>;
		/** The compensation id to retrieve */
		compensation_id?: string;
		/** ids */
		ids?: Array<string>;
		/** The legal entities id to retrieve */
		legal_entity_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'supplements.update': {
		/** The supplement id */
		id: string;
		/** The employee id of the supplement */
		employee_id?: string;
		/** The supplement contract compensation id */
		contracts_compensation_id?: string;
		/** The supplement contract taxonomy id */
		contracts_taxonomy_id?: string;
		/** Supplement amount in cents */
		amount_in_cents?: number;
		/** Supplement effective on date following the format YYYY-MM-DD */
		effective_on?: string;
		/** Supplement unit */
		unit?: string;
		/** Supplement payroll policy period id */
		payroll_policy_period_id?: string;
	};
	'syncRuns.create': {
		/** Identifier of the company the sync run belongs to. Optional: defaults to the company the credential is scoped to. */
		company_id?: string;
		/** UUID of the marketplace integration to create a sync run for. Optional: defaults to the integration the OAuth credential belongs to. Sending a different one is rejected. */
		marketplace_integration_uuid?: string;
	};
	'syncRuns.get': {
		/** identifier of sync run */
		id: string;
	};
	'syncRuns.list': {
		/** identifier of sync run */
		ids?: Array<string>;
		/** UUID of the marketplace integration to filter sync runs by. */
		marketplace_integration_uuid: string;
		/** Filter sync runs by their creation timestamp (`created_at`), on or after this timestamp (inclusive). */
		created_at_gteq: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'syncableStates.get': {
		/** Filter syncable states by their identifiers */
		id: string;
	};
	'syncableStates.list': {
		/** Filter syncable states by their identifiers */
		ids?: Array<string>;
		/** Filter syncable states by the identifiers of the linked API resource, identified by the resource_syncable_type field */
		syncable_ids?: Array<string>;
		/** The resource of the linked records, in "namespace/resource" form. Required when filtering by syncable_ids. */
		resource_syncable_type?: string;
		/** Filter syncable states by the UUID of the marketplace integration */
		integration_uuid?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'syncableSyncRuns.bulkUpsert': {
		/** Identifier of the sync run the reported items belong to */
		sync_run_id: string;
		/** Outcome of each item the external system discovered/processed for this run. Rows are matched by (sync_run_id, external_identifier, syncable_type). */
		items: Array<{
			/** Identifier of the item in the external system */
			external_identifier: string;
			/** The Factorial resource type this item maps to. Same values returned by GET /syncable_items. */
			syncable_type:
				| 'compensations/compensation'
				| 'expenses/expense'
				| 'employee_updates/contract_change'
				| 'employee_updates/leave'
				| 'employee_updates/new_hire'
				| 'employee_updates/personal_change_id'
				| 'employee_updates/personal_change_name'
				| 'employee_updates/personal_change_irpf'
				| 'employee_updates/personal_change_bank'
				| 'employee_updates/personal_change_gender'
				| 'employee_updates/personal_change_health_insurance'
				| 'employee_updates/personal_change_address'
				| 'employee_updates/personal_change_residence'
				| 'employee_updates/personal_change_workplace'
				| 'employee_updates/personal_change_nationality'
				| 'employee_updates/personal_change_email'
				| 'employee_updates/personal_change_phone_number'
				| 'employee_updates/personal_change_permits_and_certificates'
				| 'employee_updates/personal_change_taxes_and_deductions'
				| 'employee_updates/personal_change_work_activity'
				| 'employee_updates/personal_change_birth_name'
				| 'employee_updates/personal_change_academic_title'
				| 'employee_updates/personal_change_country_of_birth'
				| 'employee_updates/personal_change_place_of_birth'
				| 'employee_updates/termination'
				| 'employee_updates/worked_time'
				| 'finance/vendor';
			/** Outcome of processing the item */
			status: 'running' | 'success' | 'failed' | 'invalid';
			/** The Factorial record this item resolved to (link). Only fills a missing link; re-linking to a different record is rejected. */
			syncable_id?: string;
			/** Error or validation messages for failed rows */
			error_messages?: Record<string, FactorialJsonValue>;
		}>;
	};
	'syncableSyncRuns.get': {
		/** Filter syncable sync runs by their identifiers */
		id: string;
	};
	'syncableSyncRuns.list': {
		/** Filter syncable sync runs by their identifiers */
		ids?: Array<string>;
		/** Filter syncable sync runs by the sync runs they belong to */
		sync_run_ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'syncableSyncRuns.update': {
		/** Identifier of the syncable sync run */
		id: string;
		/** Status of the syncable sync run */
		status: 'success' | 'failed' | 'invalid';
		/** Error or validation messages of the syncable sync run */
		error_messages?: Record<string, FactorialJsonValue>;
	};
	'targetManagers.get': {
		id: string;
	};
	'targetManagers.list': {
		ids?: Array<string>;
		/** Review process ID (only one ID is allowed) */
		performance_review_process_ids: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'taskFiles.delete': {
		/** identifier of the file */
		id: string;
	};
	'taskFiles.get': {
		/** identifiers of the files */
		id: string;
	};
	'taskFiles.list': {
		/** identifier of the task */
		task_id: string;
		/** identifiers of the files */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'tasks.bulkCreate': {
		/** name of the task. */
		name: string;
		/** description of the task */
		content?: string;
		/** expiration date of the task. */
		due_on?: string;
		/** Employees assigned to the task, assignee_id references to access_id. */
		assignee_ids?: Array<string>;
		/** employee that will be set as the author of the tasks. Only taken into account when authenticating with an API key, requests performed on behalf of a user always use that user as the author. When omitted, the tasks are authored by the first active employee of the company. */
		author_employee_id?: string;
		/** status of the task (todo | in_progress | done | discarded). */
		status: 'todo' | 'in_progress' | 'done' | 'discarded';
	};
	'tasks.bulkDelete': {
		/** a list of task ids. */
		ids: Array<string>;
	};
	'tasks.bulkUpdate': {
		/** a list of tasks to update. */
		tasks: Array<{
			id: string;
			name?: string;
			content?: string;
			starts_on?: string;
			due_on?: string;
			assignee_ids?: Array<string>;
			identifier?:
				| 'single'
				| 'workflow'
				| 'project'
				| 'shared_and_single'
				| 'inbox';
			status?: 'todo' | 'in_progress' | 'done' | 'discarded';
		}>;
	};
	'tasks.copy': {
		/** id of the task. */
		id: string;
		/** name of the task */
		name?: string;
	};
	'tasks.create': {
		/** name of the task. */
		name: string;
		/** description of the task */
		content?: string;
		/** expiration date of the task. */
		due_on?: string;
		/** Employees assigned to the task, assignee_id references to access_id. */
		assignee_ids?: Array<string>;
		/** employee that will be set as the author of the task. Only taken into account when authenticating with an API key, requests performed on behalf of a user always use that user as the author. When omitted, the task is authored by the first active employee of the company. */
		author_employee_id?: string;
		/** status of the task (todo | in_progress | done | discarded). */
		status: 'todo' | 'in_progress' | 'done' | 'discarded';
	};
	'tasks.createComment': {
		content: string;
		author_id: string;
		resource_id: string;
		company_id: string;
		mentioned_access_ids?: Array<string>;
	};
	'tasks.delete': {
		/** id of the task. */
		id: string;
	};
	'tasks.get': {
		/** retrieve only the tasks that match the IDs passed in the request. */
		id: string;
	};
	'tasks.list': {
		/** retrieve only the tasks that match the IDs passed in the request. */
		ids?: Array<string>;
		/** retrieve the tasks that have a company_id associated */
		company_id?: string;
		/** retrieve the tasks that have an assignee_id associated, assignee_id references to access_id. */
		assignee_id?: string;
		/** filter by tasks that have a due date. */
		due_on?: string;
		/** filter by tasks that have expired or are still due. */
		already_due?: boolean;
		/** filter by tasks that with an especific status (todo | in_progress | done | discarded). */
		task_status?: 'todo' | 'in_progress' | 'done' | 'discarded';
		/** retrieve tasks where the user is affectee or assignee */
		involvee_id?: string;
		/** filter by tasks that have a specific category */
		category?:
			| 'benefits'
			| 'complaints'
			| 'compensation'
			| 'documents'
			| 'engagement'
			| 'finance'
			| 'organization'
			| 'performance'
			| 'policies'
			| 'recruitment'
			| 'software'
			| 'spending'
			| 'surveys'
			| 'timeoff'
			| 'time_planning'
			| 'time_tracking'
			| 'training';
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'tasks.update': {
		/** id of a task. */
		id: string;
		/** name of task. */
		name?: string;
		/** description of the task. */
		content?: string;
		/** expiration date of the task. */
		due_on?: string;
		/** employees assigned to the task, assignee_id references to access_id. */
		assignee_ids?: Array<string>;
		/** status of the task (todo | in_progress | done | discarded). */
		status?: 'todo' | 'in_progress' | 'done' | 'discarded';
	};
	'taxRates.create': {
		/** An optional text describing the tax rate's purpose or context. */
		description?: string;
		/** Specifies the numerical percentage for the tax rate between -1 and 1. */
		rate?: number;
		/** The identifier of the related TaxType record. */
		tax_type_id?: string;
		/** The external id of the tax rate. */
		external_id?: string;
	};
	'taxRates.get': {
		/** List of TaxRate IDs to filter. */
		id: string;
	};
	'taxRates.list': {
		/** List of TaxRate IDs to filter. */
		ids?: Array<string>;
		/** List of TaxType IDs to filter TaxRate records. */
		tax_type_ids?: Array<string>;
		/** Start date for filtering TaxRate records based on their last update. */
		updated_from?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'taxRates.update': {
		/** The id of the tax rate. */
		id: string;
		/** An optional text describing the tax rate's purpose or context. */
		description?: string;
	};
	'taxTypes.create': {
		/** The name assigned to the tax type. */
		name: string;
		/** The tax category used to distinguish different tax kinds. */
		type: 'vat' | 'personal_income';
		/** The country code where this tax type applies. */
		country_code?: string;
		/** The external id of the tax type. */
		external_id?: string;
	};
	'taxTypes.get': {
		/** List of TaxType IDs to filter. */
		id: string;
	};
	'taxTypes.list': {
		/** List of TaxType IDs to filter. */
		ids?: Array<string>;
		/** Filters TaxTypes by a specified country code or includes those without any country code if set to nil. */
		country_code?: string;
		/** Filters TaxTypes by a type (vat, personal_income). */
		type?: 'vat' | 'personal_income';
		/** Start date for filtering TaxType records based on their last update. */
		updated_from?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'taxTypes.update': {
		/** The id of the tax type. */
		id: string;
		/** The name assigned to the tax type. */
		name?: string;
		/** The tax category used to distinguish different tax kinds. */
		type: 'vat' | 'personal_income';
		/** The country code where this tax type applies. */
		country_code?: string;
	};
	'taxonomies.get': {
		id: string;
	};
	'taxonomies.list': {
		ids?: Array<string>;
		legal_entity_ids?: Array<string>;
		legal_entity_id?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'teams.create': {
		/** Name of the team. */
		name: string;
		/** Description of the team */
		description?: string;
		/** ID of the parent team to nest the new team under (omit or null for a root team). Requires the nested teams feature and permission to manage the parent team; the hierarchy is capped at 4 levels. */
		parent_team_id?: string;
	};
	'teams.delete': {
		/** id of the team */
		id: string;
	};
	'teams.get': {
		/** Return only the teams with these ids. */
		id: string;
	};
	'teams.list': {
		/** Return only the teams with these ids. */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'teams.move': {
		/** ID of the team to move */
		id: string;
		/** ID of the new parent team (required); null moves the team to the root of the hierarchy. */
		destination_parent_team_id?: string;
	};
	'teams.update': {
		/** id of the team */
		id: string;
		/** name of the team */
		name?: string;
		/** Description of the team */
		description?: string;
		/** Avatar of the team */
		avatar?: string;
	};
	'terminations.get': {
		/** filter by termination incidence ids. */
		id: string;
	};
	'terminations.list': {
		/** filter by termination incidence ids. */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'timeRecords.bulkDelete': {
		date: string;
		project_worker_id: string;
		subproject_id?: string;
	};
	'timeRecords.bulkProcess': {
		items: Array<{
			time_record_id?: string | number | null;
			attendance_shift_id?: string | number | null;
			project_worker_id?: string | number | null;
			subproject_id?: string | number | null;
			project_task_id?: string;
			/** Imputed minutes for the time record (used when no attendance shift is provided) */
			imputed_minutes?: number;
			/** Reference date for the time record (used when no attendance shift is provided) */
			date?: string;
		}>;
	};
	'timeRecords.create': {
		/** Id of the project worker */
		project_worker_id: string;
		/** Id of the attendance shift */
		attendance_shift_id?: string;
		/** Id of the subproject */
		subproject_id?: string;
		/** Id of the project task assigned to the time record. Refers to project_management/project_tasks endpoint. */
		project_task_id?: string;
		/** Imputed minutes for the time record (used when no attendance shift is provided) */
		imputed_minutes?: number;
		/** Reference date for the time record (used when no attendance shift is provided) */
		date?: string;
	};
	'timeRecords.delete': {
		id: string;
	};
	'timeRecords.get': {
		/** Time record ids to retrieve */
		id: string;
	};
	'timeRecords.list': {
		/** Time record ids to retrieve */
		ids?: Array<string>;
		/** Project worker ids to retrieve */
		project_worker_ids?: Array<string>;
		/** Subproject ids to retrieve */
		subproject_ids?: Array<string>;
		/** Project task ids to retrieve */
		project_task_ids?: Array<string>;
		/** Attendance shift ids to retrieve */
		attendance_shift_ids?: Array<string>;
		/** Employee ids to retrieve */
		employee_ids?: Array<string>;
		/** Month to filter */
		month?: number;
		/** Year to filter */
		year?: number;
		/** Retrieve only the time records created or updated after the date provided. */
		updated_after?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'timeRecords.updateObservations': {
		/** Id of the time record */
		id: string;
		/** Comment for the time record */
		observations?: string;
	};
	'timeRecords.updateProjectWorker': {
		/** Id of the time record */
		id: string;
		/** Id of the project worker */
		project_worker_id: string;
		/** Id of the subproject */
		subproject_id?: string;
		/** Id of the project task assigned to the time record. Refers to project_management/project_tasks endpoint. */
		project_task_id?: string;
	};
	'timeSettingsBreakConfigurations.create': {
		name: string;
		paid: boolean;
	};
	'timeSettingsBreakConfigurations.get': {
		id: string;
	};
	'timeSettingsBreakConfigurations.list': {
		ids?: Array<string>;
		active: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'timeSettingsBreakConfigurations.update': {
		id: string;
		name?: string;
		paid?: boolean;
		archived?: boolean;
	};
	'trainingClasses.create': {
		/** Class name */
		name?: string;
		/** Class description */
		description?: string;
		/** Traning class start date */
		start_date: string;
		/** Traning class end date */
		end_date: string;
		/** Training the class belongs to */
		training_id: string;
		/** Company identifier the class belongs to */
		company_id: string;
		/** access_id associated to the employee that creates the training class, refers to employees/employees endpoint. */
		author_id: string;
		/** Training-related expenses, such as instructor fees, materials, venue, and logistics. */
		cost: string;
		/** Amount of training expenses covered by financial aid or grants for this group. */
		subsidized_cost: string;
		/** General business expenses related to training, such as utilities and administrative fees. */
		indirect_cost: string;
		/** Cost of all employees' time spent on the course. */
		salary_cost: string;
		/** Payment status of the training class. */
		payment_status: 'paid' | 'pending';
	};
	'trainingClasses.delete': {
		/** Identifier of the training class to delete */
		id: string;
	};
	'trainingClasses.get': {
		/** Filter those training classes whose id match with the given. */
		id: string;
	};
	'trainingClasses.list': {
		/** Filter those training classes whose id match with the given. */
		ids?: Array<string>;
		/** Get a specific training class. */
		id?: string;
		/** Get training classes for the specified training. */
		training_id?: string;
		/** This field is used to search in the training class name. */
		search?: string;
		/** Field those classes that start on the given date. */
		start_date?: Array<string>;
		/** Filter those classes that end on the given date. */
		end_date?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'trainingClasses.update': {
		/** Identifier of the training class to update */
		id: string;
		/** Class name */
		name?: string;
		/** Class description */
		description?: string;
		/** Traning class start date */
		start_date?: string;
		/** Traning class end date */
		end_date?: string;
		/** Training-related expenses, such as instructor fees, materials, venue, and logistics. */
		cost: string;
		/** Amount of training expenses covered by financial aid or grants for this group. */
		subsidized_cost: string;
		/** Cost of all employees' time spent on the course. */
		salary_cost: string;
		/** General business expenses related to training, such as utilities and administrative fees. */
		indirect_cost: string;
		/** Payment status of the training class. */
		payment_status: 'paid' | 'pending';
	};
	'trainingMemberships.bulkCreate': {
		/** ids for the accesses to be assigned in a training */
		employee_ids?: Array<string>;
		/** Training id to be assigned */
		training_id: string;
	};
	'trainingMemberships.bulkDestroy': {
		/** IDs of training memberships to delete. When 'all' is true, these IDs are excluded from deletion. */
		ids: Array<string>;
		/** Training ID. Required when 'all' is true to identify which training's memberships to delete. */
		training_id?: string;
		/** When true, deletes all memberships for the given training_id, excluding those in the 'ids' array. */
		all?: boolean;
	};
	'trainingMemberships.get': {
		/** This field is used to filter those trainings memberships whose id match with the given. */
		id: string;
	};
	'trainingMemberships.list': {
		/** This field is used to filter those trainings memberships that belongs to this training. */
		training_id?: string;
		/** This field is used to filter those trainings memberships whose id match with the given. */
		ids?: Array<string>;
		/** This field is used to filter those trainings memberships whose employee name include some of the text written. */
		search?: string;
		/** This field is used to filter those memberships whose employees belongs to this team. */
		team_id?: string;
		/** This field is used to filter those trainings memberships whose attendance status is the given. */
		status?: string;
		/** This field is used to filter those trainings memberships whose employees belongs to this group. */
		class_id?: string;
		/** Get the training memberships by passing the employee id */
		employee_id?: string;
		/** This field is used to filter training memberships by due date. Values can be 'overdue', 'no_due_date', or a number of days (e.g., '7', '30', '90'). */
		due_date: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'trainingMemberships.update': {
		/** Unique identifier for the training membership. Only used to identify the training membership to update. */
		id: string;
		/** The date on which the employee completed the training. */
		training_completed_at?: string;
	};
	'trainings.bulkDelete': {
		ids: Array<string>;
	};
	'trainings.bulkUpdateCatalog': {
		ids: Array<string>;
		catalog: boolean;
	};
	'trainings.create': {
		/** Name of the training */
		name: string;
		/** Code of the training */
		code?: string;
		/** Description of the training */
		description: string;
		/** External provider of the training */
		external_provider?: string;
		/** External training */
		external: boolean;
		/** List of ids of training categories */
		category_ids?: Array<string>;
		/** Competency ids of the training */
		competency_ids?: Array<string>;
		/** The person that creates the training */
		author_id?: string;
		/** Employee identifier associated with the training */
		employee_id?: string;
		cost?: number;
		subsidized_cost?: number;
		cost_decimal?: string;
		subsidized_cost_decimal?: string;
		/** Year of the training */
		year: number;
		/** Company identifier of the training */
		company_id?: string;
		/** Attachments of the training */
		attachments: Array<{
			author_id: string;
			file: string;
			visibility: boolean;
			title?: string;
		}>;
		/** The training validity period in years */
		valid_for?: number;
		/** Objectives of the course */
		objectives?: string;
		/** The total duration in hours and minutes of the course */
		total_duration?: number;
		/** This field is used to define if the training is mandatory or not */
		is_mandatory?: boolean;
	};
	'trainings.delete': {
		id: string;
	};
	'trainings.get': {
		/** This field is used to get a specific training. */
		id: string;
	};
	'trainings.list': {
		/** This field is used to get a specific training. */
		id?: string;
		/** This field is used to filter those trainings whose id match with the given. */
		ids?: Array<string>;
		/** @deprecated */
		access_id?: string;
		/** This field is used to search in the training name, training description or training category. */
		search?: string;
		/** This field is used to filter those trainings whose status is the same as the one we pass. */
		status?: string;
		/** This field is used to filter those trainings whose are visible in the catalog. */
		catalog?: boolean;
		/** This field is used to filter those trainings whose attendance status is different from not assigned. */
		only_assigned?: boolean;
		/** This field is used to filter those trainings whose members have the course expired (if 'true') or not (if 'false'). */
		with_expired_memberships?: boolean;
		/** Fills the information of the field 'number_of_expired_participants' if 'true' */
		return_expired_memberships?: boolean;
		/** This field is used to filter by mandatory or non-mandatory trainings if provided */
		is_mandatory?: boolean;
		/** This field is used to filter those trainings whose have current training classes if 'true' */
		with_current_training_classes?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'trainings.update': {
		id: string;
		name: string;
		code?: string;
		description: string;
		external_provider?: string;
		external: boolean;
		category_ids?: Array<string>;
		competency_ids?: Array<string>;
		cost?: number;
		subsidized_cost?: number;
		cost_decimal?: string;
		subsidized_cost_decimal?: string;
		year: number;
		valid_for?: number;
	};
	'trainings.updateStatus': {
		id: string;
		status: string;
		notify: boolean;
	};
	'trainingsCategories.create': {
		name: string;
		company_id: string;
	};
	'trainingsCategories.delete': {
		id: string;
	};
	'trainingsCategories.get': {
		id: string;
	};
	'trainingsCategories.list': {
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'transactions.get': {
		/** An array of transaction IDs to filter by. */
		id: string;
	};
	'transactions.list': {
		/** An array of transaction IDs to filter by. */
		ids?: Array<string>;
		/** An array of Factorial Banking Bank Account IDs to filter by. */
		bank_account_ids?: Array<string>;
		/** An array of Factorial Card Payment IDs to filter by. */
		card_payment_ids?: Array<string>;
		/** Date from which the transactions should be fetched. */
		from?: string;
		/** Date until which the transactions should be fetched. */
		to?: string;
		/** Filter transactions updated from a specific date. */
		updated_from?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'treeNodes.list': {
		/** List of Job Catalog node UUIDs to fetch. Must reference nodes of a single type. */
		uuids?: Array<string>;
		/** Node type scope for the query. Required with IDs, ancestor filters, or name search. Accepted values: jobcatalog_treelevel, jobcatalog_treefunction, jobcatalog_treerole, jobcatalog_treefamily. */
		node_type:
			| 'jobcatalog_treeroot'
			| 'jobcatalog_treefamily'
			| 'jobcatalog_treefunction'
			| 'jobcatalog_treerole'
			| 'jobcatalog_treelevel';
		/** Return nodes that descend from any of these ancestor UUIDs (single node type only). */
		ancestor_uuids?: Array<string>;
		/** When true, includes each node's ordered ancestor path up to the root. */
		include_full_path?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'types.get': {
		/** An array of procurement type IDs to filter by. */
		id: string;
	};
	'types.list': {
		/** An array of procurement type IDs to filter by. */
		ids?: Array<string>;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'values.create': {
		/** Custom Fields identifier */
		field_id: string;
		/** Type of the object that the custom field is attached to: 'Document' | 'Employee' | 'Contracts::ContractVersion' | 'CustomResources::Value' */
		valuable_type: string;
		/** Identifier of the object that the custom field is attached to */
		valuable_id: string;
		/** Custom Fields value */
		value: string;
	};
	'values.get': {
		/** Custom field value identifiers to filter by */
		id: string;
	};
	'values.list': {
		/** Employee identifiers to filter custom field values by */
		employee_ids?: Array<string>;
		/** Custom field to filter by identifier */
		identifiers?: Array<string>;
		/** Custom field value identifiers to filter by */
		ids?: Array<string>;
		/** Identifier of the instance that the custom field value is attached to */
		instance_id?: string;
		/** Custom field value to filter by */
		value?: string;
		/** Custom field slug to filter by */
		slug?: string;
		/** Custom field identifier to filter by */
		field_id?: string;
		/** Filter values updated on or after this date (ISO 8601 format). */
		updated_at_gteq?: string;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'values.update': {
		id: string;
		value?: string;
	};
	'webhookSubscriptions.create': {
		/** Type of the webhook subscription */
		subscription_type:
			| 'api_public/webhook_subscription/create'
			| 'api_public/webhook_subscription/delete'
			| 'api_public/webhook_subscription/update'
			| 'ats/application/apply'
			| 'ats/application/create'
			| 'ats/application/create_from_employee'
			| 'ats/application/delete'
			| 'ats/application/update'
			| 'ats/candidate/create'
			| 'ats/candidate/delete'
			| 'ats/candidate/update'
			| 'ats/evaluation_form/save_as_template'
			| 'ats/job_posting/create'
			| 'ats/job_posting/delete'
			| 'ats/job_posting/duplicate'
			| 'ats/job_posting/update'
			| 'attendance/shift/autofill'
			| 'attendance/shift/break_end'
			| 'attendance/shift/break_start'
			| 'attendance/shift/clock_in'
			| 'attendance/shift/clock_out'
			| 'attendance/shift/create'
			| 'attendance/shift/delete'
			| 'attendance/shift/toggle_clock'
			| 'attendance/shift/update'
			| 'banking/bank_account_number/upsert'
			| 'bookkeepers_management/incidence/update'
			| 'companies/legal_entity/create'
			| 'contracts/contract_version/create'
			| 'contracts/contract_version/delete'
			| 'contracts/contract_version/update'
			| 'contracts/contract_version_request/approve'
			| 'contracts/contract_version_request/create_promote_request'
			| 'contracts/contract_version_request/delete'
			| 'contracts/contract_version_request/reject'
			| 'custom_resources/schema/create'
			| 'documents/document/bulk_create'
			| 'documents/document/create'
			| 'documents/document/delete'
			| 'documents/document/move_to_trash_bin'
			| 'documents/document/restore_from_trash_bin'
			| 'documents/document/update'
			| 'documents/folder/create'
			| 'documents/folder/update'
			| 'employees/employee/create_with_contract'
			| 'employees/employee/invite'
			| 'employees/employee/set_regular_access_start_date'
			| 'employees/employee/terminate'
			| 'employees/employee/unterminate'
			| 'employees/employee/update'
			| 'expenses/expensable/bulk_set_to_paid'
			| 'expenses/expensable/update_reimbursable_amount'
			| 'finance/cost_center/create'
			| 'finance/cost_center/delete'
			| 'finance/cost_center/edit'
			| 'locations/location/create'
			| 'locations/location/delete'
			| 'locations/location/update'
			| 'payroll/policy_period/change_status'
			| 'payroll/supplement/create'
			| 'payroll/supplement/delete'
			| 'payroll/supplement/update'
			| 'payroll_integrations_base/code/create'
			| 'payroll_integrations_base/code/delete'
			| 'payroll_integrations_base/code/update'
			| 'performance/review_process/create'
			| 'performance/review_process/create_from_template'
			| 'performance/review_process/delete'
			| 'performance/review_process/duplicate'
			| 'performance/review_process/remind_in_bulk'
			| 'performance/review_process/remove_schedule'
			| 'performance/review_process/reopen'
			| 'performance/review_process/schedule'
			| 'performance/review_process/start'
			| 'performance/review_process/stop'
			| 'performance/review_process/toggle_archive'
			| 'performance/review_process/update_agreements_configuration'
			| 'performance/review_process/update_basic_info'
			| 'performance/review_process/update_competencies_assessments_configuration'
			| 'performance/review_process/update_deadline'
			| 'performance/review_process/update_employee_score_configuration'
			| 'performance/review_process/update_reviewer_strategies'
			| 'performance/review_process/update_schedule'
			| 'performance/review_process/update_target_strategy'
			| 'project_management/time_record/create'
			| 'project_management/time_record/delete'
			| 'project_management/time_record/update_imputed_minutes'
			| 'project_management/time_record/update_observations'
			| 'project_management/time_record/update_project_worker'
			| 'shift_management/shift/bulk_create'
			| 'shift_management/shift/bulk_delete'
			| 'shift_management/shift/create'
			| 'shift_management/shift/delete'
			| 'tasks/task/bulk_create'
			| 'tasks/task/bulk_delete'
			| 'tasks/task/bulk_update'
			| 'tasks/task/copy'
			| 'tasks/task/create'
			| 'tasks/task/create_comment'
			| 'tasks/task/delete'
			| 'tasks/task/update'
			| 'teams/membership/bulk_upsert'
			| 'teams/membership/create'
			| 'teams/membership/delete'
			| 'teams/membership/move'
			| 'teams/membership/update'
			| 'teams/team/create'
			| 'teams/team/delete'
			| 'teams/team/move'
			| 'teams/team/project'
			| 'teams/team/update'
			| 'timeoff/blocked_period/create'
			| 'timeoff/blocked_period/delete'
			| 'timeoff/blocked_period/update'
			| 'timeoff/leave/approve'
			| 'timeoff/leave/bulk_delete'
			| 'timeoff/leave/create'
			| 'timeoff/leave/delete'
			| 'timeoff/leave/reject'
			| 'timeoff/leave/update'
			| 'timeoff/leave_type/create'
			| 'timeoff/leave_type/update'
			| 'timeoff/policy/create'
			| 'timeoff/policy/delete'
			| 'timeoff/policy/update'
			| 'trainings/category/create'
			| 'trainings/category/delete'
			| 'trainings/category/update'
			| 'trainings/training/bulk_delete'
			| 'trainings/training/bulk_update_catalog'
			| 'trainings/training/create'
			| 'trainings/training/delete'
			| 'trainings/training/update'
			| 'trainings/training/update_status'
			| 'work_schedule/schedule/create'
			| 'work_schedule/schedule/toggle_archive'
			| 'work_schedule/schedule/update';
		/** URL where the webhook payload will be sent */
		target_url: string;
		/** Name of the webhook subscription */
		name?: string;
		/** Company identifier of the webhook subscription */
		company_id: string;
		/** Boolean to enable/disable the subscription */
		enabled?: boolean;
		/** API version of the webhook subscription that determines the schema of the payload */
		api_version?:
			| '2025-10-01'
			| '2026-01-01'
			| '2026-04-01'
			| '2026-07-01'
			| '2026-10-01';
	};
	'webhookSubscriptions.delete': {
		id: string;
	};
	'webhookSubscriptions.get': {
		/** Identifier of the webhook subscription */
		id: string;
	};
	'webhookSubscriptions.list': {
		/** Identifier of the webhook subscription */
		id?: string;
		/** Company identifier of the webhook subscription */
		company_id?: string;
		/** Type of the webhook subscription */
		type?: string;
		/** List only enabled webhook subscriptions */
		enabled?: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'webhookSubscriptions.update': {
		/** Identifier of the webhook subscription */
		id: string;
		/** URL where the webhook payload will be sent */
		target_url?: string;
		/** Type of the webhook subscription */
		subscription_type?:
			| 'api_public/webhook_subscription/create'
			| 'api_public/webhook_subscription/delete'
			| 'api_public/webhook_subscription/update'
			| 'ats/application/apply'
			| 'ats/application/create'
			| 'ats/application/create_from_employee'
			| 'ats/application/delete'
			| 'ats/application/update'
			| 'ats/candidate/create'
			| 'ats/candidate/delete'
			| 'ats/candidate/update'
			| 'ats/evaluation_form/save_as_template'
			| 'ats/job_posting/create'
			| 'ats/job_posting/delete'
			| 'ats/job_posting/duplicate'
			| 'ats/job_posting/update'
			| 'attendance/shift/autofill'
			| 'attendance/shift/break_end'
			| 'attendance/shift/break_start'
			| 'attendance/shift/clock_in'
			| 'attendance/shift/clock_out'
			| 'attendance/shift/create'
			| 'attendance/shift/delete'
			| 'attendance/shift/toggle_clock'
			| 'attendance/shift/update'
			| 'banking/bank_account_number/upsert'
			| 'bookkeepers_management/incidence/update'
			| 'companies/legal_entity/create'
			| 'contracts/contract_version/create'
			| 'contracts/contract_version/delete'
			| 'contracts/contract_version/update'
			| 'contracts/contract_version_request/approve'
			| 'contracts/contract_version_request/create_promote_request'
			| 'contracts/contract_version_request/delete'
			| 'contracts/contract_version_request/reject'
			| 'custom_resources/schema/create'
			| 'documents/document/bulk_create'
			| 'documents/document/create'
			| 'documents/document/delete'
			| 'documents/document/move_to_trash_bin'
			| 'documents/document/restore_from_trash_bin'
			| 'documents/document/update'
			| 'documents/folder/create'
			| 'documents/folder/update'
			| 'employees/employee/create_with_contract'
			| 'employees/employee/invite'
			| 'employees/employee/set_regular_access_start_date'
			| 'employees/employee/terminate'
			| 'employees/employee/unterminate'
			| 'employees/employee/update'
			| 'expenses/expensable/bulk_set_to_paid'
			| 'expenses/expensable/update_reimbursable_amount'
			| 'finance/cost_center/create'
			| 'finance/cost_center/delete'
			| 'finance/cost_center/edit'
			| 'locations/location/create'
			| 'locations/location/delete'
			| 'locations/location/update'
			| 'payroll/policy_period/change_status'
			| 'payroll/supplement/create'
			| 'payroll/supplement/delete'
			| 'payroll/supplement/update'
			| 'payroll_integrations_base/code/create'
			| 'payroll_integrations_base/code/delete'
			| 'payroll_integrations_base/code/update'
			| 'performance/review_process/create'
			| 'performance/review_process/create_from_template'
			| 'performance/review_process/delete'
			| 'performance/review_process/duplicate'
			| 'performance/review_process/remind_in_bulk'
			| 'performance/review_process/remove_schedule'
			| 'performance/review_process/reopen'
			| 'performance/review_process/schedule'
			| 'performance/review_process/start'
			| 'performance/review_process/stop'
			| 'performance/review_process/toggle_archive'
			| 'performance/review_process/update_agreements_configuration'
			| 'performance/review_process/update_basic_info'
			| 'performance/review_process/update_competencies_assessments_configuration'
			| 'performance/review_process/update_deadline'
			| 'performance/review_process/update_employee_score_configuration'
			| 'performance/review_process/update_reviewer_strategies'
			| 'performance/review_process/update_schedule'
			| 'performance/review_process/update_target_strategy'
			| 'project_management/time_record/create'
			| 'project_management/time_record/delete'
			| 'project_management/time_record/update_imputed_minutes'
			| 'project_management/time_record/update_observations'
			| 'project_management/time_record/update_project_worker'
			| 'shift_management/shift/bulk_create'
			| 'shift_management/shift/bulk_delete'
			| 'shift_management/shift/create'
			| 'shift_management/shift/delete'
			| 'tasks/task/bulk_create'
			| 'tasks/task/bulk_delete'
			| 'tasks/task/bulk_update'
			| 'tasks/task/copy'
			| 'tasks/task/create'
			| 'tasks/task/create_comment'
			| 'tasks/task/delete'
			| 'tasks/task/update'
			| 'teams/membership/bulk_upsert'
			| 'teams/membership/create'
			| 'teams/membership/delete'
			| 'teams/membership/move'
			| 'teams/membership/update'
			| 'teams/team/create'
			| 'teams/team/delete'
			| 'teams/team/move'
			| 'teams/team/project'
			| 'teams/team/update'
			| 'timeoff/blocked_period/create'
			| 'timeoff/blocked_period/delete'
			| 'timeoff/blocked_period/update'
			| 'timeoff/leave/approve'
			| 'timeoff/leave/bulk_delete'
			| 'timeoff/leave/create'
			| 'timeoff/leave/delete'
			| 'timeoff/leave/reject'
			| 'timeoff/leave/update'
			| 'timeoff/leave_type/create'
			| 'timeoff/leave_type/update'
			| 'timeoff/policy/create'
			| 'timeoff/policy/delete'
			| 'timeoff/policy/update'
			| 'trainings/category/create'
			| 'trainings/category/delete'
			| 'trainings/category/update'
			| 'trainings/training/bulk_delete'
			| 'trainings/training/bulk_update_catalog'
			| 'trainings/training/create'
			| 'trainings/training/delete'
			| 'trainings/training/update'
			| 'trainings/training/update_status'
			| 'work_schedule/schedule/create'
			| 'work_schedule/schedule/toggle_archive'
			| 'work_schedule/schedule/update';
		/** Name of the webhook subscription */
		name?: string;
		/** Boolean to enable/disable the subscription */
		enabled?: boolean;
		/** API version of the webhook subscription that determines the schema of the payload */
		api_version?:
			| '2025-10-01'
			| '2026-01-01'
			| '2026-04-01'
			| '2026-07-01'
			| '2026-10-01';
	};
	'workAreas.archive': {
		id: string;
	};
	'workAreas.create': {
		name: string;
		location_id: string;
	};
	'workAreas.get': {
		id: string;
	};
	'workAreas.list': {
		ids?: Array<string>;
		location_ids?: Array<string>;
		only_non_archived: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
	'workAreas.unarchive': {
		id: string;
	};
	'workAreas.update': {
		id: string;
		name: string;
	};
	'workedTimes.get': {
		/** Composite worked time id combining the employee_id and date, formatted as <employee_id>_<YYYY-MM-DD>. */
		id: string;
	};
	'workedTimes.list': {
		/** Composite worked time id combining the employee_id and date, formatted as <employee_id>_<YYYY-MM-DD>. */
		ids?: Array<string>;
		/** Start of the date range to fetch worked times for (inclusive). Required together with end_on. */
		start_on?: string;
		/** End of the date range to fetch worked times for (inclusive). Required together with start_on. */
		end_on?: string;
		/** Employee IDs to filter the date-range query by. When omitted, all attendable employees are returned. */
		employee_ids?: Array<string>;
		/** Whether to include the time range category on each worked time block. */
		include_time_range_category: boolean;
		/** Whether to include employees excluded from attendance (attendable=false) in the result. Forced to true when filtering by a single employee, so their historical worked time is returned even if they are no longer attendable. */
		include_non_attendable_employees: boolean;
		/** Maximum records per page. */
		limit?: number;
		/** Forward cursor from the preceding response. */
		after_id?: string;
		/** Backward cursor from the following response. */
		before_id?: string;
	};
};

export type FactorialOperationOutputs = {
	'absences.get':
		| FactorialEmployeeUpdatesAbsence
		| { ok: true; status: number; body?: unknown };
	'absences.list':
		| {
				data?: Array<FactorialEmployeeUpdatesAbsence> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'accountingSettings.get':
		| FactorialFinanceAccountingSetting
		| { ok: true; status: number; body?: unknown };
	'accountingSettings.list':
		| {
				data?: Array<FactorialFinanceAccountingSetting> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'accountingSettings.upsert':
		| FactorialFinanceAccountingSetting
		| { ok: true; status: number; body?: unknown };
	'accounts.create':
		| FactorialFinanceAccount
		| { ok: true; status: number; body?: unknown };
	'accounts.get':
		| FactorialFinanceAccount
		| { ok: true; status: number; body?: unknown };
	'accounts.list':
		| {
				data?: Array<FactorialFinanceAccount> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'accounts.update':
		| FactorialFinanceAccount
		| { ok: true; status: number; body?: unknown };
	'additionalCompensations.create':
		| FactorialCompensationsAdditionalCompensation
		| { ok: true; status: number; body?: unknown };
	'additionalCompensations.delete':
		| FactorialCompensationsAdditionalCompensation
		| { ok: true; status: number; body?: unknown };
	'additionalCompensations.get':
		| FactorialCompensationsAdditionalCompensation
		| { ok: true; status: number; body?: unknown };
	'additionalCompensations.list':
		| {
				data?: Array<FactorialCompensationsAdditionalCompensation> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'additionalCompensations.update':
		| FactorialCompensationsAdditionalCompensation
		| { ok: true; status: number; body?: unknown };
	'agreements.bulkInitiate':
		| Array<FactorialPerformanceAgreement>
		| { ok: true; status: number; body?: unknown };
	'agreements.get':
		| FactorialPerformanceAgreement
		| { ok: true; status: number; body?: unknown };
	'agreements.initiate':
		| FactorialPerformanceAgreement
		| { ok: true; status: number; body?: unknown };
	'agreements.list':
		| {
				data?: Array<FactorialPerformanceAgreement> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'allowanceIncidences.create':
		| FactorialTimeoffAllowanceIncidence
		| { ok: true; status: number; body?: unknown };
	'allowanceIncidences.delete':
		| FactorialTimeoffAllowanceIncidence
		| { ok: true; status: number; body?: unknown };
	'allowanceIncidences.get':
		| FactorialTimeoffAllowanceIncidence
		| { ok: true; status: number; body?: unknown };
	'allowanceIncidences.list':
		| {
				data?: Array<FactorialTimeoffAllowanceIncidence> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'allowanceIncidences.update':
		| FactorialTimeoffAllowanceIncidence
		| { ok: true; status: number; body?: unknown };
	'allowanceStats.get':
		| FactorialTimeoffAllowanceStatsNew
		| { ok: true; status: number; body?: unknown };
	'allowanceStats.list':
		| {
				data?: Array<FactorialTimeoffAllowanceStatsNew> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'allowances.create':
		| FactorialTimeoffAllowance
		| { ok: true; status: number; body?: unknown };
	'allowances.delete':
		| FactorialTimeoffAllowance
		| { ok: true; status: number; body?: unknown };
	'allowances.deleteWithAltAllowance':
		| FactorialTimeoffAllowance
		| { ok: true; status: number; body?: unknown };
	'allowances.get':
		| FactorialTimeoffAllowance
		| { ok: true; status: number; body?: unknown };
	'allowances.list':
		| {
				data?: Array<FactorialTimeoffAllowance> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'allowances.update':
		| FactorialTimeoffAllowance
		| { ok: true; status: number; body?: unknown };
	'answers.create':
		| FactorialAtsAnswer
		| { ok: true; status: number; body?: unknown };
	'answers.get':
		| FactorialAtsAnswer
		| { ok: true; status: number; body?: unknown };
	'answers.list':
		| {
				data?: Array<FactorialAtsAnswer> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'applicationPhases.get':
		| FactorialAtsApplicationPhase
		| { ok: true; status: number; body?: unknown };
	'applicationPhases.list':
		| {
				data?: Array<FactorialAtsApplicationPhase> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'applications.apply':
		| FactorialAtsApplication
		| { ok: true; status: number; body?: unknown };
	'applications.create':
		| FactorialAtsApplication
		| { ok: true; status: number; body?: unknown };
	'applications.delete':
		| FactorialAtsApplication
		| { ok: true; status: number; body?: unknown };
	'applications.get':
		| FactorialAtsApplication
		| { ok: true; status: number; body?: unknown };
	'applications.list':
		| {
				data?: Array<FactorialAtsApplication> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'applications.moveToPhase':
		| FactorialAtsApplication
		| { ok: true; status: number; body?: unknown };
	'applications.update':
		| FactorialAtsApplication
		| { ok: true; status: number; body?: unknown };
	'assetCategories.get':
		| FactorialItManagementAssetCategory
		| { ok: true; status: number; body?: unknown };
	'assetCategories.list':
		| {
				data?: Array<FactorialItManagementAssetCategory> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'bankAccounts.createManual':
		| FactorialBankingBankAccount
		| { ok: true; status: number; body?: unknown };
	'bankAccounts.get':
		| FactorialBankingBankAccount
		| { ok: true; status: number; body?: unknown };
	'bankAccounts.list':
		| {
				data?: Array<FactorialBankingBankAccount> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'blockedPeriods.create':
		| FactorialTimeoffBlockedPeriodsPolicy
		| { ok: true; status: number; body?: unknown };
	'blockedPeriods.delete':
		| FactorialTimeoffBlockedPeriodsPolicy
		| { ok: true; status: number; body?: unknown };
	'blockedPeriods.get':
		| FactorialTimeoffBlockedPeriodsPolicy
		| { ok: true; status: number; body?: unknown };
	'blockedPeriods.list':
		| {
				data?: Array<FactorialTimeoffBlockedPeriodsPolicy> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'blockedPeriods.update':
		| FactorialTimeoffBlockedPeriodsPolicy
		| { ok: true; status: number; body?: unknown };
	'breakConfigurations.create':
		| FactorialAttendanceBreakConfiguration
		| { ok: true; status: number; body?: unknown };
	'breakConfigurations.get':
		| FactorialAttendanceBreakConfiguration
		| { ok: true; status: number; body?: unknown };
	'breakConfigurations.list':
		| {
				data?: Array<FactorialAttendanceBreakConfiguration> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'breakConfigurations.update':
		| FactorialAttendanceBreakConfiguration
		| { ok: true; status: number; body?: unknown };
	'budgetOptions.get':
		| FactorialFinanceBudgetOption
		| { ok: true; status: number; body?: unknown };
	'budgetOptions.list':
		| {
				data?: Array<FactorialFinanceBudgetOption> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'budgetStrategies.create':
		| FactorialProjectManagementBudgetStrategy
		| { ok: true; status: number; body?: unknown };
	'budgetStrategies.delete':
		| FactorialProjectManagementBudgetStrategy
		| { ok: true; status: number; body?: unknown };
	'budgetStrategies.get':
		| FactorialProjectManagementBudgetStrategy
		| { ok: true; status: number; body?: unknown };
	'budgetStrategies.list':
		| {
				data?: Array<FactorialProjectManagementBudgetStrategy> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'budgetStrategies.update':
		| FactorialProjectManagementBudgetStrategy
		| { ok: true; status: number; body?: unknown };
	'candidateSources.get':
		| FactorialAtsCandidateSource
		| { ok: true; status: number; body?: unknown };
	'candidateSources.list':
		| {
				data?: Array<FactorialAtsCandidateSource> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'candidates.create':
		| FactorialAtsCandidate
		| { ok: true; status: number; body?: unknown };
	'candidates.delete':
		| FactorialAtsCandidate
		| { ok: true; status: number; body?: unknown };
	'candidates.get':
		| FactorialAtsCandidate
		| { ok: true; status: number; body?: unknown };
	'candidates.list':
		| {
				data?: Array<FactorialAtsCandidate> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'candidates.update':
		| FactorialAtsCandidate
		| { ok: true; status: number; body?: unknown };
	'cardPayments.get':
		| FactorialBankingCardPayment
		| { ok: true; status: number; body?: unknown };
	'cardPayments.list':
		| {
				data?: Array<FactorialBankingCardPayment> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'categories.get':
		| FactorialFinanceCategory
		| { ok: true; status: number; body?: unknown };
	'categories.list':
		| {
				data?: Array<FactorialFinanceCategory> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'codes.create':
		| FactorialPayrollIntegrationsBaseCode
		| { ok: true; status: number; body?: unknown };
	'codes.delete':
		| FactorialPayrollIntegrationsBaseCode
		| { ok: true; status: number; body?: unknown };
	'codes.list':
		| {
				data?: Array<FactorialPayrollIntegrationsBaseCode> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'codes.update':
		| FactorialPayrollIntegrationsBaseCode
		| { ok: true; status: number; body?: unknown };
	'comments.create':
		| FactorialPostsComment
		| { ok: true; status: number; body?: unknown };
	'comments.delete':
		| FactorialPostsComment
		| { ok: true; status: number; body?: unknown };
	'comments.get':
		| FactorialPostsComment
		| { ok: true; status: number; body?: unknown };
	'comments.list':
		| {
				data?: Array<FactorialPostsComment> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'comments.update':
		| FactorialPostsComment
		| { ok: true; status: number; body?: unknown };
	'companyEmployeeScoreScales.get':
		| FactorialPerformanceCompanyEmployeeScoreScale
		| { ok: true; status: number; body?: unknown };
	'companyEmployeeScoreScales.list':
		| {
				data?: Array<FactorialPerformanceCompanyEmployeeScoreScale> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'companyEmployeeScoreScales.set':
		| FactorialPerformanceCompanyEmployeeScoreScale
		| { ok: true; status: number; body?: unknown };
	'companyHolidays.get':
		| FactorialHolidaysCompanyHoliday
		| { ok: true; status: number; body?: unknown };
	'companyHolidays.list':
		| {
				data?: Array<FactorialHolidaysCompanyHoliday> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'compensations.create':
		| FactorialContractsCompensation
		| { ok: true; status: number; body?: unknown };
	'compensations.delete':
		| FactorialContractsCompensation
		| { ok: true; status: number; body?: unknown };
	'compensations.get':
		| FactorialContractsCompensation
		| { ok: true; status: number; body?: unknown };
	'compensations.list':
		| {
				data?: Array<FactorialContractsCompensation> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'compensations.update':
		| FactorialContractsCompensation
		| { ok: true; status: number; body?: unknown };
	'concepts.create':
		| FactorialCompensationsConcept
		| { ok: true; status: number; body?: unknown };
	'concepts.get':
		| FactorialCompensationsConcept
		| { ok: true; status: number; body?: unknown };
	'concepts.list':
		| {
				data?: Array<FactorialCompensationsConcept> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'concepts.update':
		| FactorialCompensationsConcept
		| { ok: true; status: number; body?: unknown };
	'contacts.create':
		| FactorialFinanceContact
		| { ok: true; status: number; body?: unknown };
	'contacts.get':
		| FactorialFinanceContact
		| { ok: true; status: number; body?: unknown };
	'contacts.list':
		| {
				data?: Array<FactorialFinanceContact> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contacts.update':
		| FactorialFinanceContact
		| { ok: true; status: number; body?: unknown };
	'contractActivityPeriods.list':
		| {
				data?: Array<FactorialContractsContractActivityPeriod> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contractChanges.get':
		| FactorialEmployeeUpdatesContractChange
		| { ok: true; status: number; body?: unknown };
	'contractChanges.list':
		| {
				data?: Array<FactorialEmployeeUpdatesContractChange> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contractTemplates.get':
		| FactorialContractsContractTemplate
		| { ok: true; status: number; body?: unknown };
	'contractTemplates.list':
		| {
				data?: Array<FactorialContractsContractTemplate> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contractVersionHistories.get':
		| FactorialContractsContractVersionHistory
		| { ok: true; status: number; body?: unknown };
	'contractVersionHistories.list':
		| {
				data?: Array<FactorialContractsContractVersionHistory> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contractVersionMetaData.list':
		| {
				data?: Array<FactorialContractsContractVersionMetaData> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contractVersions.create':
		| FactorialContractsContractVersion
		| { ok: true; status: number; body?: unknown };
	'contractVersions.delete':
		| FactorialContractsContractVersion
		| { ok: true; status: number; body?: unknown };
	'contractVersions.get':
		| FactorialContractsContractVersion
		| { ok: true; status: number; body?: unknown };
	'contractVersions.list':
		| {
				data?: Array<FactorialContractsContractVersion> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contractVersions.update':
		| FactorialContractsContractVersion
		| { ok: true; status: number; body?: unknown };
	'contracts.get':
		| FactorialContractsContract
		| { ok: true; status: number; body?: unknown };
	'contracts.list':
		| {
				data?: Array<FactorialContractsContract> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'costCenterMemberships.bulkCreateUpdate':
		| Array<FactorialFinanceCostCenterMembership>
		| { ok: true; status: number; body?: unknown };
	'costCenterMemberships.list':
		| {
				data?: Array<FactorialFinanceCostCenterMembership> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'costCenters.create':
		| FactorialFinanceCostCenter
		| { ok: true; status: number; body?: unknown };
	'costCenters.delete':
		| FactorialFinanceCostCenter
		| { ok: true; status: number; body?: unknown };
	'costCenters.edit':
		| FactorialFinanceCostCenter
		| { ok: true; status: number; body?: unknown };
	'costCenters.get':
		| FactorialFinanceCostCenter
		| { ok: true; status: number; body?: unknown };
	'costCenters.list':
		| {
				data?: Array<FactorialFinanceCostCenter> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'credentials.list':
		| {
				data?: Array<FactorialApiPublicCredential> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'customResourcesValues.create':
		| FactorialCustomResourcesValue
		| { ok: true; status: number; body?: unknown };
	'customResourcesValues.get':
		| FactorialCustomResourcesValue
		| { ok: true; status: number; body?: unknown };
	'customResourcesValues.list':
		| {
				data?: Array<FactorialCustomResourcesValue> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'cycles.get':
		| FactorialCompensationsCycle
		| { ok: true; status: number; body?: unknown };
	'cycles.list':
		| {
				data?: Array<FactorialCompensationsCycle> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'dayConfigurations.bulkCud':
		| Array<FactorialWorkScheduleDayConfiguration>
		| { ok: true; status: number; body?: unknown };
	'dayConfigurations.get':
		| FactorialWorkScheduleDayConfiguration
		| { ok: true; status: number; body?: unknown };
	'dayConfigurations.list':
		| {
				data?: Array<FactorialWorkScheduleDayConfiguration> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'documents.delete':
		| FactorialDocumentsDocument
		| { ok: true; status: number; body?: unknown };
	'documents.get':
		| FactorialDocumentsDocument
		| { ok: true; status: number; body?: unknown };
	'documents.list':
		| {
				data?: Array<FactorialDocumentsDocument> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'documents.moveToTrashBin':
		| Array<FactorialDocumentsDocument>
		| { ok: true; status: number; body?: unknown };
	'documents.restoreFromTrashBin':
		| Array<FactorialDocumentsDocument>
		| { ok: true; status: number; body?: unknown };
	'documents.update':
		| FactorialDocumentsDocument
		| { ok: true; status: number; body?: unknown };
	'editTimesheetRequests.create':
		| FactorialAttendanceEditTimesheetRequest
		| { ok: true; status: number; body?: unknown };
	'editTimesheetRequests.delete':
		| FactorialAttendanceEditTimesheetRequest
		| { ok: true; status: number; body?: unknown };
	'editTimesheetRequests.get':
		| FactorialAttendanceEditTimesheetRequest
		| { ok: true; status: number; body?: unknown };
	'editTimesheetRequests.list':
		| {
				data?: Array<FactorialAttendanceEditTimesheetRequest> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'editTimesheetRequests.update':
		| FactorialAttendanceEditTimesheetRequest
		| { ok: true; status: number; body?: unknown };
	'employeeScoreScales.get':
		| FactorialPerformanceEmployeeScoreScale
		| { ok: true; status: number; body?: unknown };
	'employeeScoreScales.list':
		| {
				data?: Array<FactorialPerformanceEmployeeScoreScale> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.createWithContract':
		| FactorialEmployeesEmployee
		| { ok: true; status: number; body?: unknown };
	'employees.get':
		| FactorialEmployeesEmployee
		| { ok: true; status: number; body?: unknown };
	'employees.invite':
		| FactorialEmployeesEmployee
		| { ok: true; status: number; body?: unknown };
	'employees.list':
		| {
				data?: Array<FactorialEmployeesEmployee> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employees.setRegularAccessStartDate':
		| FactorialEmployeesEmployee
		| { ok: true; status: number; body?: unknown };
	'employees.terminate':
		| FactorialEmployeesEmployee
		| { ok: true; status: number; body?: unknown };
	'employees.unterminate':
		| FactorialEmployeesEmployee
		| { ok: true; status: number; body?: unknown };
	'employees.update':
		| FactorialEmployeesEmployee
		| { ok: true; status: number; body?: unknown };
	'employeesCompensations.create':
		| FactorialCompensationsEmployeesCompensation
		| { ok: true; status: number; body?: unknown };
	'employeesCompensations.delete':
		| FactorialCompensationsEmployeesCompensation
		| { ok: true; status: number; body?: unknown };
	'employeesCompensations.get':
		| FactorialCompensationsEmployeesCompensation
		| { ok: true; status: number; body?: unknown };
	'employeesCompensations.list':
		| {
				data?: Array<FactorialCompensationsEmployeesCompensation> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'employeesCompensations.update':
		| FactorialCompensationsEmployeesCompensation
		| { ok: true; status: number; body?: unknown };
	'estimatedTimes.list':
		| {
				data?: Array<FactorialAttendanceEstimatedTime> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'evaluationForms.get':
		| FactorialAtsEvaluationForm
		| { ok: true; status: number; body?: unknown };
	'evaluationForms.list':
		| {
				data?: Array<FactorialAtsEvaluationForm> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'evaluationForms.saveAsTemplate':
		| FactorialAtsEvaluationForm
		| { ok: true; status: number; body?: unknown };
	'expensables.bulkSetToPaid':
		| Array<FactorialExpensesExpensable>
		| { ok: true; status: number; body?: unknown };
	'expensables.get':
		| FactorialExpensesExpensable
		| { ok: true; status: number; body?: unknown };
	'expensables.list':
		| {
				data?: Array<FactorialExpensesExpensable> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'expensables.updateReimbursableAmount':
		| FactorialExpensesExpensable
		| { ok: true; status: number; body?: unknown };
	'expenseRecords.get':
		| FactorialProjectManagementExpenseRecord
		| { ok: true; status: number; body?: unknown };
	'expenseRecords.list':
		| {
				data?: Array<FactorialProjectManagementExpenseRecord> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'expenses.get':
		| FactorialExpensesExpense
		| { ok: true; status: number; body?: unknown };
	'expenses.list':
		| {
				data?: Array<FactorialExpensesExpense> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'exportableExpenses.list':
		| {
				data?: Array<FactorialProjectManagementExportableExpense> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'familySituations.create':
		| FactorialPayrollFamilySituation
		| { ok: true; status: number; body?: unknown };
	'familySituations.list':
		| {
				data?: Array<FactorialPayrollFamilySituation> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'familySituations.update':
		| FactorialPayrollFamilySituation
		| { ok: true; status: number; body?: unknown };
	'feedbacks.create':
		| FactorialAtsFeedback
		| { ok: true; status: number; body?: unknown };
	'feedbacks.delete':
		| FactorialAtsFeedback
		| { ok: true; status: number; body?: unknown };
	'feedbacks.get':
		| FactorialAtsFeedback
		| { ok: true; status: number; body?: unknown };
	'feedbacks.list':
		| {
				data?: Array<FactorialAtsFeedback> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'feedbacks.update':
		| FactorialAtsFeedback
		| { ok: true; status: number; body?: unknown };
	'fields.create':
		| FactorialCustomFieldsField
		| { ok: true; status: number; body?: unknown };
	'fields.delete':
		| FactorialCustomFieldsField
		| { ok: true; status: number; body?: unknown };
	'fields.get':
		| FactorialCustomFieldsField
		| { ok: true; status: number; body?: unknown };
	'fields.list':
		| {
				data?: Array<FactorialCustomFieldsField> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'financialDocuments.get':
		| FactorialFinanceFinancialDocument
		| { ok: true; status: number; body?: unknown };
	'financialDocuments.list':
		| {
				data?: Array<FactorialFinanceFinancialDocument> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'financialDocuments.update':
		| FactorialFinanceFinancialDocument
		| { ok: true; status: number; body?: unknown };
	'folders.create':
		| FactorialDocumentsFolder
		| { ok: true; status: number; body?: unknown };
	'folders.get':
		| FactorialDocumentsFolder
		| { ok: true; status: number; body?: unknown };
	'folders.list':
		| {
				data?: Array<FactorialDocumentsFolder> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'folders.update':
		| FactorialDocumentsFolder
		| { ok: true; status: number; body?: unknown };
	'frenchContractTypes.get':
		| FactorialContractsFrenchContractType
		| { ok: true; status: number; body?: unknown };
	'frenchContractTypes.list':
		| {
				data?: Array<FactorialContractsFrenchContractType> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'frenchLeaveDayCounts.list':
		| {
				data?: Array<FactorialTimeoffFrenchLeaveDayCount> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'germanContractTypes.get':
		| FactorialContractsGermanContractType
		| { ok: true; status: number; body?: unknown };
	'germanContractTypes.list':
		| {
				data?: Array<FactorialContractsGermanContractType> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'germanEmployeeData.create':
		| FactorialPayrollEmployeesGermanEmployeeDatum
		| { ok: true; status: number; body?: unknown };
	'germanEmployeeData.get':
		| FactorialPayrollEmployeesGermanEmployeeDatum
		| { ok: true; status: number; body?: unknown };
	'germanEmployeeData.list':
		| {
				data?: Array<FactorialPayrollEmployeesGermanEmployeeDatum> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'germanEmployeeData.update':
		| FactorialPayrollEmployeesGermanEmployeeDatum
		| { ok: true; status: number; body?: unknown };
	'groups.archive':
		| FactorialPostsGroup
		| { ok: true; status: number; body?: unknown };
	'groups.create':
		| FactorialPostsGroup
		| { ok: true; status: number; body?: unknown };
	'groups.delete':
		| FactorialPostsGroup
		| { ok: true; status: number; body?: unknown };
	'groups.get':
		| FactorialPostsGroup
		| { ok: true; status: number; body?: unknown };
	'groups.list':
		| {
				data?: Array<FactorialPostsGroup> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.update':
		| FactorialPostsGroup
		| { ok: true; status: number; body?: unknown };
	'hiringStages.get':
		| FactorialAtsHiringStage
		| { ok: true; status: number; body?: unknown };
	'hiringStages.list':
		| {
				data?: Array<FactorialAtsHiringStage> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'identifiers.create':
		| FactorialPayrollEmployeesIdentifier
		| { ok: true; status: number; body?: unknown };
	'identifiers.delete':
		| FactorialPayrollEmployeesIdentifier
		| { ok: true; status: number; body?: unknown };
	'identifiers.get':
		| FactorialPayrollEmployeesIdentifier
		| { ok: true; status: number; body?: unknown };
	'identifiers.list':
		| {
				data?: Array<FactorialPayrollEmployeesIdentifier> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'identifiers.update':
		| FactorialPayrollEmployeesIdentifier
		| { ok: true; status: number; body?: unknown };
	'imputableProjects.get':
		| FactorialProjectManagementImputableProject
		| { ok: true; status: number; body?: unknown };
	'imputableProjects.list':
		| {
				data?: Array<FactorialProjectManagementImputableProject> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'incidences.get':
		| FactorialBookkeepersManagementIncidence
		| { ok: true; status: number; body?: unknown };
	'incidences.list':
		| {
				data?: Array<FactorialBookkeepersManagementIncidence> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'incidences.update':
		| FactorialBookkeepersManagementIncidence
		| { ok: true; status: number; body?: unknown };
	'installationSettings.list':
		| {
				data?: Array<FactorialMarketplaceInstallationSettings> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'installations.create':
		| FactorialMarketplaceInstallation
		| { ok: true; status: number; body?: unknown };
	'itAssetModels.create':
		| FactorialItManagementItAssetModel
		| { ok: true; status: number; body?: unknown };
	'itAssetModels.get':
		| FactorialItManagementItAssetModel
		| { ok: true; status: number; body?: unknown };
	'itAssetModels.list':
		| {
				data?: Array<FactorialItManagementItAssetModel> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'itAssetModels.update':
		| FactorialItManagementItAssetModel
		| { ok: true; status: number; body?: unknown };
	'itAssets.create':
		| FactorialItManagementItAsset
		| { ok: true; status: number; body?: unknown };
	'itAssets.delete':
		| FactorialItManagementItAsset
		| { ok: true; status: number; body?: unknown };
	'itAssets.get':
		| FactorialItManagementItAsset
		| { ok: true; status: number; body?: unknown };
	'itAssets.list':
		| {
				data?: Array<FactorialItManagementItAsset> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'itAssets.update':
		| FactorialItManagementItAsset
		| { ok: true; status: number; body?: unknown };
	'jobPostings.create':
		| FactorialAtsJobPosting
		| { ok: true; status: number; body?: unknown };
	'jobPostings.delete':
		| FactorialAtsJobPosting
		| { ok: true; status: number; body?: unknown };
	'jobPostings.duplicate':
		| FactorialAtsJobPosting
		| { ok: true; status: number; body?: unknown };
	'jobPostings.get':
		| FactorialAtsJobPosting
		| { ok: true; status: number; body?: unknown };
	'jobPostings.list':
		| {
				data?: Array<FactorialAtsJobPosting> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'jobPostings.update':
		| FactorialAtsJobPosting
		| { ok: true; status: number; body?: unknown };
	'journalEntries.create':
		| FactorialFinanceJournalEntry
		| { ok: true; status: number; body?: unknown };
	'journalEntries.get':
		| FactorialFinanceJournalEntry
		| { ok: true; status: number; body?: unknown };
	'journalEntries.list':
		| {
				data?: Array<FactorialFinanceJournalEntry> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'journalLines.get':
		| FactorialFinanceJournalLine
		| { ok: true; status: number; body?: unknown };
	'journalLines.list':
		| {
				data?: Array<FactorialFinanceJournalLine> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaveTypes.create':
		| FactorialTimeoffLeaveType
		| { ok: true; status: number; body?: unknown };
	'leaveTypes.get':
		| FactorialTimeoffLeaveType
		| { ok: true; status: number; body?: unknown };
	'leaveTypes.list':
		| {
				data?: Array<FactorialTimeoffLeaveType> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaveTypes.update':
		| FactorialTimeoffLeaveType
		| { ok: true; status: number; body?: unknown };
	'leaves.approve':
		| FactorialTimeoffLeave
		| { ok: true; status: number; body?: unknown };
	'leaves.approveAll':
		| FactorialTimeoffLeave
		| { ok: true; status: number; body?: unknown };
	'leaves.bulkDelete':
		| Array<FactorialTimeoffLeave>
		| { ok: true; status: number; body?: unknown };
	'leaves.create':
		| FactorialTimeoffLeave
		| { ok: true; status: number; body?: unknown };
	'leaves.delete':
		| FactorialTimeoffLeave
		| { ok: true; status: number; body?: unknown };
	'leaves.get':
		| FactorialTimeoffLeave
		| { ok: true; status: number; body?: unknown };
	'leaves.list':
		| {
				data?: Array<FactorialTimeoffLeave> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'leaves.reject':
		| FactorialTimeoffLeave
		| { ok: true; status: number; body?: unknown };
	'leaves.update':
		| FactorialTimeoffLeave
		| { ok: true; status: number; body?: unknown };
	'ledgerAccountResources.get':
		| FactorialFinanceLedgerAccountResource
		| { ok: true; status: number; body?: unknown };
	'ledgerAccountResources.list':
		| {
				data?: Array<FactorialFinanceLedgerAccountResource> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'ledgerAccountResources.upsert':
		| FactorialFinanceLedgerAccountResource
		| { ok: true; status: number; body?: unknown };
	'legalEntities.create':
		| FactorialCompaniesLegalEntity
		| { ok: true; status: number; body?: unknown };
	'legalEntities.get':
		| FactorialCompaniesLegalEntity
		| { ok: true; status: number; body?: unknown };
	'legalEntities.list':
		| {
				data?: Array<FactorialCompaniesLegalEntity> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'legalEntityChanges.create':
		| FactorialContractsContractFlow
		| { ok: true; status: number; body?: unknown };
	'levels.get':
		| FactorialJobCatalogLevel
		| { ok: true; status: number; body?: unknown };
	'levels.list':
		| {
				data?: Array<FactorialJobCatalogLevel> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locations.create':
		| FactorialLocationsLocation
		| { ok: true; status: number; body?: unknown };
	'locations.delete':
		| FactorialLocationsLocation
		| { ok: true; status: number; body?: unknown };
	'locations.get':
		| FactorialLocationsLocation
		| { ok: true; status: number; body?: unknown };
	'locations.list':
		| {
				data?: Array<FactorialLocationsLocation> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'locations.update':
		| FactorialLocationsLocation
		| { ok: true; status: number; body?: unknown };
	'materializedApprovalsFlows.approveResource':
		| FactorialApprovalsMaterializedApprovalsFlow
		| { ok: true; status: number; body?: unknown };
	'materializedApprovalsFlows.rejectResource':
		| FactorialApprovalsMaterializedApprovalsFlow
		| { ok: true; status: number; body?: unknown };
	'materializedProcesses.create':
		| FactorialProcessesMaterializedProcess
		| { ok: true; status: number; body?: unknown };
	'materializedTemplates.list':
		| {
				data?: Array<FactorialContractsMaterializedTemplate> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'memberships.create':
		| FactorialTeamsMembership
		| { ok: true; status: number; body?: unknown };
	'memberships.delete':
		| FactorialTeamsMembership
		| { ok: true; status: number; body?: unknown };
	'memberships.get':
		| FactorialTeamsMembership
		| { ok: true; status: number; body?: unknown };
	'memberships.list':
		| {
				data?: Array<FactorialTeamsMembership> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'memberships.move':
		| FactorialTeamsMembership
		| { ok: true; status: number; body?: unknown };
	'memberships.update':
		| FactorialTeamsMembership
		| { ok: true; status: number; body?: unknown };
	'messages.get':
		| FactorialAtsMessage
		| { ok: true; status: number; body?: unknown };
	'messages.list':
		| {
				data?: Array<FactorialAtsMessage> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'mileages.get':
		| FactorialExpensesMileage
		| { ok: true; status: number; body?: unknown };
	'mileages.list':
		| {
				data?: Array<FactorialExpensesMileage> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'newHires.get':
		| FactorialEmployeeUpdatesNewHire
		| { ok: true; status: number; body?: unknown };
	'newHires.list':
		| {
				data?: Array<FactorialEmployeeUpdatesNewHire> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'nodeAttributes.list':
		| {
				data?: Array<FactorialJobCatalogNodeAttribute> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'openShifts.list':
		| {
				data?: Array<FactorialAttendanceOpenShift> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'options.create':
		| FactorialCustomFieldsOption
		| { ok: true; status: number; body?: unknown };
	'options.get':
		| FactorialCustomFieldsOption
		| { ok: true; status: number; body?: unknown };
	'options.list':
		| {
				data?: Array<FactorialCustomFieldsOption> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'overlapPeriods.create':
		| FactorialWorkScheduleOverlapPeriod
		| { ok: true; status: number; body?: unknown };
	'overlapPeriods.delete':
		| FactorialWorkScheduleOverlapPeriod
		| { ok: true; status: number; body?: unknown };
	'overlapPeriods.get':
		| FactorialWorkScheduleOverlapPeriod
		| { ok: true; status: number; body?: unknown };
	'overlapPeriods.list':
		| {
				data?: Array<FactorialWorkScheduleOverlapPeriod> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'overlapPeriods.update':
		| FactorialWorkScheduleOverlapPeriod
		| { ok: true; status: number; body?: unknown };
	'overtimeRequests.approve':
		| FactorialAttendanceOvertimeRequest
		| { ok: true; status: number; body?: unknown };
	'overtimeRequests.create':
		| FactorialAttendanceOvertimeRequest
		| { ok: true; status: number; body?: unknown };
	'overtimeRequests.delete':
		| FactorialAttendanceOvertimeRequest
		| { ok: true; status: number; body?: unknown };
	'overtimeRequests.get':
		| FactorialAttendanceOvertimeRequest
		| { ok: true; status: number; body?: unknown };
	'overtimeRequests.list':
		| {
				data?: Array<FactorialAttendanceOvertimeRequest> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'overtimeRequests.reject':
		| FactorialAttendanceOvertimeRequest
		| { ok: true; status: number; body?: unknown };
	'overtimeRequests.update':
		| FactorialAttendanceOvertimeRequest
		| { ok: true; status: number; body?: unknown };
	'payrollResults.bulkCreate':
		| Array<FactorialCompensationsPayrollResult>
		| { ok: true; status: number; body?: unknown };
	'payrollResults.get':
		| FactorialCompensationsPayrollResult
		| { ok: true; status: number; body?: unknown };
	'payrollResults.list':
		| {
				data?: Array<FactorialCompensationsPayrollResult> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payrollRunEmployeesCompensations.get':
		| FactorialCompensationsPayrollRunEmployeesCompensation
		| { ok: true; status: number; body?: unknown };
	'payrollRunEmployeesCompensations.list':
		| {
				data?: Array<FactorialCompensationsPayrollRunEmployeesCompensation> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'payrollRuns.get':
		| FactorialCompensationsPayrollRun
		| { ok: true; status: number; body?: unknown };
	'payrollRuns.list':
		| {
				data?: Array<FactorialCompensationsPayrollRun> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'perDiems.get':
		| FactorialExpensesPerDiem
		| { ok: true; status: number; body?: unknown };
	'perDiems.list':
		| {
				data?: Array<FactorialExpensesPerDiem> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'personalChanges.get':
		| FactorialEmployeeUpdatesPersonalChange
		| { ok: true; status: number; body?: unknown };
	'personalChanges.list':
		| {
				data?: Array<FactorialEmployeeUpdatesPersonalChange> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'plannedBreaks.bulkCreate':
		| Array<FactorialTimePlanningPlannedBreak>
		| { ok: true; status: number; body?: unknown };
	'plannedBreaks.get':
		| FactorialTimePlanningPlannedBreak
		| { ok: true; status: number; body?: unknown };
	'plannedBreaks.list':
		| {
				data?: Array<FactorialTimePlanningPlannedBreak> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'plannedRecords.bulkCreate':
		| Array<FactorialProjectManagementPlannedRecord>
		| { ok: true; status: number; body?: unknown };
	'plannedRecords.delete':
		| FactorialProjectManagementPlannedRecord
		| { ok: true; status: number; body?: unknown };
	'plannedRecords.get':
		| FactorialProjectManagementPlannedRecord
		| { ok: true; status: number; body?: unknown };
	'plannedRecords.list':
		| {
				data?: Array<FactorialProjectManagementPlannedRecord> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'plannedRecords.update':
		| FactorialProjectManagementPlannedRecord
		| { ok: true; status: number; body?: unknown };
	'planningVersions.bulkCreate':
		| Array<FactorialTimePlanningPlanningVersion>
		| { ok: true; status: number; body?: unknown };
	'planningVersions.create':
		| FactorialTimePlanningPlanningVersion
		| { ok: true; status: number; body?: unknown };
	'planningVersions.delete':
		| FactorialTimePlanningPlanningVersion
		| { ok: true; status: number; body?: unknown };
	'planningVersions.list':
		| {
				data?: Array<FactorialTimePlanningPlanningVersion> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'planningVersions.update':
		| FactorialTimePlanningPlanningVersion
		| { ok: true; status: number; body?: unknown };
	'poFieldValues.get':
		| FactorialProcurementPoFieldValue
		| { ok: true; status: number; body?: unknown };
	'poFieldValues.list':
		| {
				data?: Array<FactorialProcurementPoFieldValue> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'poLineItems.get':
		| FactorialProcurementPoLineItem
		| { ok: true; status: number; body?: unknown };
	'poLineItems.list':
		| {
				data?: Array<FactorialProcurementPoLineItem> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'poTemplateFieldDefinitions.get':
		| FactorialProcurementPoTemplateFieldDefinition
		| { ok: true; status: number; body?: unknown };
	'poTemplateFieldDefinitions.list':
		| {
				data?: Array<FactorialProcurementPoTemplateFieldDefinition> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'poTemplateVersions.get':
		| FactorialProcurementPoTemplateVersion
		| { ok: true; status: number; body?: unknown };
	'poTemplateVersions.list':
		| {
				data?: Array<FactorialProcurementPoTemplateVersion> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'poTemplates.get':
		| FactorialProcurementPoTemplate
		| { ok: true; status: number; body?: unknown };
	'poTemplates.list':
		| {
				data?: Array<FactorialProcurementPoTemplate> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'policies.create':
		| FactorialTimeoffPolicy
		| { ok: true; status: number; body?: unknown };
	'policies.delete':
		| FactorialTimeoffPolicy
		| { ok: true; status: number; body?: unknown };
	'policies.get':
		| FactorialTimeoffPolicy
		| { ok: true; status: number; body?: unknown };
	'policies.list':
		| {
				data?: Array<FactorialTimeoffPolicy> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'policies.update':
		| FactorialTimeoffPolicy
		| { ok: true; status: number; body?: unknown };
	'policyAssignments.create':
		| FactorialTimeoffPolicyAssignment
		| { ok: true; status: number; body?: unknown };
	'policyAssignments.delete':
		| FactorialTimeoffPolicyAssignment
		| { ok: true; status: number; body?: unknown };
	'policyAssignments.get':
		| FactorialTimeoffPolicyAssignment
		| { ok: true; status: number; body?: unknown };
	'policyAssignments.list':
		| {
				data?: Array<FactorialTimeoffPolicyAssignment> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'policyAssignments.update':
		| FactorialTimeoffPolicyAssignment
		| { ok: true; status: number; body?: unknown };
	'policyPeriods.changeStatus':
		| FactorialPayrollPolicyPeriod
		| { ok: true; status: number; body?: unknown };
	'policyTimelines.list':
		| {
				data?: Array<FactorialTimeoffPolicyTimeline> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'portugueseContractTypes.get':
		| FactorialContractsPortugueseContractType
		| { ok: true; status: number; body?: unknown };
	'portugueseContractTypes.list':
		| {
				data?: Array<FactorialContractsPortugueseContractType> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'posts.create':
		| FactorialPostsPost
		| { ok: true; status: number; body?: unknown };
	'posts.delete':
		| FactorialPostsPost
		| { ok: true; status: number; body?: unknown };
	'posts.get':
		| FactorialPostsPost
		| { ok: true; status: number; body?: unknown };
	'posts.list':
		| {
				data?: Array<FactorialPostsPost> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'posts.update':
		| FactorialPostsPost
		| { ok: true; status: number; body?: unknown };
	'processes.get':
		| FactorialProcessesProcess
		| { ok: true; status: number; body?: unknown };
	'processes.list':
		| {
				data?: Array<FactorialProcessesProcess> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projectTasks.bulkDestroy':
		| Array<FactorialProjectManagementProjectTask>
		| { ok: true; status: number; body?: unknown };
	'projectTasks.bulkDuplicate':
		| Array<FactorialProjectManagementProjectTask>
		| { ok: true; status: number; body?: unknown };
	'projectTasks.get':
		| FactorialProjectManagementProjectTask
		| { ok: true; status: number; body?: unknown };
	'projectTasks.list':
		| {
				data?: Array<FactorialProjectManagementProjectTask> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projectWorkers.bulkAssign':
		| Array<FactorialProjectManagementProjectWorker>
		| { ok: true; status: number; body?: unknown };
	'projectWorkers.bulkCreate':
		| Array<FactorialProjectManagementProjectWorker>
		| { ok: true; status: number; body?: unknown };
	'projectWorkers.create':
		| FactorialProjectManagementProjectWorker
		| { ok: true; status: number; body?: unknown };
	'projectWorkers.get':
		| FactorialProjectManagementProjectWorker
		| { ok: true; status: number; body?: unknown };
	'projectWorkers.list':
		| {
				data?: Array<FactorialProjectManagementProjectWorker> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projectWorkers.unassign':
		| FactorialProjectManagementProjectWorker
		| { ok: true; status: number; body?: unknown };
	'projects.activate':
		| FactorialProjectManagementProject
		| { ok: true; status: number; body?: unknown };
	'projects.changeAssignment':
		| FactorialProjectManagementProject
		| { ok: true; status: number; body?: unknown };
	'projects.changeStatus':
		| FactorialProjectManagementProject
		| { ok: true; status: number; body?: unknown };
	'projects.close':
		| FactorialProjectManagementProject
		| { ok: true; status: number; body?: unknown };
	'projects.create':
		| FactorialProjectManagementProject
		| { ok: true; status: number; body?: unknown };
	'projects.get':
		| FactorialProjectManagementProject
		| { ok: true; status: number; body?: unknown };
	'projects.list':
		| {
				data?: Array<FactorialProjectManagementProject> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'projects.softDelete':
		| FactorialProjectManagementProject
		| { ok: true; status: number; body?: unknown };
	'projects.update':
		| FactorialProjectManagementProject
		| { ok: true; status: number; body?: unknown };
	'purchaseOrders.create':
		| FactorialProcurementPurchaseOrder
		| { ok: true; status: number; body?: unknown };
	'purchaseOrders.get':
		| FactorialProcurementPurchaseOrder
		| { ok: true; status: number; body?: unknown };
	'purchaseOrders.list':
		| {
				data?: Array<FactorialProcurementPurchaseOrder> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'purchaseOrders.update':
		| FactorialProcurementPurchaseOrder
		| { ok: true; status: number; body?: unknown };
	'purchaseRequests.get':
		| FactorialProcurementPurchaseRequest
		| { ok: true; status: number; body?: unknown };
	'purchaseRequests.list':
		| {
				data?: Array<FactorialProcurementPurchaseRequest> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'questions.create':
		| FactorialAtsQuestion
		| { ok: true; status: number; body?: unknown };
	'questions.delete':
		| FactorialAtsQuestion
		| { ok: true; status: number; body?: unknown };
	'questions.get':
		| FactorialAtsQuestion
		| { ok: true; status: number; body?: unknown };
	'questions.list':
		| {
				data?: Array<FactorialAtsQuestion> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'questions.update':
		| FactorialAtsQuestion
		| { ok: true; status: number; body?: unknown };
	'rates.get':
		| FactorialProjectManagementRate
		| { ok: true; status: number; body?: unknown };
	'rates.list':
		| {
				data?: Array<FactorialProjectManagementRate> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'referenceContracts.list':
		| {
				data?: Array<FactorialContractsContractVersion> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'rejectionReasons.get':
		| FactorialAtsRejectionReason
		| { ok: true; status: number; body?: unknown };
	'rejectionReasons.list':
		| {
				data?: Array<FactorialAtsRejectionReason> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'resourceFields.create':
		| FactorialCustomFieldsResourceField
		| { ok: true; status: number; body?: unknown };
	'resourceFields.get':
		| FactorialCustomFieldsResourceField
		| { ok: true; status: number; body?: unknown };
	'resourceFields.list':
		| {
				data?: Array<FactorialCustomFieldsResourceField> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'resources.get':
		| FactorialCustomResourcesResource
		| { ok: true; status: number; body?: unknown };
	'resources.list':
		| {
				data?: Array<FactorialCustomResourcesResource> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reviewEvaluationAnswers.list':
		| {
				data?: Array<FactorialPerformanceReviewEvaluationAnswer> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reviewEvaluationScores.get':
		| FactorialPerformanceReviewEvaluationScore
		| { ok: true; status: number; body?: unknown };
	'reviewEvaluationScores.list':
		| {
				data?: Array<FactorialPerformanceReviewEvaluationScore> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reviewEvaluations.get':
		| FactorialPerformanceReviewEvaluation
		| { ok: true; status: number; body?: unknown };
	'reviewEvaluations.list':
		| {
				data?: Array<FactorialPerformanceReviewEvaluation> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reviewEvaluations.replaceReviewer':
		| FactorialPerformanceReviewEvaluation
		| { ok: true; status: number; body?: unknown };
	'reviewOwners.bulkCreate':
		| Array<FactorialPerformanceReviewOwner>
		| { ok: true; status: number; body?: unknown };
	'reviewOwners.delete':
		| FactorialPerformanceReviewOwner
		| { ok: true; status: number; body?: unknown };
	'reviewOwners.list':
		| {
				data?: Array<FactorialPerformanceReviewOwner> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reviewProcessCustomTemplates.get':
		| FactorialPerformanceReviewProcessCustomTemplate
		| { ok: true; status: number; body?: unknown };
	'reviewProcessCustomTemplates.list':
		| {
				data?: Array<FactorialPerformanceReviewProcessCustomTemplate> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reviewProcessEstimatedTargets.list':
		| {
				data?: Array<FactorialPerformanceReviewProcessEstimatedTarget> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reviewProcessTargets.addPeers':
		| FactorialPerformanceReviewProcessTarget
		| { ok: true; status: number; body?: unknown };
	'reviewProcessTargets.bulkCreate':
		| Array<FactorialPerformanceReviewProcessTarget>
		| { ok: true; status: number; body?: unknown };
	'reviewProcessTargets.delete':
		| FactorialPerformanceReviewProcessTarget
		| { ok: true; status: number; body?: unknown };
	'reviewProcessTargets.get':
		| FactorialPerformanceReviewProcessTarget
		| { ok: true; status: number; body?: unknown };
	'reviewProcessTargets.list':
		| {
				data?: Array<FactorialPerformanceReviewProcessTarget> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reviewProcessTargets.removePeerEvaluations':
		| FactorialPerformanceReviewProcessTarget
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.create':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.createFromTemplate':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.delete':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.duplicate':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.get':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.list':
		| {
				data?: Array<FactorialPerformanceReviewProcess> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.remindInBulk':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.removeSchedule':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.reopen':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.schedule':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.start':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.stop':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.toggleArchive':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.updateAgreementsConfiguration':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.updateBasicInfo':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.updateCompetenciesAssessmentsConfiguration':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.updateDeadline':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.updateEmployeeScoreConfiguration':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.updateReviewerStrategies':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.updateSchedule':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewProcesses.updateTargetStrategy':
		| FactorialPerformanceReviewProcess
		| { ok: true; status: number; body?: unknown };
	'reviewQuestionnaireByStrategies.get':
		| FactorialPerformanceReviewQuestionnairesByStrategy
		| { ok: true; status: number; body?: unknown };
	'reviewQuestionnaireByStrategies.list':
		| {
				data?: Array<FactorialPerformanceReviewQuestionnairesByStrategy> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reviewQuestionnaireByStrategies.updateDefaultRatingScale':
		| FactorialPerformanceReviewQuestionnairesByStrategy
		| { ok: true; status: number; body?: unknown };
	'reviewQuestionnaireByStrategies.updateQuestionnaireForStrategy':
		| FactorialPerformanceReviewQuestionnairesByStrategy
		| { ok: true; status: number; body?: unknown };
	'reviewVisibilitySettings.list':
		| {
				data?: Array<FactorialPerformanceReviewVisibilitySetting> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reviewVisibilitySettings.update':
		| FactorialPerformanceReviewVisibilitySetting
		| { ok: true; status: number; body?: unknown };
	'reviews.bulkCreate':
		| Array<FactorialAttendanceReview>
		| { ok: true; status: number; body?: unknown };
	'reviews.bulkDestroy':
		| Array<FactorialAttendanceReview>
		| { ok: true; status: number; body?: unknown };
	'reviews.list':
		| {
				data?: Array<FactorialAttendanceReview> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'roles.get':
		| FactorialJobCatalogRole
		| { ok: true; status: number; body?: unknown };
	'roles.list':
		| {
				data?: Array<FactorialJobCatalogRole> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'schedules.create':
		| FactorialWorkScheduleSchedule
		| { ok: true; status: number; body?: unknown };
	'schedules.get':
		| FactorialWorkScheduleSchedule
		| { ok: true; status: number; body?: unknown };
	'schedules.list':
		| {
				data?: Array<FactorialWorkScheduleSchedule> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'schedules.toggleArchive':
		| FactorialWorkScheduleSchedule
		| { ok: true; status: number; body?: unknown };
	'schedules.update':
		| FactorialWorkScheduleSchedule
		| { ok: true; status: number; body?: unknown };
	'schemas.create':
		| FactorialCustomResourcesSchema
		| { ok: true; status: number; body?: unknown };
	'schemas.get':
		| FactorialCustomResourcesSchema
		| { ok: true; status: number; body?: unknown };
	'schemas.list':
		| {
				data?: Array<FactorialCustomResourcesSchema> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'sessionAccessMemberships.bulkCreate':
		| Array<FactorialTrainingsSessionAccessMembership>
		| { ok: true; status: number; body?: unknown };
	'sessionAccessMemberships.bulkDestroy':
		| Array<FactorialTrainingsSessionAccessMembership>
		| { ok: true; status: number; body?: unknown };
	'sessionAccessMemberships.get':
		| FactorialTrainingsSessionAccessMembership
		| { ok: true; status: number; body?: unknown };
	'sessionAccessMemberships.list':
		| {
				data?: Array<FactorialTrainingsSessionAccessMembership> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'sessionAttendances.bulkUpdate':
		| Array<FactorialTrainingsSessionAttendance>
		| { ok: true; status: number; body?: unknown };
	'sessionAttendances.get':
		| FactorialTrainingsSessionAttendance
		| { ok: true; status: number; body?: unknown };
	'sessionAttendances.list':
		| {
				data?: Array<FactorialTrainingsSessionAttendance> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'sessions.create':
		| FactorialTrainingsSession
		| { ok: true; status: number; body?: unknown };
	'sessions.delete':
		| FactorialTrainingsSession
		| { ok: true; status: number; body?: unknown };
	'sessions.get':
		| FactorialTrainingsSession
		| { ok: true; status: number; body?: unknown };
	'sessions.list':
		| {
				data?: Array<FactorialTrainingsSession> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'sessions.update':
		| FactorialTrainingsSession
		| { ok: true; status: number; body?: unknown };
	'shiftManagementShifts.bulkCreate':
		| Array<FactorialShiftManagementShift>
		| { ok: true; status: number; body?: unknown };
	'shiftManagementShifts.bulkDelete':
		| Array<FactorialShiftManagementShift>
		| { ok: true; status: number; body?: unknown };
	'shiftManagementShifts.create':
		| FactorialShiftManagementShift
		| { ok: true; status: number; body?: unknown };
	'shiftManagementShifts.delete':
		| FactorialShiftManagementShift
		| { ok: true; status: number; body?: unknown };
	'shiftManagementShifts.get':
		| FactorialShiftManagementShift
		| { ok: true; status: number; body?: unknown };
	'shiftManagementShifts.list':
		| {
				data?: Array<FactorialShiftManagementShift> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'shifts.autofill':
		| Array<FactorialAttendanceShift>
		| { ok: true; status: number; body?: unknown };
	'shifts.breakEnd':
		| FactorialAttendanceShift
		| { ok: true; status: number; body?: unknown };
	'shifts.breakStart':
		| FactorialAttendanceShift
		| { ok: true; status: number; body?: unknown };
	'shifts.clockIn':
		| FactorialAttendanceShift
		| { ok: true; status: number; body?: unknown };
	'shifts.clockOut':
		| FactorialAttendanceShift
		| { ok: true; status: number; body?: unknown };
	'shifts.create':
		| FactorialAttendanceShift
		| { ok: true; status: number; body?: unknown };
	'shifts.delete':
		| FactorialAttendanceShift
		| { ok: true; status: number; body?: unknown };
	'shifts.get':
		| FactorialAttendanceShift
		| { ok: true; status: number; body?: unknown };
	'shifts.list':
		| {
				data?: Array<FactorialAttendanceShift> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'shifts.toggleClock':
		| FactorialAttendanceShift
		| { ok: true; status: number; body?: unknown };
	'shifts.update':
		| FactorialAttendanceShift
		| { ok: true; status: number; body?: unknown };
	'spanishContractTypes.create':
		| FactorialContractsSpanishContractType
		| { ok: true; status: number; body?: unknown };
	'spanishContractTypes.get':
		| FactorialContractsSpanishContractType
		| { ok: true; status: number; body?: unknown };
	'spanishContractTypes.list':
		| {
				data?: Array<FactorialContractsSpanishContractType> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'spanishEducationLevels.create':
		| FactorialContractsSpanishEducationLevel
		| { ok: true; status: number; body?: unknown };
	'spanishEducationLevels.get':
		| FactorialContractsSpanishEducationLevel
		| { ok: true; status: number; body?: unknown };
	'spanishEducationLevels.list':
		| {
				data?: Array<FactorialContractsSpanishEducationLevel> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'spanishProfessionalCategories.create':
		| FactorialContractsSpanishProfessionalCategory
		| { ok: true; status: number; body?: unknown };
	'spanishProfessionalCategories.get':
		| FactorialContractsSpanishProfessionalCategory
		| { ok: true; status: number; body?: unknown };
	'spanishProfessionalCategories.list':
		| {
				data?: Array<FactorialContractsSpanishProfessionalCategory> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'spanishWorkingDayTypes.create':
		| FactorialContractsSpanishWorkingDayType
		| { ok: true; status: number; body?: unknown };
	'spanishWorkingDayTypes.get':
		| FactorialContractsSpanishWorkingDayType
		| { ok: true; status: number; body?: unknown };
	'spanishWorkingDayTypes.list':
		| {
				data?: Array<FactorialContractsSpanishWorkingDayType> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'splitCustomTimeRangeCategories.get':
		| FactorialTimeSettingsSplitCustomTimeRangeCategory
		| { ok: true; status: number; body?: unknown };
	'splitCustomTimeRangeCategories.list':
		| {
				data?: Array<FactorialTimeSettingsSplitCustomTimeRangeCategory> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'subprojects.create':
		| FactorialProjectManagementSubproject
		| { ok: true; status: number; body?: unknown };
	'subprojects.delete':
		| FactorialProjectManagementSubproject
		| { ok: true; status: number; body?: unknown };
	'subprojects.get':
		| FactorialProjectManagementSubproject
		| { ok: true; status: number; body?: unknown };
	'subprojects.list':
		| {
				data?: Array<FactorialProjectManagementSubproject> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'subprojects.rename':
		| FactorialProjectManagementSubproject
		| { ok: true; status: number; body?: unknown };
	'subprojects.update':
		| FactorialProjectManagementSubproject
		| { ok: true; status: number; body?: unknown };
	'summaries.get':
		| FactorialEmployeeUpdatesSummary
		| { ok: true; status: number; body?: unknown };
	'summaries.list':
		| {
				data?: Array<FactorialEmployeeUpdatesSummary> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'supplements.create':
		| FactorialPayrollSupplement
		| { ok: true; status: number; body?: unknown };
	'supplements.delete':
		| FactorialPayrollSupplement
		| { ok: true; status: number; body?: unknown };
	'supplements.get':
		| FactorialPayrollSupplement
		| { ok: true; status: number; body?: unknown };
	'supplements.list':
		| {
				data?: Array<FactorialPayrollSupplement> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'supplements.update':
		| FactorialPayrollSupplement
		| { ok: true; status: number; body?: unknown };
	'syncRuns.create':
		| FactorialIntegrationsSyncRun
		| { ok: true; status: number; body?: unknown };
	'syncRuns.get':
		| FactorialIntegrationsSyncRun
		| { ok: true; status: number; body?: unknown };
	'syncRuns.list':
		| {
				data?: Array<FactorialIntegrationsSyncRun> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'syncableStates.get':
		| FactorialIntegrationsSyncableState
		| { ok: true; status: number; body?: unknown };
	'syncableStates.list':
		| {
				data?: Array<FactorialIntegrationsSyncableState> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'syncableSyncRuns.bulkUpsert':
		| Array<FactorialIntegrationsSyncableSyncRun>
		| { ok: true; status: number; body?: unknown };
	'syncableSyncRuns.get':
		| FactorialIntegrationsSyncableSyncRun
		| { ok: true; status: number; body?: unknown };
	'syncableSyncRuns.list':
		| {
				data?: Array<FactorialIntegrationsSyncableSyncRun> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'syncableSyncRuns.update':
		| FactorialIntegrationsSyncableSyncRun
		| { ok: true; status: number; body?: unknown };
	'targetManagers.get':
		| FactorialPerformanceTargetManager
		| { ok: true; status: number; body?: unknown };
	'targetManagers.list':
		| {
				data?: Array<FactorialPerformanceTargetManager> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'taskFiles.delete':
		| FactorialTasksTaskFile
		| { ok: true; status: number; body?: unknown };
	'taskFiles.get':
		| FactorialTasksTaskFile
		| { ok: true; status: number; body?: unknown };
	'taskFiles.list':
		| {
				data?: Array<FactorialTasksTaskFile> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.bulkCreate':
		| Array<FactorialTasksTask>
		| { ok: true; status: number; body?: unknown };
	'tasks.bulkDelete':
		| Array<FactorialTasksTask>
		| { ok: true; status: number; body?: unknown };
	'tasks.bulkUpdate':
		| Array<FactorialTasksTask>
		| { ok: true; status: number; body?: unknown };
	'tasks.copy':
		| FactorialTasksTask
		| { ok: true; status: number; body?: unknown };
	'tasks.create':
		| FactorialTasksTask
		| { ok: true; status: number; body?: unknown };
	'tasks.createComment':
		| FactorialTasksTask
		| { ok: true; status: number; body?: unknown };
	'tasks.delete':
		| FactorialTasksTask
		| { ok: true; status: number; body?: unknown };
	'tasks.get':
		| FactorialTasksTask
		| { ok: true; status: number; body?: unknown };
	'tasks.list':
		| {
				data?: Array<FactorialTasksTask> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.update':
		| FactorialTasksTask
		| { ok: true; status: number; body?: unknown };
	'taxRates.create':
		| FactorialFinanceTaxRate
		| { ok: true; status: number; body?: unknown };
	'taxRates.get':
		| FactorialFinanceTaxRate
		| { ok: true; status: number; body?: unknown };
	'taxRates.list':
		| {
				data?: Array<FactorialFinanceTaxRate> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'taxRates.update':
		| FactorialFinanceTaxRate
		| { ok: true; status: number; body?: unknown };
	'taxTypes.create':
		| FactorialFinanceTaxType
		| { ok: true; status: number; body?: unknown };
	'taxTypes.get':
		| FactorialFinanceTaxType
		| { ok: true; status: number; body?: unknown };
	'taxTypes.list':
		| {
				data?: Array<FactorialFinanceTaxType> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'taxTypes.update':
		| FactorialFinanceTaxType
		| { ok: true; status: number; body?: unknown };
	'taxonomies.get':
		| FactorialContractsTaxonomy
		| { ok: true; status: number; body?: unknown };
	'taxonomies.list':
		| {
				data?: Array<FactorialContractsTaxonomy> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.create':
		| FactorialTeamsTeam
		| { ok: true; status: number; body?: unknown };
	'teams.delete':
		| FactorialTeamsTeam
		| { ok: true; status: number; body?: unknown };
	'teams.get':
		| FactorialTeamsTeam
		| { ok: true; status: number; body?: unknown };
	'teams.list':
		| {
				data?: Array<FactorialTeamsTeam> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.move':
		| FactorialTeamsTeam
		| { ok: true; status: number; body?: unknown };
	'teams.update':
		| FactorialTeamsTeam
		| { ok: true; status: number; body?: unknown };
	'terminations.get':
		| FactorialEmployeeUpdatesTermination
		| { ok: true; status: number; body?: unknown };
	'terminations.list':
		| {
				data?: Array<FactorialEmployeeUpdatesTermination> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeRecords.bulkDelete':
		| Array<FactorialProjectManagementTimeRecord>
		| { ok: true; status: number; body?: unknown };
	'timeRecords.bulkProcess':
		| Array<FactorialProjectManagementTimeRecord>
		| { ok: true; status: number; body?: unknown };
	'timeRecords.create':
		| FactorialProjectManagementTimeRecord
		| { ok: true; status: number; body?: unknown };
	'timeRecords.delete':
		| FactorialProjectManagementTimeRecord
		| { ok: true; status: number; body?: unknown };
	'timeRecords.get':
		| FactorialProjectManagementTimeRecord
		| { ok: true; status: number; body?: unknown };
	'timeRecords.list':
		| {
				data?: Array<FactorialProjectManagementTimeRecord> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeRecords.updateObservations':
		| FactorialProjectManagementTimeRecord
		| { ok: true; status: number; body?: unknown };
	'timeRecords.updateProjectWorker':
		| FactorialProjectManagementTimeRecord
		| { ok: true; status: number; body?: unknown };
	'timeSettingsBreakConfigurations.create':
		| FactorialTimeSettingsBreakConfiguration
		| { ok: true; status: number; body?: unknown };
	'timeSettingsBreakConfigurations.get':
		| FactorialTimeSettingsBreakConfiguration
		| { ok: true; status: number; body?: unknown };
	'timeSettingsBreakConfigurations.list':
		| {
				data?: Array<FactorialTimeSettingsBreakConfiguration> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'timeSettingsBreakConfigurations.update':
		| FactorialTimeSettingsBreakConfiguration
		| { ok: true; status: number; body?: unknown };
	'trainingClasses.create':
		| FactorialTrainingsTrainingClass
		| { ok: true; status: number; body?: unknown };
	'trainingClasses.delete':
		| FactorialTrainingsTrainingClass
		| { ok: true; status: number; body?: unknown };
	'trainingClasses.get':
		| FactorialTrainingsTrainingClass
		| { ok: true; status: number; body?: unknown };
	'trainingClasses.list':
		| {
				data?: Array<FactorialTrainingsTrainingClass> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'trainingClasses.update':
		| FactorialTrainingsTrainingClass
		| { ok: true; status: number; body?: unknown };
	'trainingMemberships.bulkCreate':
		| Array<FactorialTrainingsTrainingMembership>
		| { ok: true; status: number; body?: unknown };
	'trainingMemberships.bulkDestroy':
		| Array<FactorialTrainingsTrainingMembership>
		| { ok: true; status: number; body?: unknown };
	'trainingMemberships.get':
		| FactorialTrainingsTrainingMembership
		| { ok: true; status: number; body?: unknown };
	'trainingMemberships.list':
		| {
				data?: Array<FactorialTrainingsTrainingMembership> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'trainingMemberships.update':
		| FactorialTrainingsTrainingMembership
		| { ok: true; status: number; body?: unknown };
	'trainings.bulkDelete':
		| Array<FactorialTrainingsTraining>
		| { ok: true; status: number; body?: unknown };
	'trainings.bulkUpdateCatalog':
		| Array<FactorialTrainingsTraining>
		| { ok: true; status: number; body?: unknown };
	'trainings.create':
		| FactorialTrainingsTraining
		| { ok: true; status: number; body?: unknown };
	'trainings.delete':
		| FactorialTrainingsTraining
		| { ok: true; status: number; body?: unknown };
	'trainings.get':
		| FactorialTrainingsTraining
		| { ok: true; status: number; body?: unknown };
	'trainings.list':
		| {
				data?: Array<FactorialTrainingsTraining> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'trainings.update':
		| FactorialTrainingsTraining
		| { ok: true; status: number; body?: unknown };
	'trainings.updateStatus':
		| FactorialTrainingsTraining
		| { ok: true; status: number; body?: unknown };
	'trainingsCategories.create':
		| FactorialTrainingsCategory
		| { ok: true; status: number; body?: unknown };
	'trainingsCategories.delete':
		| FactorialTrainingsCategory
		| { ok: true; status: number; body?: unknown };
	'trainingsCategories.get':
		| FactorialTrainingsCategory
		| { ok: true; status: number; body?: unknown };
	'trainingsCategories.list':
		| {
				data?: Array<FactorialTrainingsCategory> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'transactions.get':
		| FactorialBankingTransaction
		| { ok: true; status: number; body?: unknown };
	'transactions.list':
		| {
				data?: Array<FactorialBankingTransaction> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'treeNodes.list':
		| {
				data?: Array<FactorialJobCatalogNode> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'types.get':
		| FactorialProcurementType
		| { ok: true; status: number; body?: unknown };
	'types.list':
		| {
				data?: Array<FactorialProcurementType> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'values.create':
		| FactorialCustomFieldsValue
		| { ok: true; status: number; body?: unknown };
	'values.get':
		| FactorialCustomFieldsValue
		| { ok: true; status: number; body?: unknown };
	'values.list':
		| {
				data?: Array<FactorialCustomFieldsValue> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'values.update':
		| FactorialCustomFieldsValue
		| { ok: true; status: number; body?: unknown };
	'webhookSubscriptions.create':
		| FactorialApiPublicWebhookSubscription
		| { ok: true; status: number; body?: unknown };
	'webhookSubscriptions.delete':
		| FactorialApiPublicWebhookSubscription
		| { ok: true; status: number; body?: unknown };
	'webhookSubscriptions.get':
		| FactorialApiPublicWebhookSubscription
		| { ok: true; status: number; body?: unknown };
	'webhookSubscriptions.list':
		| {
				data?: Array<FactorialApiPublicWebhookSubscription> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'webhookSubscriptions.update':
		| FactorialApiPublicWebhookSubscription
		| { ok: true; status: number; body?: unknown };
	'workAreas.archive':
		| FactorialLocationsWorkArea
		| { ok: true; status: number; body?: unknown };
	'workAreas.create':
		| FactorialLocationsWorkArea
		| { ok: true; status: number; body?: unknown };
	'workAreas.get':
		| FactorialLocationsWorkArea
		| { ok: true; status: number; body?: unknown };
	'workAreas.list':
		| {
				data?: Array<FactorialLocationsWorkArea> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workAreas.unarchive':
		| FactorialLocationsWorkArea
		| { ok: true; status: number; body?: unknown };
	'workAreas.update':
		| FactorialLocationsWorkArea
		| { ok: true; status: number; body?: unknown };
	'workedTimes.get':
		| FactorialAttendanceWorkedTime
		| { ok: true; status: number; body?: unknown };
	'workedTimes.list':
		| {
				data?: Array<FactorialAttendanceWorkedTime> | null;
				meta?: FactorialPagedIndexMeta | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
