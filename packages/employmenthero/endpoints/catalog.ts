// Generated with endpoints/operation-types.ts from Employmenthero's OpenAPI spec:
// one entry per operation in employmenthero-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { employmentheroSchemaEntry } from './openapi-schema';
import { createEmploymentheroOperation as op } from './operations';

export const employmentheroEndpointsNested = {
	asset: {
		assign: op('asset.assign'),
		bulkAssign: op('asset.bulkAssign'),
		create: op('asset.create'),
		delete: op('asset.delete'),
		dispose: op('asset.dispose'),
		get: op('asset.get'),
		getAssignmentHistory: op('asset.getAssignmentHistory'),
		list: op('asset.list'),
		reassign: op('asset.reassign'),
		return: op('asset.return'),
		update: op('asset.update'),
	},
	assetCategory: {
		create: op('assetCategory.create'),
		delete: op('assetCategory.delete'),
		list: op('assetCategory.list'),
		update: op('assetCategory.update'),
	},
	assetCustomField: {
		create: op('assetCustomField.create'),
		delete: op('assetCustomField.delete'),
		list: op('assetCustomField.list'),
		update: op('assetCustomField.update'),
	},
	awardClassification: {
		list: op('awardClassification.list'),
	},
	benefit: {
		list: op('benefit.list'),
	},
	benefitsAndPerksOrder: {
		get: op('benefitsAndPerksOrder.get'),
		list: op('benefitsAndPerksOrder.list'),
	},
	certification: {
		create: op('certification.create'),
		delete: op('certification.delete'),
		get: op('certification.get'),
		list: op('certification.list'),
		listByPollingStatus: op('certification.listByPollingStatus'),
		update: op('certification.update'),
		updateMany: op('certification.updateMany'),
	},
	clockEvent: {
		clockIn: op('clockEvent.clockIn'),
		clockOut: op('clockEvent.clockOut'),
	},
	complianceDocumentTag: {
		archive: op('complianceDocumentTag.archive'),
		create: op('complianceDocumentTag.create'),
		list: op('complianceDocumentTag.list'),
		update: op('complianceDocumentTag.update'),
	},
	contractorJobHistory: {
		create: op('contractorJobHistory.create'),
		delete: op('contractorJobHistory.delete'),
		list: op('contractorJobHistory.list'),
		update: op('contractorJobHistory.update'),
	},
	contractorUnavailability: {
		create: op('contractorUnavailability.create'),
		delete: op('contractorUnavailability.delete'),
		get: op('contractorUnavailability.get'),
		list: op('contractorUnavailability.list'),
		update: op('contractorUnavailability.update'),
	},
	costCentres: {
		create: op('costCentres.create'),
		delete: op('costCentres.delete'),
		list: op('costCentres.list'),
		update: op('costCentres.update'),
		updateMany: op('costCentres.updateMany'),
	},
	customField: {
		create: op('customField.create'),
		delete: op('customField.delete'),
		get: op('customField.get'),
		list: op('customField.list'),
		update: op('customField.update'),
	},
	customSurvey: {
		archive: op('customSurvey.archive'),
		create: op('customSurvey.create'),
		delete: op('customSurvey.delete'),
		get: op('customSurvey.get'),
		list: op('customSurvey.list'),
		listByResponses: op('customSurvey.listByResponses'),
		listByResults: op('customSurvey.listByResults'),
		publish: op('customSurvey.publish'),
		update: op('customSurvey.update'),
	},
	departments: {
		create: op('departments.create'),
		disable: op('departments.disable'),
		enable: op('departments.enable'),
		get: op('departments.get'),
		list: op('departments.list'),
		update: op('departments.update'),
	},
	disciplinarySummary: {
		getSummary: op('disciplinarySummary.getSummary'),
	},
	document: {
		list: op('document.list'),
	},
	emergencyContact: {
		create: op('emergencyContact.create'),
		delete: op('emergencyContact.delete'),
		list: op('emergencyContact.list'),
		listByEmergencyContacts: op('emergencyContact.listByEmergencyContacts'),
		update: op('emergencyContact.update'),
	},
	employeeBenefit: {
		create: op('employeeBenefit.create'),
		delete: op('employeeBenefit.delete'),
		list: op('employeeBenefit.list'),
		listByEmployeeBenefits: op('employeeBenefit.listByEmployeeBenefits'),
		update: op('employeeBenefit.update'),
	},
	employeeCertificationDetail: {
		list: op('employeeCertificationDetail.list'),
		update: op('employeeCertificationDetail.update'),
	},
	employeeCustomField: {
		bulk: op('employeeCustomField.bulk'),
		list: op('employeeCustomField.list'),
		update: op('employeeCustomField.update'),
	},
	employeeDisciplinary: {
		list: op('employeeDisciplinary.list'),
	},
	employeePolicy: {
		list: op('employeePolicy.list'),
	},
	employees: {
		delete: op('employees.delete'),
		get: op('employees.get'),
		list: op('employees.list'),
		listByPollingStatus: op('employees.listByPollingStatus'),
		offboard: op('employees.offboard'),
		pollingOnboardEmployee: op('employees.pollingOnboardEmployee'),
		quickAdd: op('employees.quickAdd'),
		quickAddContractor: op('employees.quickAddContractor'),
		updateMany: op('employees.updateMany'),
		updateManyByContractorDetails: op(
			'employees.updateManyByContractorDetails',
		),
	},
	employingEntity: {
		list: op('employingEntity.list'),
	},
	employmentHistory: {
		create: op('employmentHistory.create'),
		delete: op('employmentHistory.delete'),
		list: op('employmentHistory.list'),
		update: op('employmentHistory.update'),
	},
	exitInterview: {
		create: op('exitInterview.create'),
		delete: op('exitInterview.delete'),
		get: op('exitInterview.get'),
		list: op('exitInterview.list'),
		publish: op('exitInterview.publish'),
		update: op('exitInterview.update'),
	},
	form: {
		approve: op('form.approve'),
		archive: op('form.archive'),
		assign: op('form.assign'),
		close: op('form.close'),
		create: op('form.create'),
		decline: op('form.decline'),
		delete: op('form.delete'),
		get: op('form.get'),
		getByResponses: op('form.getByResponses'),
		list: op('form.list'),
		listByAssignments: op('form.listByAssignments'),
		listByFormResponses: op('form.listByFormResponses'),
		listByResponses: op('form.listByResponses'),
		publish: op('form.publish'),
		update: op('form.update'),
	},
	formCategory: {
		create: op('formCategory.create'),
		delete: op('formCategory.delete'),
		list: op('formCategory.list'),
		update: op('formCategory.update'),
	},
	formTemplate: {
		create: op('formTemplate.create'),
		delete: op('formTemplate.delete'),
		get: op('formTemplate.get'),
		list: op('formTemplate.list'),
		update: op('formTemplate.update'),
	},
	goal: {
		create: op('goal.create'),
		createByKeyResults: op('goal.createByKeyResults'),
		delete: op('goal.delete'),
		deleteByGoals: op('goal.deleteByGoals'),
		get: op('goal.get'),
		getByKeyResults: op('goal.getByKeyResults'),
		list: op('goal.list'),
		listByComments: op('goal.listByComments'),
		listByKeyResults: op('goal.listByKeyResults'),
		update: op('goal.update'),
		updateByKeyResults: op('goal.updateByKeyResults'),
		updateMany: op('goal.updateMany'),
		updateManyByArchiveStatus: op('goal.updateManyByArchiveStatus'),
		updateManyByStatus: op('goal.updateManyByStatus'),
		updateManyByStatusPatch: op('goal.updateManyByStatusPatch'),
	},
	happinessSurvey: {
		configuration: op('happinessSurvey.configuration'),
		get: op('happinessSurvey.get'),
		getConfiguration: op('happinessSurvey.getConfiguration'),
		list: op('happinessSurvey.list'),
		listByAnswers: op('happinessSurvey.listByAnswers'),
	},
	inductionContent: {
		create: op('inductionContent.create'),
		delete: op('inductionContent.delete'),
		get: op('inductionContent.get'),
		list: op('inductionContent.list'),
		share: op('inductionContent.share'),
		update: op('inductionContent.update'),
	},
	kioskMember: {
		list: op('kioskMember.list'),
		updateMany: op('kioskMember.updateMany'),
		updateManyByBulkRevokeAccess: op(
			'kioskMember.updateManyByBulkRevokeAccess',
		),
	},
	labourRule: {
		create: op('labourRule.create'),
		delete: op('labourRule.delete'),
		get: op('labourRule.get'),
		list: op('labourRule.list'),
		listByMetrics: op('labourRule.listByMetrics'),
		update: op('labourRule.update'),
	},
	leaveBalance: {
		bulk: op('leaveBalance.bulk'),
		list: op('leaveBalance.list'),
		update: op('leaveBalance.update'),
	},
	leaveCategories: {
		list: op('leaveCategories.list'),
	},
	leaveRequests: {
		approve: op('leaveRequests.approve'),
		create: op('leaveRequests.create'),
		decline: op('leaveRequests.decline'),
		delete: op('leaveRequests.delete'),
		get: op('leaveRequests.get'),
		list: op('leaveRequests.list'),
		listByLeaveRequests: op('leaveRequests.listByLeaveRequests'),
		update: op('leaveRequests.update'),
	},
	oneOnOne: {
		cancel: op('oneOnOne.cancel'),
		create: op('oneOnOne.create'),
		delete: op('oneOnOne.delete'),
		get: op('oneOnOne.get'),
		list: op('oneOnOne.list'),
		listBySessions: op('oneOnOne.listBySessions'),
		update: op('oneOnOne.update'),
	},
	organisations: {
		get: op('organisations.get'),
		list: op('organisations.list'),
	},
	payCategory: {
		list: op('payCategory.list'),
	},
	payDetail: {
		create: op('payDetail.create'),
		list: op('payDetail.list'),
		updateMany: op('payDetail.updateMany'),
	},
	performanceReview: {
		create: op('performanceReview.create'),
		delete: op('performanceReview.delete'),
		get: op('performanceReview.get'),
		list: op('performanceReview.list'),
		listByParticipants: op('performanceReview.listByParticipants'),
		listByResults: op('performanceReview.listByResults'),
		update: op('performanceReview.update'),
	},
	policy: {
		archive: op('policy.archive'),
		delete: op('policy.delete'),
		get: op('policy.get'),
		list: op('policy.list'),
		listByAcknowledgements: op('policy.listByAcknowledgements'),
		remind: op('policy.remind'),
		remindAll: op('policy.remindAll'),
		share: op('policy.share'),
		unarchive: op('policy.unarchive'),
	},
	positions: {
		create: op('positions.create'),
		disable: op('positions.disable'),
		enable: op('positions.enable'),
		get: op('positions.get'),
		list: op('positions.list'),
		update: op('positions.update'),
	},
	primaryContacts: {
		list: op('primaryContacts.list'),
		updateMany: op('primaryContacts.updateMany'),
	},
	publicHolidayCalendar: {
		create: op('publicHolidayCalendar.create'),
		delete: op('publicHolidayCalendar.delete'),
		get: op('publicHolidayCalendar.get'),
		list: op('publicHolidayCalendar.list'),
		listByTemplates: op('publicHolidayCalendar.listByTemplates'),
		update: op('publicHolidayCalendar.update'),
		updateByPublicHolidayCalendars: op(
			'publicHolidayCalendar.updateByPublicHolidayCalendars',
		),
	},
	rosterTemplate: {
		apply: op('rosterTemplate.apply'),
		create: op('rosterTemplate.create'),
		delete: op('rosterTemplate.delete'),
		get: op('rosterTemplate.get'),
		list: op('rosterTemplate.list'),
	},
	rosteredShifts: {
		bulkCreate: op('rosteredShifts.bulkCreate'),
		bulkDestroy: op('rosteredShifts.bulkDestroy'),
		bulkPublish: op('rosteredShifts.bulkPublish'),
		bulkUnpublish: op('rosteredShifts.bulkUnpublish'),
		get: op('rosteredShifts.get'),
		getByJobStatus: op('rosteredShifts.getByJobStatus'),
		getCost: op('rosteredShifts.getCost'),
		list: op('rosteredShifts.list'),
		listByRoles: op('rosteredShifts.listByRoles'),
		update: op('rosteredShifts.update'),
	},
	salesData: {
		create: op('salesData.create'),
		list: op('salesData.list'),
	},
	surveyTemplate: {
		create: op('surveyTemplate.create'),
		delete: op('surveyTemplate.delete'),
		get: op('surveyTemplate.get'),
		list: op('surveyTemplate.list'),
		update: op('surveyTemplate.update'),
	},
	talentAssessment: {
		create: op('talentAssessment.create'),
		list: op('talentAssessment.list'),
		listByTalentAssessment: op('talentAssessment.listByTalentAssessment'),
		listByTalentAssessments: op('talentAssessment.listByTalentAssessments'),
		update: op('talentAssessment.update'),
	},
	teams: {
		list: op('teams.list'),
		listByEmployees: op('teams.listByEmployees'),
	},
	timesheets: {
		approve: op('timesheets.approve'),
		bulkApprove: op('timesheets.bulkApprove'),
		bulkDecline: op('timesheets.bulkDecline'),
		create: op('timesheets.create'),
		decline: op('timesheets.decline'),
		delete: op('timesheets.delete'),
		list: op('timesheets.list'),
		listByTimesheetEntries: op('timesheets.listByTimesheetEntries'),
		update: op('timesheets.update'),
	},
	unavailability: {
		get: op('unavailability.get'),
		list: op('unavailability.list'),
	},
	userInfo: {
		list: op('userInfo.list'),
	},
	workLocations: {
		list: op('workLocations.list'),
	},
	workSites: {
		create: op('workSites.create'),
		disable: op('workSites.disable'),
		enable: op('workSites.enable'),
		list: op('workSites.list'),
		update: op('workSites.update'),
	},
	workType: {
		list: op('workType.list'),
	},
	workplaceIncident: {
		close: op('workplaceIncident.close'),
		create: op('workplaceIncident.create'),
		delete: op('workplaceIncident.delete'),
		get: op('workplaceIncident.get'),
		list: op('workplaceIncident.list'),
		update: op('workplaceIncident.update'),
		updateReview: op('workplaceIncident.updateReview'),
	},
} as const;

export const employmentheroEndpointSchemas = {
	'asset.assign': employmentheroSchemaEntry('asset.assign'),
	'asset.bulkAssign': employmentheroSchemaEntry('asset.bulkAssign'),
	'asset.create': employmentheroSchemaEntry('asset.create'),
	'asset.delete': employmentheroSchemaEntry('asset.delete'),
	'asset.dispose': employmentheroSchemaEntry('asset.dispose'),
	'asset.get': employmentheroSchemaEntry('asset.get'),
	'asset.getAssignmentHistory': employmentheroSchemaEntry(
		'asset.getAssignmentHistory',
	),
	'asset.list': employmentheroSchemaEntry('asset.list'),
	'asset.reassign': employmentheroSchemaEntry('asset.reassign'),
	'asset.return': employmentheroSchemaEntry('asset.return'),
	'asset.update': employmentheroSchemaEntry('asset.update'),
	'assetCategory.create': employmentheroSchemaEntry('assetCategory.create'),
	'assetCategory.delete': employmentheroSchemaEntry('assetCategory.delete'),
	'assetCategory.list': employmentheroSchemaEntry('assetCategory.list'),
	'assetCategory.update': employmentheroSchemaEntry('assetCategory.update'),
	'assetCustomField.create': employmentheroSchemaEntry(
		'assetCustomField.create',
	),
	'assetCustomField.delete': employmentheroSchemaEntry(
		'assetCustomField.delete',
	),
	'assetCustomField.list': employmentheroSchemaEntry('assetCustomField.list'),
	'assetCustomField.update': employmentheroSchemaEntry(
		'assetCustomField.update',
	),
	'awardClassification.list': employmentheroSchemaEntry(
		'awardClassification.list',
	),
	'benefit.list': employmentheroSchemaEntry('benefit.list'),
	'benefitsAndPerksOrder.get': employmentheroSchemaEntry(
		'benefitsAndPerksOrder.get',
	),
	'benefitsAndPerksOrder.list': employmentheroSchemaEntry(
		'benefitsAndPerksOrder.list',
	),
	'certification.create': employmentheroSchemaEntry('certification.create'),
	'certification.delete': employmentheroSchemaEntry('certification.delete'),
	'certification.get': employmentheroSchemaEntry('certification.get'),
	'certification.list': employmentheroSchemaEntry('certification.list'),
	'certification.listByPollingStatus': employmentheroSchemaEntry(
		'certification.listByPollingStatus',
	),
	'certification.update': employmentheroSchemaEntry('certification.update'),
	'certification.updateMany': employmentheroSchemaEntry(
		'certification.updateMany',
	),
	'clockEvent.clockIn': employmentheroSchemaEntry('clockEvent.clockIn'),
	'clockEvent.clockOut': employmentheroSchemaEntry('clockEvent.clockOut'),
	'complianceDocumentTag.archive': employmentheroSchemaEntry(
		'complianceDocumentTag.archive',
	),
	'complianceDocumentTag.create': employmentheroSchemaEntry(
		'complianceDocumentTag.create',
	),
	'complianceDocumentTag.list': employmentheroSchemaEntry(
		'complianceDocumentTag.list',
	),
	'complianceDocumentTag.update': employmentheroSchemaEntry(
		'complianceDocumentTag.update',
	),
	'contractorJobHistory.create': employmentheroSchemaEntry(
		'contractorJobHistory.create',
	),
	'contractorJobHistory.delete': employmentheroSchemaEntry(
		'contractorJobHistory.delete',
	),
	'contractorJobHistory.list': employmentheroSchemaEntry(
		'contractorJobHistory.list',
	),
	'contractorJobHistory.update': employmentheroSchemaEntry(
		'contractorJobHistory.update',
	),
	'contractorUnavailability.create': employmentheroSchemaEntry(
		'contractorUnavailability.create',
	),
	'contractorUnavailability.delete': employmentheroSchemaEntry(
		'contractorUnavailability.delete',
	),
	'contractorUnavailability.get': employmentheroSchemaEntry(
		'contractorUnavailability.get',
	),
	'contractorUnavailability.list': employmentheroSchemaEntry(
		'contractorUnavailability.list',
	),
	'contractorUnavailability.update': employmentheroSchemaEntry(
		'contractorUnavailability.update',
	),
	'costCentres.create': employmentheroSchemaEntry('costCentres.create'),
	'costCentres.delete': employmentheroSchemaEntry('costCentres.delete'),
	'costCentres.list': employmentheroSchemaEntry('costCentres.list'),
	'costCentres.update': employmentheroSchemaEntry('costCentres.update'),
	'costCentres.updateMany': employmentheroSchemaEntry('costCentres.updateMany'),
	'customField.create': employmentheroSchemaEntry('customField.create'),
	'customField.delete': employmentheroSchemaEntry('customField.delete'),
	'customField.get': employmentheroSchemaEntry('customField.get'),
	'customField.list': employmentheroSchemaEntry('customField.list'),
	'customField.update': employmentheroSchemaEntry('customField.update'),
	'customSurvey.archive': employmentheroSchemaEntry('customSurvey.archive'),
	'customSurvey.create': employmentheroSchemaEntry('customSurvey.create'),
	'customSurvey.delete': employmentheroSchemaEntry('customSurvey.delete'),
	'customSurvey.get': employmentheroSchemaEntry('customSurvey.get'),
	'customSurvey.list': employmentheroSchemaEntry('customSurvey.list'),
	'customSurvey.listByResponses': employmentheroSchemaEntry(
		'customSurvey.listByResponses',
	),
	'customSurvey.listByResults': employmentheroSchemaEntry(
		'customSurvey.listByResults',
	),
	'customSurvey.publish': employmentheroSchemaEntry('customSurvey.publish'),
	'customSurvey.update': employmentheroSchemaEntry('customSurvey.update'),
	'departments.create': employmentheroSchemaEntry('departments.create'),
	'departments.disable': employmentheroSchemaEntry('departments.disable'),
	'departments.enable': employmentheroSchemaEntry('departments.enable'),
	'departments.get': employmentheroSchemaEntry('departments.get'),
	'departments.list': employmentheroSchemaEntry('departments.list'),
	'departments.update': employmentheroSchemaEntry('departments.update'),
	'disciplinarySummary.getSummary': employmentheroSchemaEntry(
		'disciplinarySummary.getSummary',
	),
	'document.list': employmentheroSchemaEntry('document.list'),
	'emergencyContact.create': employmentheroSchemaEntry(
		'emergencyContact.create',
	),
	'emergencyContact.delete': employmentheroSchemaEntry(
		'emergencyContact.delete',
	),
	'emergencyContact.list': employmentheroSchemaEntry('emergencyContact.list'),
	'emergencyContact.listByEmergencyContacts': employmentheroSchemaEntry(
		'emergencyContact.listByEmergencyContacts',
	),
	'emergencyContact.update': employmentheroSchemaEntry(
		'emergencyContact.update',
	),
	'employeeBenefit.create': employmentheroSchemaEntry('employeeBenefit.create'),
	'employeeBenefit.delete': employmentheroSchemaEntry('employeeBenefit.delete'),
	'employeeBenefit.list': employmentheroSchemaEntry('employeeBenefit.list'),
	'employeeBenefit.listByEmployeeBenefits': employmentheroSchemaEntry(
		'employeeBenefit.listByEmployeeBenefits',
	),
	'employeeBenefit.update': employmentheroSchemaEntry('employeeBenefit.update'),
	'employeeCertificationDetail.list': employmentheroSchemaEntry(
		'employeeCertificationDetail.list',
	),
	'employeeCertificationDetail.update': employmentheroSchemaEntry(
		'employeeCertificationDetail.update',
	),
	'employeeCustomField.bulk': employmentheroSchemaEntry(
		'employeeCustomField.bulk',
	),
	'employeeCustomField.list': employmentheroSchemaEntry(
		'employeeCustomField.list',
	),
	'employeeCustomField.update': employmentheroSchemaEntry(
		'employeeCustomField.update',
	),
	'employeeDisciplinary.list': employmentheroSchemaEntry(
		'employeeDisciplinary.list',
	),
	'employeePolicy.list': employmentheroSchemaEntry('employeePolicy.list'),
	'employees.delete': employmentheroSchemaEntry('employees.delete'),
	'employees.get': employmentheroSchemaEntry('employees.get'),
	'employees.list': employmentheroSchemaEntry('employees.list'),
	'employees.listByPollingStatus': employmentheroSchemaEntry(
		'employees.listByPollingStatus',
	),
	'employees.offboard': employmentheroSchemaEntry('employees.offboard'),
	'employees.pollingOnboardEmployee': employmentheroSchemaEntry(
		'employees.pollingOnboardEmployee',
	),
	'employees.quickAdd': employmentheroSchemaEntry('employees.quickAdd'),
	'employees.quickAddContractor': employmentheroSchemaEntry(
		'employees.quickAddContractor',
	),
	'employees.updateMany': employmentheroSchemaEntry('employees.updateMany'),
	'employees.updateManyByContractorDetails': employmentheroSchemaEntry(
		'employees.updateManyByContractorDetails',
	),
	'employingEntity.list': employmentheroSchemaEntry('employingEntity.list'),
	'employmentHistory.create': employmentheroSchemaEntry(
		'employmentHistory.create',
	),
	'employmentHistory.delete': employmentheroSchemaEntry(
		'employmentHistory.delete',
	),
	'employmentHistory.list': employmentheroSchemaEntry('employmentHistory.list'),
	'employmentHistory.update': employmentheroSchemaEntry(
		'employmentHistory.update',
	),
	'exitInterview.create': employmentheroSchemaEntry('exitInterview.create'),
	'exitInterview.delete': employmentheroSchemaEntry('exitInterview.delete'),
	'exitInterview.get': employmentheroSchemaEntry('exitInterview.get'),
	'exitInterview.list': employmentheroSchemaEntry('exitInterview.list'),
	'exitInterview.publish': employmentheroSchemaEntry('exitInterview.publish'),
	'exitInterview.update': employmentheroSchemaEntry('exitInterview.update'),
	'form.approve': employmentheroSchemaEntry('form.approve'),
	'form.archive': employmentheroSchemaEntry('form.archive'),
	'form.assign': employmentheroSchemaEntry('form.assign'),
	'form.close': employmentheroSchemaEntry('form.close'),
	'form.create': employmentheroSchemaEntry('form.create'),
	'form.decline': employmentheroSchemaEntry('form.decline'),
	'form.delete': employmentheroSchemaEntry('form.delete'),
	'form.get': employmentheroSchemaEntry('form.get'),
	'form.getByResponses': employmentheroSchemaEntry('form.getByResponses'),
	'form.list': employmentheroSchemaEntry('form.list'),
	'form.listByAssignments': employmentheroSchemaEntry('form.listByAssignments'),
	'form.listByFormResponses': employmentheroSchemaEntry(
		'form.listByFormResponses',
	),
	'form.listByResponses': employmentheroSchemaEntry('form.listByResponses'),
	'form.publish': employmentheroSchemaEntry('form.publish'),
	'form.update': employmentheroSchemaEntry('form.update'),
	'formCategory.create': employmentheroSchemaEntry('formCategory.create'),
	'formCategory.delete': employmentheroSchemaEntry('formCategory.delete'),
	'formCategory.list': employmentheroSchemaEntry('formCategory.list'),
	'formCategory.update': employmentheroSchemaEntry('formCategory.update'),
	'formTemplate.create': employmentheroSchemaEntry('formTemplate.create'),
	'formTemplate.delete': employmentheroSchemaEntry('formTemplate.delete'),
	'formTemplate.get': employmentheroSchemaEntry('formTemplate.get'),
	'formTemplate.list': employmentheroSchemaEntry('formTemplate.list'),
	'formTemplate.update': employmentheroSchemaEntry('formTemplate.update'),
	'goal.create': employmentheroSchemaEntry('goal.create'),
	'goal.createByKeyResults': employmentheroSchemaEntry(
		'goal.createByKeyResults',
	),
	'goal.delete': employmentheroSchemaEntry('goal.delete'),
	'goal.deleteByGoals': employmentheroSchemaEntry('goal.deleteByGoals'),
	'goal.get': employmentheroSchemaEntry('goal.get'),
	'goal.getByKeyResults': employmentheroSchemaEntry('goal.getByKeyResults'),
	'goal.list': employmentheroSchemaEntry('goal.list'),
	'goal.listByComments': employmentheroSchemaEntry('goal.listByComments'),
	'goal.listByKeyResults': employmentheroSchemaEntry('goal.listByKeyResults'),
	'goal.update': employmentheroSchemaEntry('goal.update'),
	'goal.updateByKeyResults': employmentheroSchemaEntry(
		'goal.updateByKeyResults',
	),
	'goal.updateMany': employmentheroSchemaEntry('goal.updateMany'),
	'goal.updateManyByArchiveStatus': employmentheroSchemaEntry(
		'goal.updateManyByArchiveStatus',
	),
	'goal.updateManyByStatus': employmentheroSchemaEntry(
		'goal.updateManyByStatus',
	),
	'goal.updateManyByStatusPatch': employmentheroSchemaEntry(
		'goal.updateManyByStatusPatch',
	),
	'happinessSurvey.configuration': employmentheroSchemaEntry(
		'happinessSurvey.configuration',
	),
	'happinessSurvey.get': employmentheroSchemaEntry('happinessSurvey.get'),
	'happinessSurvey.getConfiguration': employmentheroSchemaEntry(
		'happinessSurvey.getConfiguration',
	),
	'happinessSurvey.list': employmentheroSchemaEntry('happinessSurvey.list'),
	'happinessSurvey.listByAnswers': employmentheroSchemaEntry(
		'happinessSurvey.listByAnswers',
	),
	'inductionContent.create': employmentheroSchemaEntry(
		'inductionContent.create',
	),
	'inductionContent.delete': employmentheroSchemaEntry(
		'inductionContent.delete',
	),
	'inductionContent.get': employmentheroSchemaEntry('inductionContent.get'),
	'inductionContent.list': employmentheroSchemaEntry('inductionContent.list'),
	'inductionContent.share': employmentheroSchemaEntry('inductionContent.share'),
	'inductionContent.update': employmentheroSchemaEntry(
		'inductionContent.update',
	),
	'kioskMember.list': employmentheroSchemaEntry('kioskMember.list'),
	'kioskMember.updateMany': employmentheroSchemaEntry('kioskMember.updateMany'),
	'kioskMember.updateManyByBulkRevokeAccess': employmentheroSchemaEntry(
		'kioskMember.updateManyByBulkRevokeAccess',
	),
	'labourRule.create': employmentheroSchemaEntry('labourRule.create'),
	'labourRule.delete': employmentheroSchemaEntry('labourRule.delete'),
	'labourRule.get': employmentheroSchemaEntry('labourRule.get'),
	'labourRule.list': employmentheroSchemaEntry('labourRule.list'),
	'labourRule.listByMetrics': employmentheroSchemaEntry(
		'labourRule.listByMetrics',
	),
	'labourRule.update': employmentheroSchemaEntry('labourRule.update'),
	'leaveBalance.bulk': employmentheroSchemaEntry('leaveBalance.bulk'),
	'leaveBalance.list': employmentheroSchemaEntry('leaveBalance.list'),
	'leaveBalance.update': employmentheroSchemaEntry('leaveBalance.update'),
	'leaveCategories.list': employmentheroSchemaEntry('leaveCategories.list'),
	'leaveRequests.approve': employmentheroSchemaEntry('leaveRequests.approve'),
	'leaveRequests.create': employmentheroSchemaEntry('leaveRequests.create'),
	'leaveRequests.decline': employmentheroSchemaEntry('leaveRequests.decline'),
	'leaveRequests.delete': employmentheroSchemaEntry('leaveRequests.delete'),
	'leaveRequests.get': employmentheroSchemaEntry('leaveRequests.get'),
	'leaveRequests.list': employmentheroSchemaEntry('leaveRequests.list'),
	'leaveRequests.listByLeaveRequests': employmentheroSchemaEntry(
		'leaveRequests.listByLeaveRequests',
	),
	'leaveRequests.update': employmentheroSchemaEntry('leaveRequests.update'),
	'oneOnOne.cancel': employmentheroSchemaEntry('oneOnOne.cancel'),
	'oneOnOne.create': employmentheroSchemaEntry('oneOnOne.create'),
	'oneOnOne.delete': employmentheroSchemaEntry('oneOnOne.delete'),
	'oneOnOne.get': employmentheroSchemaEntry('oneOnOne.get'),
	'oneOnOne.list': employmentheroSchemaEntry('oneOnOne.list'),
	'oneOnOne.listBySessions': employmentheroSchemaEntry(
		'oneOnOne.listBySessions',
	),
	'oneOnOne.update': employmentheroSchemaEntry('oneOnOne.update'),
	'organisations.get': employmentheroSchemaEntry('organisations.get'),
	'organisations.list': employmentheroSchemaEntry('organisations.list'),
	'payCategory.list': employmentheroSchemaEntry('payCategory.list'),
	'payDetail.create': employmentheroSchemaEntry('payDetail.create'),
	'payDetail.list': employmentheroSchemaEntry('payDetail.list'),
	'payDetail.updateMany': employmentheroSchemaEntry('payDetail.updateMany'),
	'performanceReview.create': employmentheroSchemaEntry(
		'performanceReview.create',
	),
	'performanceReview.delete': employmentheroSchemaEntry(
		'performanceReview.delete',
	),
	'performanceReview.get': employmentheroSchemaEntry('performanceReview.get'),
	'performanceReview.list': employmentheroSchemaEntry('performanceReview.list'),
	'performanceReview.listByParticipants': employmentheroSchemaEntry(
		'performanceReview.listByParticipants',
	),
	'performanceReview.listByResults': employmentheroSchemaEntry(
		'performanceReview.listByResults',
	),
	'performanceReview.update': employmentheroSchemaEntry(
		'performanceReview.update',
	),
	'policy.archive': employmentheroSchemaEntry('policy.archive'),
	'policy.delete': employmentheroSchemaEntry('policy.delete'),
	'policy.get': employmentheroSchemaEntry('policy.get'),
	'policy.list': employmentheroSchemaEntry('policy.list'),
	'policy.listByAcknowledgements': employmentheroSchemaEntry(
		'policy.listByAcknowledgements',
	),
	'policy.remind': employmentheroSchemaEntry('policy.remind'),
	'policy.remindAll': employmentheroSchemaEntry('policy.remindAll'),
	'policy.share': employmentheroSchemaEntry('policy.share'),
	'policy.unarchive': employmentheroSchemaEntry('policy.unarchive'),
	'positions.create': employmentheroSchemaEntry('positions.create'),
	'positions.disable': employmentheroSchemaEntry('positions.disable'),
	'positions.enable': employmentheroSchemaEntry('positions.enable'),
	'positions.get': employmentheroSchemaEntry('positions.get'),
	'positions.list': employmentheroSchemaEntry('positions.list'),
	'positions.update': employmentheroSchemaEntry('positions.update'),
	'primaryContacts.list': employmentheroSchemaEntry('primaryContacts.list'),
	'primaryContacts.updateMany': employmentheroSchemaEntry(
		'primaryContacts.updateMany',
	),
	'publicHolidayCalendar.create': employmentheroSchemaEntry(
		'publicHolidayCalendar.create',
	),
	'publicHolidayCalendar.delete': employmentheroSchemaEntry(
		'publicHolidayCalendar.delete',
	),
	'publicHolidayCalendar.get': employmentheroSchemaEntry(
		'publicHolidayCalendar.get',
	),
	'publicHolidayCalendar.list': employmentheroSchemaEntry(
		'publicHolidayCalendar.list',
	),
	'publicHolidayCalendar.listByTemplates': employmentheroSchemaEntry(
		'publicHolidayCalendar.listByTemplates',
	),
	'publicHolidayCalendar.update': employmentheroSchemaEntry(
		'publicHolidayCalendar.update',
	),
	'publicHolidayCalendar.updateByPublicHolidayCalendars':
		employmentheroSchemaEntry(
			'publicHolidayCalendar.updateByPublicHolidayCalendars',
		),
	'rosterTemplate.apply': employmentheroSchemaEntry('rosterTemplate.apply'),
	'rosterTemplate.create': employmentheroSchemaEntry('rosterTemplate.create'),
	'rosterTemplate.delete': employmentheroSchemaEntry('rosterTemplate.delete'),
	'rosterTemplate.get': employmentheroSchemaEntry('rosterTemplate.get'),
	'rosterTemplate.list': employmentheroSchemaEntry('rosterTemplate.list'),
	'rosteredShifts.bulkCreate': employmentheroSchemaEntry(
		'rosteredShifts.bulkCreate',
	),
	'rosteredShifts.bulkDestroy': employmentheroSchemaEntry(
		'rosteredShifts.bulkDestroy',
	),
	'rosteredShifts.bulkPublish': employmentheroSchemaEntry(
		'rosteredShifts.bulkPublish',
	),
	'rosteredShifts.bulkUnpublish': employmentheroSchemaEntry(
		'rosteredShifts.bulkUnpublish',
	),
	'rosteredShifts.get': employmentheroSchemaEntry('rosteredShifts.get'),
	'rosteredShifts.getByJobStatus': employmentheroSchemaEntry(
		'rosteredShifts.getByJobStatus',
	),
	'rosteredShifts.getCost': employmentheroSchemaEntry('rosteredShifts.getCost'),
	'rosteredShifts.list': employmentheroSchemaEntry('rosteredShifts.list'),
	'rosteredShifts.listByRoles': employmentheroSchemaEntry(
		'rosteredShifts.listByRoles',
	),
	'rosteredShifts.update': employmentheroSchemaEntry('rosteredShifts.update'),
	'salesData.create': employmentheroSchemaEntry('salesData.create'),
	'salesData.list': employmentheroSchemaEntry('salesData.list'),
	'surveyTemplate.create': employmentheroSchemaEntry('surveyTemplate.create'),
	'surveyTemplate.delete': employmentheroSchemaEntry('surveyTemplate.delete'),
	'surveyTemplate.get': employmentheroSchemaEntry('surveyTemplate.get'),
	'surveyTemplate.list': employmentheroSchemaEntry('surveyTemplate.list'),
	'surveyTemplate.update': employmentheroSchemaEntry('surveyTemplate.update'),
	'talentAssessment.create': employmentheroSchemaEntry(
		'talentAssessment.create',
	),
	'talentAssessment.list': employmentheroSchemaEntry('talentAssessment.list'),
	'talentAssessment.listByTalentAssessment': employmentheroSchemaEntry(
		'talentAssessment.listByTalentAssessment',
	),
	'talentAssessment.listByTalentAssessments': employmentheroSchemaEntry(
		'talentAssessment.listByTalentAssessments',
	),
	'talentAssessment.update': employmentheroSchemaEntry(
		'talentAssessment.update',
	),
	'teams.list': employmentheroSchemaEntry('teams.list'),
	'teams.listByEmployees': employmentheroSchemaEntry('teams.listByEmployees'),
	'timesheets.approve': employmentheroSchemaEntry('timesheets.approve'),
	'timesheets.bulkApprove': employmentheroSchemaEntry('timesheets.bulkApprove'),
	'timesheets.bulkDecline': employmentheroSchemaEntry('timesheets.bulkDecline'),
	'timesheets.create': employmentheroSchemaEntry('timesheets.create'),
	'timesheets.decline': employmentheroSchemaEntry('timesheets.decline'),
	'timesheets.delete': employmentheroSchemaEntry('timesheets.delete'),
	'timesheets.list': employmentheroSchemaEntry('timesheets.list'),
	'timesheets.listByTimesheetEntries': employmentheroSchemaEntry(
		'timesheets.listByTimesheetEntries',
	),
	'timesheets.update': employmentheroSchemaEntry('timesheets.update'),
	'unavailability.get': employmentheroSchemaEntry('unavailability.get'),
	'unavailability.list': employmentheroSchemaEntry('unavailability.list'),
	'userInfo.list': employmentheroSchemaEntry('userInfo.list'),
	'workLocations.list': employmentheroSchemaEntry('workLocations.list'),
	'workSites.create': employmentheroSchemaEntry('workSites.create'),
	'workSites.disable': employmentheroSchemaEntry('workSites.disable'),
	'workSites.enable': employmentheroSchemaEntry('workSites.enable'),
	'workSites.list': employmentheroSchemaEntry('workSites.list'),
	'workSites.update': employmentheroSchemaEntry('workSites.update'),
	'workType.list': employmentheroSchemaEntry('workType.list'),
	'workplaceIncident.close': employmentheroSchemaEntry(
		'workplaceIncident.close',
	),
	'workplaceIncident.create': employmentheroSchemaEntry(
		'workplaceIncident.create',
	),
	'workplaceIncident.delete': employmentheroSchemaEntry(
		'workplaceIncident.delete',
	),
	'workplaceIncident.get': employmentheroSchemaEntry('workplaceIncident.get'),
	'workplaceIncident.list': employmentheroSchemaEntry('workplaceIncident.list'),
	'workplaceIncident.update': employmentheroSchemaEntry(
		'workplaceIncident.update',
	),
	'workplaceIncident.updateReview': employmentheroSchemaEntry(
		'workplaceIncident.updateReview',
	),
} satisfies RequiredPluginEndpointSchemas<typeof employmentheroEndpointsNested>;

export const employmentheroEndpointMeta = {
	'asset.assign': {
		riskLevel: 'destructive',
		description: 'Assign.',
	},
	'asset.bulkAssign': {
		riskLevel: 'destructive',
		description: 'Bulk Assign.',
	},
	'asset.create': {
		riskLevel: 'destructive',
		description: 'Assets.',
	},
	'asset.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete asset.',
	},
	'asset.dispose': {
		riskLevel: 'destructive',
		description: 'Dispose.',
	},
	'asset.get': {
		riskLevel: 'read',
		description: 'Get asset.',
	},
	'asset.getAssignmentHistory': {
		riskLevel: 'read',
		description:
			'Assignment History. Use page_index and item_per_page to page through the results.',
	},
	'asset.list': {
		riskLevel: 'read',
		description:
			'Assets. Use page_index and item_per_page to page through the results.',
	},
	'asset.reassign': {
		riskLevel: 'destructive',
		description: 'Reassign.',
	},
	'asset.return': {
		riskLevel: 'write',
		description: 'Return.',
	},
	'asset.update': {
		riskLevel: 'write',
		description: 'Update asset.',
	},
	'assetCategory.create': {
		riskLevel: 'write',
		description: 'Asset Categories.',
	},
	'assetCategory.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete asset category.',
	},
	'assetCategory.list': {
		riskLevel: 'read',
		description:
			'Asset Categories. Use page_index and item_per_page to page through the results.',
	},
	'assetCategory.update': {
		riskLevel: 'write',
		description: 'Update asset category.',
	},
	'assetCustomField.create': {
		riskLevel: 'write',
		description: 'Asset Custom Fields.',
	},
	'assetCustomField.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete asset custom field.',
	},
	'assetCustomField.list': {
		riskLevel: 'read',
		description:
			'Asset Custom Fields. Use page_index and item_per_page to page through the results.',
	},
	'assetCustomField.update': {
		riskLevel: 'write',
		description: 'Update asset custom field.',
	},
	'awardClassification.list': {
		riskLevel: 'read',
		description:
			'Awards And Classifications. Use page_index and item_per_page to page through the results.',
	},
	'benefit.list': {
		riskLevel: 'read',
		description: 'Benefits.',
	},
	'benefitsAndPerksOrder.get': {
		riskLevel: 'read',
		description: 'Get benefits and perks order.',
	},
	'benefitsAndPerksOrder.list': {
		riskLevel: 'read',
		description:
			'Orders. Use page_index and item_per_page to page through the results.',
	},
	'certification.create': {
		riskLevel: 'destructive',
		description: 'Certifications.',
	},
	'certification.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete certification.',
	},
	'certification.get': {
		riskLevel: 'read',
		description: 'Get certification.',
	},
	'certification.list': {
		riskLevel: 'read',
		description:
			'Certifications. Use page_index and item_per_page to page through the results.',
	},
	'certification.listByPollingStatus': {
		riskLevel: 'read',
		description: 'Polling Status.',
	},
	'certification.update': {
		riskLevel: 'destructive',
		description: 'Update certification.',
	},
	'certification.updateMany': {
		riskLevel: 'destructive',
		description: 'Archive Status.',
	},
	'clockEvent.clockIn': {
		riskLevel: 'destructive',
		description: 'Clock In.',
	},
	'clockEvent.clockOut': {
		riskLevel: 'destructive',
		description: 'Clock Out.',
	},
	'complianceDocumentTag.archive': {
		riskLevel: 'write',
		description: 'Archive.',
	},
	'complianceDocumentTag.create': {
		riskLevel: 'write',
		description: 'Compliance Document Tags.',
	},
	'complianceDocumentTag.list': {
		riskLevel: 'read',
		description:
			'Compliance Document Tags. Use page_index and item_per_page to page through the results.',
	},
	'complianceDocumentTag.update': {
		riskLevel: 'write',
		description: 'Update compliance document tag.',
	},
	'contractorJobHistory.create': {
		riskLevel: 'write',
		description: 'Job Histories.',
	},
	'contractorJobHistory.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete contractor job history.',
	},
	'contractorJobHistory.list': {
		riskLevel: 'read',
		description:
			'Job Histories. Use page_index and item_per_page to page through the results.',
	},
	'contractorJobHistory.update': {
		riskLevel: 'write',
		description: 'Update contractor job history.',
	},
	'contractorUnavailability.create': {
		riskLevel: 'destructive',
		description: 'Contractor Unavailabilities.',
	},
	'contractorUnavailability.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete contractor unavailability.',
	},
	'contractorUnavailability.get': {
		riskLevel: 'read',
		description: 'Get contractor unavailability.',
	},
	'contractorUnavailability.list': {
		riskLevel: 'read',
		description:
			'Contractor Unavailabilities. Use page_index and item_per_page to page through the results.',
	},
	'contractorUnavailability.update': {
		riskLevel: 'destructive',
		description: 'Update contractor unavailability.',
	},
	'costCentres.create': {
		riskLevel: 'write',
		description: 'Cost Centres.',
	},
	'costCentres.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete cost centre.',
	},
	'costCentres.list': {
		riskLevel: 'read',
		description:
			'Cost Centres. Use page_index and item_per_page to page through the results.',
	},
	'costCentres.update': {
		riskLevel: 'write',
		description: 'Update cost centre.',
	},
	'costCentres.updateMany': {
		riskLevel: 'write',
		description: 'Active Status.',
	},
	'customField.create': {
		riskLevel: 'destructive',
		description: 'Custom Fields.',
	},
	'customField.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete custom field.',
	},
	'customField.get': {
		riskLevel: 'read',
		description: 'Get custom field.',
	},
	'customField.list': {
		riskLevel: 'read',
		description:
			'Custom Fields. Use page_index and item_per_page to page through the results.',
	},
	'customField.update': {
		riskLevel: 'destructive',
		description: 'Update custom field.',
	},
	'customSurvey.archive': {
		riskLevel: 'write',
		description: 'Archive.',
	},
	'customSurvey.create': {
		riskLevel: 'destructive',
		description: 'Surveys.',
	},
	'customSurvey.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete custom survey.',
	},
	'customSurvey.get': {
		riskLevel: 'read',
		description: 'Get custom survey.',
	},
	'customSurvey.list': {
		riskLevel: 'read',
		description:
			'Surveys. Use page_index and item_per_page to page through the results.',
	},
	'customSurvey.listByResponses': {
		riskLevel: 'read',
		description:
			'Responses. Use page_index and item_per_page to page through the results.',
	},
	'customSurvey.listByResults': {
		riskLevel: 'read',
		description: 'Results.',
	},
	'customSurvey.publish': {
		riskLevel: 'destructive',
		description: 'Publish.',
	},
	'customSurvey.update': {
		riskLevel: 'write',
		description: 'Update custom survey.',
	},
	'departments.create': {
		riskLevel: 'destructive',
		description: 'Departments.',
	},
	'departments.disable': {
		riskLevel: 'write',
		description: 'Disable.',
	},
	'departments.enable': {
		riskLevel: 'write',
		description: 'Enable.',
	},
	'departments.get': {
		riskLevel: 'read',
		description: 'Get department.',
	},
	'departments.list': {
		riskLevel: 'read',
		description:
			'Departments. Use page_index and item_per_page to page through the results.',
	},
	'departments.update': {
		riskLevel: 'destructive',
		description: 'Update department.',
	},
	'disciplinarySummary.getSummary': {
		riskLevel: 'read',
		description: 'Summary.',
	},
	'document.list': {
		riskLevel: 'read',
		description:
			'Documents. Use page_index and item_per_page to page through the results.',
	},
	'emergencyContact.create': {
		riskLevel: 'destructive',
		description: 'Emergency Contacts.',
	},
	'emergencyContact.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete emergency contact.',
	},
	'emergencyContact.list': {
		riskLevel: 'read',
		description:
			'Emergency Contacts. Use page_index and item_per_page to page through the results.',
	},
	'emergencyContact.listByEmergencyContacts': {
		riskLevel: 'read',
		description:
			'Emergency Contacts. Use page_index and item_per_page to page through the results.',
	},
	'emergencyContact.update': {
		riskLevel: 'destructive',
		description: 'Update emergency contact.',
	},
	'employeeBenefit.create': {
		riskLevel: 'write',
		description: 'Employee Benefits.',
	},
	'employeeBenefit.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete employee benefit.',
	},
	'employeeBenefit.list': {
		riskLevel: 'read',
		description: 'Employee Benefits.',
	},
	'employeeBenefit.listByEmployeeBenefits': {
		riskLevel: 'read',
		description:
			'Employee Benefits. Use page_index and item_per_page to page through the results.',
	},
	'employeeBenefit.update': {
		riskLevel: 'write',
		description: 'Update employee benefit.',
	},
	'employeeCertificationDetail.list': {
		riskLevel: 'read',
		description:
			'Certifications. Use page_index and item_per_page to page through the results.',
	},
	'employeeCertificationDetail.update': {
		riskLevel: 'destructive',
		description: 'Update employee certification detail.',
	},
	'employeeCustomField.bulk': {
		riskLevel: 'write',
		description: 'Bulk.',
	},
	'employeeCustomField.list': {
		riskLevel: 'read',
		description:
			'Custom Fields. Use page_index and item_per_page to page through the results.',
	},
	'employeeCustomField.update': {
		riskLevel: 'write',
		description: 'Update employee custom field.',
	},
	'employeeDisciplinary.list': {
		riskLevel: 'read',
		description:
			'Disciplinaries. Use page_index and item_per_page to page through the results.',
	},
	'employeePolicy.list': {
		riskLevel: 'read',
		description:
			'Policies. Use page_index and item_per_page to page through the results.',
	},
	'employees.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete employee.',
	},
	'employees.get': {
		riskLevel: 'read',
		description: 'Get employee.',
	},
	'employees.list': {
		riskLevel: 'read',
		description:
			'Employees. Use page_index and item_per_page to page through the results.',
	},
	'employees.listByPollingStatus': {
		riskLevel: 'read',
		description: 'Polling Status.',
	},
	'employees.offboard': {
		riskLevel: 'destructive',
		description: 'Offboard.',
	},
	'employees.pollingOnboardEmployee': {
		riskLevel: 'destructive',
		description: 'Polling Onboard Employee.',
	},
	'employees.quickAdd': {
		riskLevel: 'destructive',
		description: 'Quick Add Employee.',
	},
	'employees.quickAddContractor': {
		riskLevel: 'destructive',
		description: 'Quick Add Contractor.',
	},
	'employees.updateMany': {
		riskLevel: 'destructive',
		description: 'Employment Details.',
	},
	'employees.updateManyByContractorDetails': {
		riskLevel: 'write',
		description: 'Contractor Details.',
	},
	'employingEntity.list': {
		riskLevel: 'read',
		description:
			'Employing Entities. Use page_index and item_per_page to page through the results.',
	},
	'employmentHistory.create': {
		riskLevel: 'destructive',
		description: 'Employment Histories.',
	},
	'employmentHistory.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete employment history.',
	},
	'employmentHistory.list': {
		riskLevel: 'read',
		description:
			'Employment Histories. Use page_index and item_per_page to page through the results.',
	},
	'employmentHistory.update': {
		riskLevel: 'destructive',
		description: 'Update employment history.',
	},
	'exitInterview.create': {
		riskLevel: 'destructive',
		description: 'Exit Interviews.',
	},
	'exitInterview.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete exit interview.',
	},
	'exitInterview.get': {
		riskLevel: 'read',
		description: 'Get exit interview.',
	},
	'exitInterview.list': {
		riskLevel: 'read',
		description:
			'Exit Interviews. Use page_index and item_per_page to page through the results.',
	},
	'exitInterview.publish': {
		riskLevel: 'destructive',
		description: 'Publish.',
	},
	'exitInterview.update': {
		riskLevel: 'destructive',
		description: 'Update exit interview.',
	},
	'form.approve': {
		riskLevel: 'destructive',
		description: 'Approve.',
	},
	'form.archive': {
		riskLevel: 'write',
		description: 'Archive.',
	},
	'form.assign': {
		riskLevel: 'destructive',
		description: 'Assign.',
	},
	'form.close': {
		riskLevel: 'write',
		description: 'Close.',
	},
	'form.create': {
		riskLevel: 'destructive',
		description: 'Forms.',
	},
	'form.decline': {
		riskLevel: 'write',
		description: 'Decline.',
	},
	'form.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete form.',
	},
	'form.get': {
		riskLevel: 'read',
		description: 'Get form.',
	},
	'form.getByResponses': {
		riskLevel: 'read',
		description: 'Get form.',
	},
	'form.list': {
		riskLevel: 'read',
		description:
			'Forms. Use page_index and item_per_page to page through the results.',
	},
	'form.listByAssignments': {
		riskLevel: 'read',
		description:
			'Assignments. Use page_index and item_per_page to page through the results.',
	},
	'form.listByFormResponses': {
		riskLevel: 'read',
		description:
			'Form Responses. Use page_index and item_per_page to page through the results.',
	},
	'form.listByResponses': {
		riskLevel: 'read',
		description:
			'Responses. Use page_index and item_per_page to page through the results.',
	},
	'form.publish': {
		riskLevel: 'destructive',
		description: 'Publish.',
	},
	'form.update': {
		riskLevel: 'destructive',
		description: 'Update form.',
	},
	'formCategory.create': {
		riskLevel: 'write',
		description: 'Form Categories.',
	},
	'formCategory.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete form category.',
	},
	'formCategory.list': {
		riskLevel: 'read',
		description:
			'Form Categories. Use page_index and item_per_page to page through the results.',
	},
	'formCategory.update': {
		riskLevel: 'write',
		description: 'Update form category.',
	},
	'formTemplate.create': {
		riskLevel: 'destructive',
		description: 'Form Templates.',
	},
	'formTemplate.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete form template.',
	},
	'formTemplate.get': {
		riskLevel: 'read',
		description: 'Get form template.',
	},
	'formTemplate.list': {
		riskLevel: 'read',
		description:
			'Form Templates. Use page_index and item_per_page to page through the results.',
	},
	'formTemplate.update': {
		riskLevel: 'destructive',
		description: 'Update form template.',
	},
	'goal.create': {
		riskLevel: 'write',
		description: 'Goals.',
	},
	'goal.createByKeyResults': {
		riskLevel: 'write',
		description: 'Key Results.',
	},
	'goal.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete goal.',
	},
	'goal.deleteByGoals': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete goal.',
	},
	'goal.get': {
		riskLevel: 'read',
		description: 'Get goal.',
	},
	'goal.getByKeyResults': {
		riskLevel: 'read',
		description: 'Get goal.',
	},
	'goal.list': {
		riskLevel: 'read',
		description:
			'Goals. Use page_index and item_per_page to page through the results.',
	},
	'goal.listByComments': {
		riskLevel: 'read',
		description:
			'Comments. Use page_index and item_per_page to page through the results.',
	},
	'goal.listByKeyResults': {
		riskLevel: 'read',
		description:
			'Key Results. Use page_index and item_per_page to page through the results.',
	},
	'goal.update': {
		riskLevel: 'destructive',
		description: 'Update goal.',
	},
	'goal.updateByKeyResults': {
		riskLevel: 'write',
		description: 'Update goal.',
	},
	'goal.updateMany': {
		riskLevel: 'destructive',
		description: 'Archive Status.',
	},
	'goal.updateManyByArchiveStatus': {
		riskLevel: 'destructive',
		description: 'Archive Status.',
	},
	'goal.updateManyByStatus': {
		riskLevel: 'destructive',
		description: 'Status.',
	},
	'goal.updateManyByStatusPatch': {
		riskLevel: 'destructive',
		description: 'Status.',
	},
	'happinessSurvey.configuration': {
		riskLevel: 'destructive',
		description: 'Configuration.',
	},
	'happinessSurvey.get': {
		riskLevel: 'read',
		description: 'Get happiness survey.',
	},
	'happinessSurvey.getConfiguration': {
		riskLevel: 'read',
		description: 'Configuration.',
	},
	'happinessSurvey.list': {
		riskLevel: 'read',
		description:
			'Periods. Use page_index and item_per_page to page through the results.',
	},
	'happinessSurvey.listByAnswers': {
		riskLevel: 'read',
		description:
			'Answers. Use page_index and item_per_page to page through the results.',
	},
	'inductionContent.create': {
		riskLevel: 'write',
		description: 'Induction Contents.',
	},
	'inductionContent.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete induction content.',
	},
	'inductionContent.get': {
		riskLevel: 'read',
		description: 'Get induction content.',
	},
	'inductionContent.list': {
		riskLevel: 'read',
		description:
			'Induction Contents. Use page_index and item_per_page to page through the results.',
	},
	'inductionContent.share': {
		riskLevel: 'write',
		description: 'Share.',
	},
	'inductionContent.update': {
		riskLevel: 'destructive',
		description: 'Update induction content.',
	},
	'kioskMember.list': {
		riskLevel: 'read',
		description:
			'Kiosk Members. Use page_index and item_per_page to page through the results.',
	},
	'kioskMember.updateMany': {
		riskLevel: 'write',
		description: 'Bulk Grant Access.',
	},
	'kioskMember.updateManyByBulkRevokeAccess': {
		riskLevel: 'destructive',
		description: 'Bulk Revoke Access.',
	},
	'labourRule.create': {
		riskLevel: 'destructive',
		description: 'Labour Rules.',
	},
	'labourRule.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete labour rule.',
	},
	'labourRule.get': {
		riskLevel: 'read',
		description: 'Get labour rule.',
	},
	'labourRule.list': {
		riskLevel: 'read',
		description:
			'Labour Rules. Use page_index and item_per_page to page through the results.',
	},
	'labourRule.listByMetrics': {
		riskLevel: 'read',
		description: 'Metrics.',
	},
	'labourRule.update': {
		riskLevel: 'destructive',
		description: 'Update labour rule.',
	},
	'leaveBalance.bulk': {
		riskLevel: 'destructive',
		description: 'Bulk.',
	},
	'leaveBalance.list': {
		riskLevel: 'read',
		description:
			'Leave Balances. Use page_index and item_per_page to page through the results.',
	},
	'leaveBalance.update': {
		riskLevel: 'destructive',
		description: 'Update leave balance.',
	},
	'leaveCategories.list': {
		riskLevel: 'read',
		description:
			'Leave Categories. Use page_index and item_per_page to page through the results.',
	},
	'leaveRequests.approve': {
		riskLevel: 'destructive',
		description: 'Approve.',
	},
	'leaveRequests.create': {
		riskLevel: 'destructive',
		description: 'Leave Requests.',
	},
	'leaveRequests.decline': {
		riskLevel: 'destructive',
		description: 'Decline.',
	},
	'leaveRequests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete leave request.',
	},
	'leaveRequests.get': {
		riskLevel: 'read',
		description: 'Get leave request.',
	},
	'leaveRequests.list': {
		riskLevel: 'read',
		description:
			'Leave Requests. Use page_index and item_per_page to page through the results.',
	},
	'leaveRequests.listByLeaveRequests': {
		riskLevel: 'read',
		description:
			'Leave Requests. Use page_index and item_per_page to page through the results.',
	},
	'leaveRequests.update': {
		riskLevel: 'destructive',
		description: 'Update leave request.',
	},
	'oneOnOne.cancel': {
		riskLevel: 'write',
		description: 'Cancel.',
	},
	'oneOnOne.create': {
		riskLevel: 'destructive',
		description: 'One On Ones.',
	},
	'oneOnOne.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one on one.',
	},
	'oneOnOne.get': {
		riskLevel: 'read',
		description: 'Get one on one.',
	},
	'oneOnOne.list': {
		riskLevel: 'read',
		description:
			'One On Ones. Use page_index and item_per_page to page through the results.',
	},
	'oneOnOne.listBySessions': {
		riskLevel: 'read',
		description:
			'Sessions. Use page_index and item_per_page to page through the results.',
	},
	'oneOnOne.update': {
		riskLevel: 'destructive',
		description: 'Update one on one.',
	},
	'organisations.get': {
		riskLevel: 'read',
		description: 'Get organisation.',
	},
	'organisations.list': {
		riskLevel: 'read',
		description:
			'Organisations. Use page_index and item_per_page to page through the results.',
	},
	'payCategory.list': {
		riskLevel: 'read',
		description:
			'Pay Categories. Use page_index and item_per_page to page through the results.',
	},
	'payDetail.create': {
		riskLevel: 'destructive',
		description: 'Salary Versions.',
	},
	'payDetail.list': {
		riskLevel: 'read',
		description:
			'Pay Details. Use page_index and item_per_page to page through the results.',
	},
	'payDetail.updateMany': {
		riskLevel: 'destructive',
		description: 'Work Hours.',
	},
	'performanceReview.create': {
		riskLevel: 'destructive',
		description: 'Performance Reviews.',
	},
	'performanceReview.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete performance review.',
	},
	'performanceReview.get': {
		riskLevel: 'read',
		description: 'Get performance review.',
	},
	'performanceReview.list': {
		riskLevel: 'read',
		description:
			'Performance Reviews. Use page_index and item_per_page to page through the results.',
	},
	'performanceReview.listByParticipants': {
		riskLevel: 'read',
		description:
			'Participants. Use page_index and item_per_page to page through the results.',
	},
	'performanceReview.listByResults': {
		riskLevel: 'read',
		description: 'Results.',
	},
	'performanceReview.update': {
		riskLevel: 'destructive',
		description: 'Update performance review.',
	},
	'policy.archive': {
		riskLevel: 'write',
		description: 'Archive.',
	},
	'policy.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete policy.',
	},
	'policy.get': {
		riskLevel: 'read',
		description: 'Get policy.',
	},
	'policy.list': {
		riskLevel: 'read',
		description:
			'Policies. Use page_index and item_per_page to page through the results.',
	},
	'policy.listByAcknowledgements': {
		riskLevel: 'read',
		description:
			'Acknowledgements. Use page_index and item_per_page to page through the results.',
	},
	'policy.remind': {
		riskLevel: 'destructive',
		description: 'Remind.',
	},
	'policy.remindAll': {
		riskLevel: 'destructive',
		description: 'Remind All.',
	},
	'policy.share': {
		riskLevel: 'write',
		description: 'Share.',
	},
	'policy.unarchive': {
		riskLevel: 'write',
		description: 'Unarchive.',
	},
	'positions.create': {
		riskLevel: 'destructive',
		description: 'Positions.',
	},
	'positions.disable': {
		riskLevel: 'write',
		description: 'Disable.',
	},
	'positions.enable': {
		riskLevel: 'write',
		description: 'Enable.',
	},
	'positions.get': {
		riskLevel: 'read',
		description: 'Get position.',
	},
	'positions.list': {
		riskLevel: 'read',
		description:
			'Positions. Use page_index and item_per_page to page through the results.',
	},
	'positions.update': {
		riskLevel: 'destructive',
		description: 'Update position.',
	},
	'primaryContacts.list': {
		riskLevel: 'read',
		description: 'Primary Contacts.',
	},
	'primaryContacts.updateMany': {
		riskLevel: 'destructive',
		description: 'Primary Contacts.',
	},
	'publicHolidayCalendar.create': {
		riskLevel: 'destructive',
		description: 'Public Holiday Calendars.',
	},
	'publicHolidayCalendar.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete public holiday calendar.',
	},
	'publicHolidayCalendar.get': {
		riskLevel: 'read',
		description: 'Get public holiday calendar.',
	},
	'publicHolidayCalendar.list': {
		riskLevel: 'read',
		description:
			'Public Holiday Calendars. Use page_index and item_per_page to page through the results.',
	},
	'publicHolidayCalendar.listByTemplates': {
		riskLevel: 'read',
		description:
			'Templates. Use page_index and item_per_page to page through the results.',
	},
	'publicHolidayCalendar.update': {
		riskLevel: 'destructive',
		description: 'Update public holiday calendar.',
	},
	'publicHolidayCalendar.updateByPublicHolidayCalendars': {
		riskLevel: 'destructive',
		description: 'Update public holiday calendar.',
	},
	'rosterTemplate.apply': {
		riskLevel: 'destructive',
		description: 'Apply.',
	},
	'rosterTemplate.create': {
		riskLevel: 'destructive',
		description: 'Roster Templates.',
	},
	'rosterTemplate.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete roster template.',
	},
	'rosterTemplate.get': {
		riskLevel: 'read',
		description: 'Get roster template.',
	},
	'rosterTemplate.list': {
		riskLevel: 'read',
		description:
			'Roster Templates. Use page_index and item_per_page to page through the results.',
	},
	'rosteredShifts.bulkCreate': {
		riskLevel: 'destructive',
		description: 'Bulk Create.',
	},
	'rosteredShifts.bulkDestroy': {
		riskLevel: 'destructive',
		description: 'Bulk Destroy.',
	},
	'rosteredShifts.bulkPublish': {
		riskLevel: 'destructive',
		description: 'Bulk Publish.',
	},
	'rosteredShifts.bulkUnpublish': {
		riskLevel: 'destructive',
		description: 'Bulk Unpublish.',
	},
	'rosteredShifts.get': {
		riskLevel: 'read',
		description: 'Get rostered shift.',
	},
	'rosteredShifts.getByJobStatus': {
		riskLevel: 'read',
		description: 'Get rostered shift.',
	},
	'rosteredShifts.getCost': {
		riskLevel: 'read',
		description: 'Cost.',
	},
	'rosteredShifts.list': {
		riskLevel: 'read',
		description:
			'Rostered Shifts. Use page_index and item_per_page to page through the results.',
	},
	'rosteredShifts.listByRoles': {
		riskLevel: 'read',
		description:
			'Roles. Use page_index and item_per_page to page through the results.',
	},
	'rosteredShifts.update': {
		riskLevel: 'destructive',
		description: 'Update rostered shift.',
	},
	'salesData.create': {
		riskLevel: 'destructive',
		description: 'Sales Data.',
	},
	'salesData.list': {
		riskLevel: 'read',
		description:
			'Sales Data. Use page_index and item_per_page to page through the results.',
	},
	'surveyTemplate.create': {
		riskLevel: 'write',
		description: 'Survey Templates.',
	},
	'surveyTemplate.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete survey template.',
	},
	'surveyTemplate.get': {
		riskLevel: 'read',
		description: 'Get survey template.',
	},
	'surveyTemplate.list': {
		riskLevel: 'read',
		description:
			'Survey Templates. Use page_index and item_per_page to page through the results.',
	},
	'surveyTemplate.update': {
		riskLevel: 'write',
		description: 'Update survey template.',
	},
	'talentAssessment.create': {
		riskLevel: 'write',
		description: 'Talent Assessments.',
	},
	'talentAssessment.list': {
		riskLevel: 'read',
		description:
			'Talent Assessments. Use page_index and item_per_page to page through the results.',
	},
	'talentAssessment.listByTalentAssessment': {
		riskLevel: 'read',
		description: 'Talent Assessment.',
	},
	'talentAssessment.listByTalentAssessments': {
		riskLevel: 'read',
		description:
			'Talent Assessments. Use page_index and item_per_page to page through the results.',
	},
	'talentAssessment.update': {
		riskLevel: 'destructive',
		description: 'Update talent assessment.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'Teams. Use page_index and item_per_page to page through the results.',
	},
	'teams.listByEmployees': {
		riskLevel: 'read',
		description:
			'Employees. Use page_index and item_per_page to page through the results.',
	},
	'timesheets.approve': {
		riskLevel: 'destructive',
		description: 'Approve.',
	},
	'timesheets.bulkApprove': {
		riskLevel: 'destructive',
		description: 'Bulk Approve.',
	},
	'timesheets.bulkDecline': {
		riskLevel: 'destructive',
		description: 'Bulk Decline.',
	},
	'timesheets.create': {
		riskLevel: 'destructive',
		description: 'Timesheet Entries.',
	},
	'timesheets.decline': {
		riskLevel: 'destructive',
		description: 'Decline.',
	},
	'timesheets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete timesheet entry.',
	},
	'timesheets.list': {
		riskLevel: 'read',
		description:
			'Timesheet Entries. Use page_index and item_per_page to page through the results.',
	},
	'timesheets.listByTimesheetEntries': {
		riskLevel: 'read',
		description:
			'Timesheet Entries. Use page_index and item_per_page to page through the results.',
	},
	'timesheets.update': {
		riskLevel: 'destructive',
		description: 'Update timesheet entry.',
	},
	'unavailability.get': {
		riskLevel: 'read',
		description: 'Get unavailability.',
	},
	'unavailability.list': {
		riskLevel: 'read',
		description:
			'Unavailabilities. Use page_index and item_per_page to page through the results.',
	},
	'userInfo.list': {
		riskLevel: 'read',
		description: 'User Info.',
	},
	'workLocations.list': {
		riskLevel: 'read',
		description:
			'Work Locations. Use page_index and item_per_page to page through the results.',
	},
	'workSites.create': {
		riskLevel: 'destructive',
		description: 'Work Sites.',
	},
	'workSites.disable': {
		riskLevel: 'write',
		description: 'Disable.',
	},
	'workSites.enable': {
		riskLevel: 'write',
		description: 'Enable.',
	},
	'workSites.list': {
		riskLevel: 'read',
		description:
			'Work Sites. Use page_index and item_per_page to page through the results.',
	},
	'workSites.update': {
		riskLevel: 'destructive',
		description: 'Update work site.',
	},
	'workType.list': {
		riskLevel: 'read',
		description:
			'Work Types. Use page_index and item_per_page to page through the results.',
	},
	'workplaceIncident.close': {
		riskLevel: 'write',
		description: 'Close.',
	},
	'workplaceIncident.create': {
		riskLevel: 'destructive',
		description: 'Incidents.',
	},
	'workplaceIncident.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete workplace incident.',
	},
	'workplaceIncident.get': {
		riskLevel: 'read',
		description: 'Get workplace incident.',
	},
	'workplaceIncident.list': {
		riskLevel: 'read',
		description:
			'Incidents. Use page_index and item_per_page to page through the results.',
	},
	'workplaceIncident.update': {
		riskLevel: 'destructive',
		description: 'Update workplace incident.',
	},
	'workplaceIncident.updateReview': {
		riskLevel: 'destructive',
		description: 'Update Review.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof employmentheroEndpointsNested
>;
