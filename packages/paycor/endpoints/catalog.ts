// Generated with endpoints/operation-types.ts from Paycor's OpenAPI spec:
// one entry per operation in paycor-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { paycorSchemaEntry } from './openapi-schema';
import { createPaycorOperation as op } from './operations';

export const paycorEndpointsNested = {
	applicantTrackingSystem: {
		create: op('applicantTrackingSystem.create'),
		getCandidates: op('applicantTrackingSystem.getCandidates'),
		getJobs: op('applicantTrackingSystem.getJobs'),
		listAccounts: op('applicantTrackingSystem.listAccounts'),
		listCandidates: op('applicantTrackingSystem.listCandidates'),
		listJobs: op('applicantTrackingSystem.listJobs'),
	},
	businessEntity: {
		create: op('businessEntity.create'),
		getPayrollCustomFieldsValues: op(
			'businessEntity.getPayrollCustomFieldsValues',
		),
		getPayrollCustomFieldsValuesForLegalEntity: op(
			'businessEntity.getPayrollCustomFieldsValuesForLegalEntity',
		),
	},
	employeeBenefitClassification: {
		list: op('employeeBenefitClassification.list'),
	},
	employeeCertifications: {
		create: op('employeeCertifications.create'),
		list: op('employeeCertifications.list'),
		update: op('employeeCertifications.update'),
	},
	employeeCustomFields: {
		list: op('employeeCustomFields.list'),
		update: op('employeeCustomFields.update'),
	},
	employeeDeductions: {
		create: op('employeeDeductions.create'),
		get: op('employeeDeductions.get'),
		list: op('employeeDeductions.list'),
		update: op('employeeDeductions.update'),
	},
	employeeDirectDeposits: {
		createDirectDeposits: op('employeeDirectDeposits.createDirectDeposits'),
		createHsaAccounts: op('employeeDirectDeposits.createHsaAccounts'),
		get: op('employeeDirectDeposits.get'),
		listDirectDeposits: op('employeeDirectDeposits.listDirectDeposits'),
		listHsaAccounts: op('employeeDirectDeposits.listHsaAccounts'),
		updateDirectDeposits: op('employeeDirectDeposits.updateDirectDeposits'),
		updateHsaAccounts: op('employeeDirectDeposits.updateHsaAccounts'),
	},
	employeeDocuments: {
		list: op('employeeDocuments.list'),
	},
	employeeEarnings: {
		create: op('employeeEarnings.create'),
		get: op('employeeEarnings.get'),
		list: op('employeeEarnings.list'),
		update: op('employeeEarnings.update'),
	},
	employeeEmergencyContact: {
		create: op('employeeEmergencyContact.create'),
	},
	employeeHours: {
		get: op('employeeHours.get'),
	},
	employeeOnboarding: {
		create: op('employeeOnboarding.create'),
		listI9dElegateUsers: op('employeeOnboarding.listI9dElegateUsers'),
		listOnboardingNotificationUsers: op(
			'employeeOnboarding.listOnboardingNotificationUsers',
		),
		listOnboardingemployees: op('employeeOnboarding.listOnboardingemployees'),
	},
	employeePayRates: {
		create: op('employeePayRates.create'),
		delete: op('employeePayRates.delete'),
		listPayrates: op('employeePayRates.listPayrates'),
		listUnpaidPayrates: op('employeePayRates.listUnpaidPayrates'),
		update: op('employeePayRates.update'),
	},
	employeePaySchedule: {
		list: op('employeePaySchedule.list'),
	},
	employeePayStubs: {
		get: op('employeePayStubs.get'),
		listPaystubs: op('employeePayStubs.listPaystubs'),
		listPaystubsForLegalEntity: op(
			'employeePayStubs.listPaystubsForLegalEntity',
		),
		listPaystubsytd: op('employeePayStubs.listPaystubsytd'),
	},
	employeePayrollHours: {
		createPayrollHours: op('employeePayrollHours.createPayrollHours'),
		createPayrollHoursForEmployee: op(
			'employeePayrollHours.createPayrollHoursForEmployee',
		),
		list: op('employeePayrollHours.list'),
	},
	employeePreProcessedCheckData: {
		get: op('employeePreProcessedCheckData.get'),
	},
	employeeScheduling: {
		create: op('employeeScheduling.create'),
		delete: op('employeeScheduling.delete'),
		get: op('employeeScheduling.get'),
		listSchedulingJobs: op('employeeScheduling.listSchedulingJobs'),
		listSchedulingShifts: op('employeeScheduling.listSchedulingShifts'),
		update: op('employeeScheduling.update'),
	},
	employeeTaxes: {
		create: op('employeeTaxes.create'),
		getFilingStatus: op('employeeTaxes.getFilingStatus'),
		getTaxFields: op('employeeTaxes.getTaxFields'),
		list: op('employeeTaxes.list'),
		updateFederalTaxWithholding: op(
			'employeeTaxes.updateFederalTaxWithholding',
		),
		updateTaxes: op('employeeTaxes.updateTaxes'),
	},
	employeeTimeCardHours: {
		listTimeCard: op('employeeTimeCardHours.listTimeCard'),
		listTimeCardForLegalEntity: op(
			'employeeTimeCardHours.listTimeCardForLegalEntity',
		),
	},
	employeeTimeCardPunches: {
		listPunches: op('employeeTimeCardPunches.listPunches'),
		listPunchesForLegalEntity: op(
			'employeeTimeCardPunches.listPunchesForLegalEntity',
		),
	},
	employeeTimeOffAccruals: {
		listTimeoffaccruals: op('employeeTimeOffAccruals.listTimeoffaccruals'),
		listTimeoffaccrualsForLegalEntity: op(
			'employeeTimeOffAccruals.listTimeoffaccrualsForLegalEntity',
		),
	},
	employeeTimeOffPlanAssignment: {
		create: op('employeeTimeOffPlanAssignment.create'),
		deleteMany: op('employeeTimeOffPlanAssignment.deleteMany'),
		list: op('employeeTimeOffPlanAssignment.list'),
		updateStartingBalance: op(
			'employeeTimeOffPlanAssignment.updateStartingBalance',
		),
		updateTimeOffPlanAssignment: op(
			'employeeTimeOffPlanAssignment.updateTimeOffPlanAssignment',
		),
	},
	employees: {
		create: op('employees.create'),
		get: op('employees.get'),
		list: op('employees.list'),
		listEmployeesIdentifyingData: op('employees.listEmployeesIdentifyingData'),
		listTenants: op('employees.listTenants'),
		updateContact: op('employees.updateContact'),
		updateIdentifyingData: op('employees.updateIdentifyingData'),
		updatePayGroup: op('employees.updatePayGroup'),
		updatePersonalData: op('employees.updatePersonalData'),
		updatePosition: op('employees.updatePosition'),
		updatePositionAndStatus: op('employees.updatePositionAndStatus'),
		updateStatus: op('employees.updateStatus'),
	},
	generalLedger: {
		listGeneralledger: op('generalLedger.listGeneralledger'),
		listGeneralledgerbydepth: op('generalLedger.listGeneralledgerbydepth'),
		listGeneralledgerwithemployee: op(
			'generalLedger.listGeneralledgerwithemployee',
		),
		listGeneralledgerwithemployeebydepth: op(
			'generalLedger.listGeneralledgerwithemployeebydepth',
		),
	},
	generalLedgerJobCosting: {
		listGeneralLedgerJobCostingWithEmployee: op(
			'generalLedgerJobCosting.listGeneralLedgerJobCostingWithEmployee',
		),
		listGeneralLedgerWorkLocationJobCostingData: op(
			'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingData',
		),
		listGeneralLedgerWorkLocationJobCostingWithEmployee: op(
			'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingWithEmployee',
		),
		listLegalEntities: op('generalLedgerJobCosting.listLegalEntities'),
	},
	jobTitles: {
		list: op('jobTitles.list'),
	},
	laborCategories: {
		list: op('laborCategories.list'),
	},
	laborCodes: {
		create: op('laborCodes.create'),
		list: op('laborCodes.list'),
		update: op('laborCodes.update'),
	},
	laborCodesWithRates: {
		create: op('laborCodesWithRates.create'),
		list: op('laborCodesWithRates.list'),
	},
	laborProfiles: {
		listLaborcodes: op('laborProfiles.listLaborcodes'),
		listLaborprofiles: op('laborProfiles.listLaborprofiles'),
	},
	legalEntities: {
		getActivatedLegalEntityTenantList: op(
			'legalEntities.getActivatedLegalEntityTenantList',
		),
		getBasiclocationinformation: op(
			'legalEntities.getBasiclocationinformation',
		),
		getLegalEntities: op('legalEntities.getLegalEntities'),
		getSettings: op('legalEntities.getSettings'),
	},
	legalEntityActivityTypes: {
		list: op('legalEntityActivityTypes.list'),
	},
	legalEntityCertifications: {
		listCertificationOrganizations: op(
			'legalEntityCertifications.listCertificationOrganizations',
		),
		listCertifications: op('legalEntityCertifications.listCertifications'),
	},
	legalEntityCustomFields: {
		listForLegalEntities: op('legalEntityCustomFields.listForLegalEntities'),
		listForLegalEntity: op('legalEntityCustomFields.listForLegalEntity'),
	},
	legalEntityDeals: {
		get: op('legalEntityDeals.get'),
	},
	legalEntityDeductions: {
		list: op('legalEntityDeductions.list'),
	},
	legalEntityDepartments: {
		create: op('legalEntityDepartments.create'),
		get: op('legalEntityDepartments.get'),
		list: op('legalEntityDepartments.list'),
		update: op('legalEntityDepartments.update'),
	},
	legalEntityEarnings: {
		list: op('legalEntityEarnings.list'),
	},
	legalEntityForecasting: {
		createCalculateddemandforecasting: op(
			'legalEntityForecasting.createCalculateddemandforecasting',
		),
		createCalculatedforecasting: op(
			'legalEntityForecasting.createCalculatedforecasting',
		),
		createForecasting: op('legalEntityForecasting.createForecasting'),
		delete: op('legalEntityForecasting.delete'),
		listCalculatedforecasting: op(
			'legalEntityForecasting.listCalculatedforecasting',
		),
		listForecasting: op('legalEntityForecasting.listForecasting'),
	},
	legalEntityJobTitles: {
		list: op('legalEntityJobTitles.list'),
	},
	legalEntityLocks: {
		get: op('legalEntityLocks.get'),
	},
	legalEntityPayData: {
		list: op('legalEntityPayData.list'),
	},
	legalEntityPayGroups: {
		list: op('legalEntityPayGroups.list'),
	},
	legalEntityPayRates: {
		list: op('legalEntityPayRates.list'),
	},
	legalEntityPaySchedule: {
		list: op('legalEntityPaySchedule.list'),
	},
	legalEntityPayrollProcessingData: {
		list: op('legalEntityPayrollProcessingData.list'),
	},
	legalEntityScheduleGroups: {
		list: op('legalEntityScheduleGroups.list'),
	},
	legalEntityServices: {
		get: op('legalEntityServices.get'),
	},
	legalEntityStatusReason: {
		list: op('legalEntityStatusReason.list'),
	},
	legalEntityTaxes: {
		list: op('legalEntityTaxes.list'),
	},
	legalEntityTimeData: {
		approveTimeCards: op('legalEntityTimeData.approveTimeCards'),
		createHours: op('legalEntityTimeData.createHours'),
		createMissedPunchRequests: op(
			'legalEntityTimeData.createMissedPunchRequests',
		),
		createPayItems: op('legalEntityTimeData.createPayItems'),
		createPunches: op('legalEntityTimeData.createPunches'),
		deleteHours: op('legalEntityTimeData.deleteHours'),
		deletePayItems: op('legalEntityTimeData.deletePayItems'),
		deletePunches: op('legalEntityTimeData.deletePunches'),
		getEmployeePolicyGroupData: op(
			'legalEntityTimeData.getEmployeePolicyGroupData',
		),
		getEmployeePunchProfileData: op(
			'legalEntityTimeData.getEmployeePunchProfileData',
		),
		listEmployeeHours: op('legalEntityTimeData.listEmployeeHours'),
		listEmployeePunches: op('legalEntityTimeData.listEmployeePunches'),
		listHourErrorLog: op('legalEntityTimeData.listHourErrorLog'),
		listMissedPunchRequests: op('legalEntityTimeData.listMissedPunchRequests'),
		listPayItemErrorLog: op('legalEntityTimeData.listPayItemErrorLog'),
		listPayItems: op('legalEntityTimeData.listPayItems'),
		listPunchErrorLog: op('legalEntityTimeData.listPunchErrorLog'),
		listReasonCodes: op('legalEntityTimeData.listReasonCodes'),
		listTimeCardApprovalErrorLog: op(
			'legalEntityTimeData.listTimeCardApprovalErrorLog',
		),
		listUnassignedpunches: op('legalEntityTimeData.listUnassignedpunches'),
		resolveMissedPunchRequests: op(
			'legalEntityTimeData.resolveMissedPunchRequests',
		),
		unapproveTimeCards: op('legalEntityTimeData.unapproveTimeCards'),
		unlockPayPeriod: op('legalEntityTimeData.unlockPayPeriod'),
		updateHours: op('legalEntityTimeData.updateHours'),
		updatePayItems: op('legalEntityTimeData.updatePayItems'),
		updatePunches: op('legalEntityTimeData.updatePunches'),
	},
	legalEntityTimeOffPlans: {
		list: op('legalEntityTimeOffPlans.list'),
	},
	legalEntityTimeOffTypes: {
		list: op('legalEntityTimeOffTypes.list'),
	},
	legalEntityWorkLocations: {
		create: op('legalEntityWorkLocations.create'),
		delete: op('legalEntityWorkLocations.delete'),
		get: op('legalEntityWorkLocations.get'),
		list: op('legalEntityWorkLocations.list'),
		update: op('legalEntityWorkLocations.update'),
	},
	legalEntityWorkSites: {
		list: op('legalEntityWorkSites.list'),
	},
	managerProfiles: {
		list: op('managerProfiles.list'),
	},
	perkDeductions: {
		createPerkdeduction: op('perkDeductions.createPerkdeduction'),
		createPerkdeductionForEmployee: op(
			'perkDeductions.createPerkdeductionForEmployee',
		),
		listPerkdeduction: op('perkDeductions.listPerkdeduction'),
		listPerkdeductionForEmployee: op(
			'perkDeductions.listPerkdeductionForEmployee',
		),
		listPerksPaystubDeductionsByPartner: op(
			'perkDeductions.listPerksPaystubDeductionsByPartner',
		),
		listPerksPaystubDeductionsByPartnerForLegalEntity: op(
			'perkDeductions.listPerksPaystubDeductionsByPartnerForLegalEntity',
		),
		updatePerkdeduction: op('perkDeductions.updatePerkdeduction'),
		updatePerkdeductionForEmployee: op(
			'perkDeductions.updatePerkdeductionForEmployee',
		),
	},
	personStatusHistory: {
		list: op('personStatusHistory.list'),
	},
	persons: {
		getEmployees: op('persons.getEmployees'),
		getTenants: op('persons.getTenants'),
		listLegalEntities: op('persons.listLegalEntities'),
		listTenants: op('persons.listTenants'),
	},
	retirementData: {
		list: op('retirementData.list'),
	},
	tenants: {
		get: op('tenants.get'),
		list: op('tenants.list'),
	},
	timeOffRequests: {
		create: op('timeOffRequests.create'),
		deleteMany: op('timeOffRequests.deleteMany'),
		get: op('timeOffRequests.get'),
		listTimeOffRequestsErrorLog: op(
			'timeOffRequests.listTimeOffRequestsErrorLog',
		),
		listTimeoffrequests: op('timeOffRequests.listTimeoffrequests'),
		listTimeoffrequestsForLegalEntity: op(
			'timeOffRequests.listTimeoffrequestsForLegalEntity',
		),
		update: op('timeOffRequests.update'),
	},
} as const;

export const paycorEndpointSchemas = {
	'applicantTrackingSystem.create': paycorSchemaEntry(
		'applicantTrackingSystem.create',
	),
	'applicantTrackingSystem.getCandidates': paycorSchemaEntry(
		'applicantTrackingSystem.getCandidates',
	),
	'applicantTrackingSystem.getJobs': paycorSchemaEntry(
		'applicantTrackingSystem.getJobs',
	),
	'applicantTrackingSystem.listAccounts': paycorSchemaEntry(
		'applicantTrackingSystem.listAccounts',
	),
	'applicantTrackingSystem.listCandidates': paycorSchemaEntry(
		'applicantTrackingSystem.listCandidates',
	),
	'applicantTrackingSystem.listJobs': paycorSchemaEntry(
		'applicantTrackingSystem.listJobs',
	),
	'businessEntity.create': paycorSchemaEntry('businessEntity.create'),
	'businessEntity.getPayrollCustomFieldsValues': paycorSchemaEntry(
		'businessEntity.getPayrollCustomFieldsValues',
	),
	'businessEntity.getPayrollCustomFieldsValuesForLegalEntity':
		paycorSchemaEntry(
			'businessEntity.getPayrollCustomFieldsValuesForLegalEntity',
		),
	'employeeBenefitClassification.list': paycorSchemaEntry(
		'employeeBenefitClassification.list',
	),
	'employeeCertifications.create': paycorSchemaEntry(
		'employeeCertifications.create',
	),
	'employeeCertifications.list': paycorSchemaEntry(
		'employeeCertifications.list',
	),
	'employeeCertifications.update': paycorSchemaEntry(
		'employeeCertifications.update',
	),
	'employeeCustomFields.list': paycorSchemaEntry('employeeCustomFields.list'),
	'employeeCustomFields.update': paycorSchemaEntry(
		'employeeCustomFields.update',
	),
	'employeeDeductions.create': paycorSchemaEntry('employeeDeductions.create'),
	'employeeDeductions.get': paycorSchemaEntry('employeeDeductions.get'),
	'employeeDeductions.list': paycorSchemaEntry('employeeDeductions.list'),
	'employeeDeductions.update': paycorSchemaEntry('employeeDeductions.update'),
	'employeeDirectDeposits.createDirectDeposits': paycorSchemaEntry(
		'employeeDirectDeposits.createDirectDeposits',
	),
	'employeeDirectDeposits.createHsaAccounts': paycorSchemaEntry(
		'employeeDirectDeposits.createHsaAccounts',
	),
	'employeeDirectDeposits.get': paycorSchemaEntry('employeeDirectDeposits.get'),
	'employeeDirectDeposits.listDirectDeposits': paycorSchemaEntry(
		'employeeDirectDeposits.listDirectDeposits',
	),
	'employeeDirectDeposits.listHsaAccounts': paycorSchemaEntry(
		'employeeDirectDeposits.listHsaAccounts',
	),
	'employeeDirectDeposits.updateDirectDeposits': paycorSchemaEntry(
		'employeeDirectDeposits.updateDirectDeposits',
	),
	'employeeDirectDeposits.updateHsaAccounts': paycorSchemaEntry(
		'employeeDirectDeposits.updateHsaAccounts',
	),
	'employeeDocuments.list': paycorSchemaEntry('employeeDocuments.list'),
	'employeeEarnings.create': paycorSchemaEntry('employeeEarnings.create'),
	'employeeEarnings.get': paycorSchemaEntry('employeeEarnings.get'),
	'employeeEarnings.list': paycorSchemaEntry('employeeEarnings.list'),
	'employeeEarnings.update': paycorSchemaEntry('employeeEarnings.update'),
	'employeeEmergencyContact.create': paycorSchemaEntry(
		'employeeEmergencyContact.create',
	),
	'employeeHours.get': paycorSchemaEntry('employeeHours.get'),
	'employeeOnboarding.create': paycorSchemaEntry('employeeOnboarding.create'),
	'employeeOnboarding.listI9dElegateUsers': paycorSchemaEntry(
		'employeeOnboarding.listI9dElegateUsers',
	),
	'employeeOnboarding.listOnboardingNotificationUsers': paycorSchemaEntry(
		'employeeOnboarding.listOnboardingNotificationUsers',
	),
	'employeeOnboarding.listOnboardingemployees': paycorSchemaEntry(
		'employeeOnboarding.listOnboardingemployees',
	),
	'employeePayRates.create': paycorSchemaEntry('employeePayRates.create'),
	'employeePayRates.delete': paycorSchemaEntry('employeePayRates.delete'),
	'employeePayRates.listPayrates': paycorSchemaEntry(
		'employeePayRates.listPayrates',
	),
	'employeePayRates.listUnpaidPayrates': paycorSchemaEntry(
		'employeePayRates.listUnpaidPayrates',
	),
	'employeePayRates.update': paycorSchemaEntry('employeePayRates.update'),
	'employeePaySchedule.list': paycorSchemaEntry('employeePaySchedule.list'),
	'employeePayStubs.get': paycorSchemaEntry('employeePayStubs.get'),
	'employeePayStubs.listPaystubs': paycorSchemaEntry(
		'employeePayStubs.listPaystubs',
	),
	'employeePayStubs.listPaystubsForLegalEntity': paycorSchemaEntry(
		'employeePayStubs.listPaystubsForLegalEntity',
	),
	'employeePayStubs.listPaystubsytd': paycorSchemaEntry(
		'employeePayStubs.listPaystubsytd',
	),
	'employeePayrollHours.createPayrollHours': paycorSchemaEntry(
		'employeePayrollHours.createPayrollHours',
	),
	'employeePayrollHours.createPayrollHoursForEmployee': paycorSchemaEntry(
		'employeePayrollHours.createPayrollHoursForEmployee',
	),
	'employeePayrollHours.list': paycorSchemaEntry('employeePayrollHours.list'),
	'employeePreProcessedCheckData.get': paycorSchemaEntry(
		'employeePreProcessedCheckData.get',
	),
	'employeeScheduling.create': paycorSchemaEntry('employeeScheduling.create'),
	'employeeScheduling.delete': paycorSchemaEntry('employeeScheduling.delete'),
	'employeeScheduling.get': paycorSchemaEntry('employeeScheduling.get'),
	'employeeScheduling.listSchedulingJobs': paycorSchemaEntry(
		'employeeScheduling.listSchedulingJobs',
	),
	'employeeScheduling.listSchedulingShifts': paycorSchemaEntry(
		'employeeScheduling.listSchedulingShifts',
	),
	'employeeScheduling.update': paycorSchemaEntry('employeeScheduling.update'),
	'employeeTaxes.create': paycorSchemaEntry('employeeTaxes.create'),
	'employeeTaxes.getFilingStatus': paycorSchemaEntry(
		'employeeTaxes.getFilingStatus',
	),
	'employeeTaxes.getTaxFields': paycorSchemaEntry('employeeTaxes.getTaxFields'),
	'employeeTaxes.list': paycorSchemaEntry('employeeTaxes.list'),
	'employeeTaxes.updateFederalTaxWithholding': paycorSchemaEntry(
		'employeeTaxes.updateFederalTaxWithholding',
	),
	'employeeTaxes.updateTaxes': paycorSchemaEntry('employeeTaxes.updateTaxes'),
	'employeeTimeCardHours.listTimeCard': paycorSchemaEntry(
		'employeeTimeCardHours.listTimeCard',
	),
	'employeeTimeCardHours.listTimeCardForLegalEntity': paycorSchemaEntry(
		'employeeTimeCardHours.listTimeCardForLegalEntity',
	),
	'employeeTimeCardPunches.listPunches': paycorSchemaEntry(
		'employeeTimeCardPunches.listPunches',
	),
	'employeeTimeCardPunches.listPunchesForLegalEntity': paycorSchemaEntry(
		'employeeTimeCardPunches.listPunchesForLegalEntity',
	),
	'employeeTimeOffAccruals.listTimeoffaccruals': paycorSchemaEntry(
		'employeeTimeOffAccruals.listTimeoffaccruals',
	),
	'employeeTimeOffAccruals.listTimeoffaccrualsForLegalEntity':
		paycorSchemaEntry(
			'employeeTimeOffAccruals.listTimeoffaccrualsForLegalEntity',
		),
	'employeeTimeOffPlanAssignment.create': paycorSchemaEntry(
		'employeeTimeOffPlanAssignment.create',
	),
	'employeeTimeOffPlanAssignment.deleteMany': paycorSchemaEntry(
		'employeeTimeOffPlanAssignment.deleteMany',
	),
	'employeeTimeOffPlanAssignment.list': paycorSchemaEntry(
		'employeeTimeOffPlanAssignment.list',
	),
	'employeeTimeOffPlanAssignment.updateStartingBalance': paycorSchemaEntry(
		'employeeTimeOffPlanAssignment.updateStartingBalance',
	),
	'employeeTimeOffPlanAssignment.updateTimeOffPlanAssignment':
		paycorSchemaEntry(
			'employeeTimeOffPlanAssignment.updateTimeOffPlanAssignment',
		),
	'employees.create': paycorSchemaEntry('employees.create'),
	'employees.get': paycorSchemaEntry('employees.get'),
	'employees.list': paycorSchemaEntry('employees.list'),
	'employees.listEmployeesIdentifyingData': paycorSchemaEntry(
		'employees.listEmployeesIdentifyingData',
	),
	'employees.listTenants': paycorSchemaEntry('employees.listTenants'),
	'employees.updateContact': paycorSchemaEntry('employees.updateContact'),
	'employees.updateIdentifyingData': paycorSchemaEntry(
		'employees.updateIdentifyingData',
	),
	'employees.updatePayGroup': paycorSchemaEntry('employees.updatePayGroup'),
	'employees.updatePersonalData': paycorSchemaEntry(
		'employees.updatePersonalData',
	),
	'employees.updatePosition': paycorSchemaEntry('employees.updatePosition'),
	'employees.updatePositionAndStatus': paycorSchemaEntry(
		'employees.updatePositionAndStatus',
	),
	'employees.updateStatus': paycorSchemaEntry('employees.updateStatus'),
	'generalLedger.listGeneralledger': paycorSchemaEntry(
		'generalLedger.listGeneralledger',
	),
	'generalLedger.listGeneralledgerbydepth': paycorSchemaEntry(
		'generalLedger.listGeneralledgerbydepth',
	),
	'generalLedger.listGeneralledgerwithemployee': paycorSchemaEntry(
		'generalLedger.listGeneralledgerwithemployee',
	),
	'generalLedger.listGeneralledgerwithemployeebydepth': paycorSchemaEntry(
		'generalLedger.listGeneralledgerwithemployeebydepth',
	),
	'generalLedgerJobCosting.listGeneralLedgerJobCostingWithEmployee':
		paycorSchemaEntry(
			'generalLedgerJobCosting.listGeneralLedgerJobCostingWithEmployee',
		),
	'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingData':
		paycorSchemaEntry(
			'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingData',
		),
	'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingWithEmployee':
		paycorSchemaEntry(
			'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingWithEmployee',
		),
	'generalLedgerJobCosting.listLegalEntities': paycorSchemaEntry(
		'generalLedgerJobCosting.listLegalEntities',
	),
	'jobTitles.list': paycorSchemaEntry('jobTitles.list'),
	'laborCategories.list': paycorSchemaEntry('laborCategories.list'),
	'laborCodes.create': paycorSchemaEntry('laborCodes.create'),
	'laborCodes.list': paycorSchemaEntry('laborCodes.list'),
	'laborCodes.update': paycorSchemaEntry('laborCodes.update'),
	'laborCodesWithRates.create': paycorSchemaEntry('laborCodesWithRates.create'),
	'laborCodesWithRates.list': paycorSchemaEntry('laborCodesWithRates.list'),
	'laborProfiles.listLaborcodes': paycorSchemaEntry(
		'laborProfiles.listLaborcodes',
	),
	'laborProfiles.listLaborprofiles': paycorSchemaEntry(
		'laborProfiles.listLaborprofiles',
	),
	'legalEntities.getActivatedLegalEntityTenantList': paycorSchemaEntry(
		'legalEntities.getActivatedLegalEntityTenantList',
	),
	'legalEntities.getBasiclocationinformation': paycorSchemaEntry(
		'legalEntities.getBasiclocationinformation',
	),
	'legalEntities.getLegalEntities': paycorSchemaEntry(
		'legalEntities.getLegalEntities',
	),
	'legalEntities.getSettings': paycorSchemaEntry('legalEntities.getSettings'),
	'legalEntityActivityTypes.list': paycorSchemaEntry(
		'legalEntityActivityTypes.list',
	),
	'legalEntityCertifications.listCertificationOrganizations': paycorSchemaEntry(
		'legalEntityCertifications.listCertificationOrganizations',
	),
	'legalEntityCertifications.listCertifications': paycorSchemaEntry(
		'legalEntityCertifications.listCertifications',
	),
	'legalEntityCustomFields.listForLegalEntities': paycorSchemaEntry(
		'legalEntityCustomFields.listForLegalEntities',
	),
	'legalEntityCustomFields.listForLegalEntity': paycorSchemaEntry(
		'legalEntityCustomFields.listForLegalEntity',
	),
	'legalEntityDeals.get': paycorSchemaEntry('legalEntityDeals.get'),
	'legalEntityDeductions.list': paycorSchemaEntry('legalEntityDeductions.list'),
	'legalEntityDepartments.create': paycorSchemaEntry(
		'legalEntityDepartments.create',
	),
	'legalEntityDepartments.get': paycorSchemaEntry('legalEntityDepartments.get'),
	'legalEntityDepartments.list': paycorSchemaEntry(
		'legalEntityDepartments.list',
	),
	'legalEntityDepartments.update': paycorSchemaEntry(
		'legalEntityDepartments.update',
	),
	'legalEntityEarnings.list': paycorSchemaEntry('legalEntityEarnings.list'),
	'legalEntityForecasting.createCalculateddemandforecasting': paycorSchemaEntry(
		'legalEntityForecasting.createCalculateddemandforecasting',
	),
	'legalEntityForecasting.createCalculatedforecasting': paycorSchemaEntry(
		'legalEntityForecasting.createCalculatedforecasting',
	),
	'legalEntityForecasting.createForecasting': paycorSchemaEntry(
		'legalEntityForecasting.createForecasting',
	),
	'legalEntityForecasting.delete': paycorSchemaEntry(
		'legalEntityForecasting.delete',
	),
	'legalEntityForecasting.listCalculatedforecasting': paycorSchemaEntry(
		'legalEntityForecasting.listCalculatedforecasting',
	),
	'legalEntityForecasting.listForecasting': paycorSchemaEntry(
		'legalEntityForecasting.listForecasting',
	),
	'legalEntityJobTitles.list': paycorSchemaEntry('legalEntityJobTitles.list'),
	'legalEntityLocks.get': paycorSchemaEntry('legalEntityLocks.get'),
	'legalEntityPayData.list': paycorSchemaEntry('legalEntityPayData.list'),
	'legalEntityPayGroups.list': paycorSchemaEntry('legalEntityPayGroups.list'),
	'legalEntityPayRates.list': paycorSchemaEntry('legalEntityPayRates.list'),
	'legalEntityPaySchedule.list': paycorSchemaEntry(
		'legalEntityPaySchedule.list',
	),
	'legalEntityPayrollProcessingData.list': paycorSchemaEntry(
		'legalEntityPayrollProcessingData.list',
	),
	'legalEntityScheduleGroups.list': paycorSchemaEntry(
		'legalEntityScheduleGroups.list',
	),
	'legalEntityServices.get': paycorSchemaEntry('legalEntityServices.get'),
	'legalEntityStatusReason.list': paycorSchemaEntry(
		'legalEntityStatusReason.list',
	),
	'legalEntityTaxes.list': paycorSchemaEntry('legalEntityTaxes.list'),
	'legalEntityTimeData.approveTimeCards': paycorSchemaEntry(
		'legalEntityTimeData.approveTimeCards',
	),
	'legalEntityTimeData.createHours': paycorSchemaEntry(
		'legalEntityTimeData.createHours',
	),
	'legalEntityTimeData.createMissedPunchRequests': paycorSchemaEntry(
		'legalEntityTimeData.createMissedPunchRequests',
	),
	'legalEntityTimeData.createPayItems': paycorSchemaEntry(
		'legalEntityTimeData.createPayItems',
	),
	'legalEntityTimeData.createPunches': paycorSchemaEntry(
		'legalEntityTimeData.createPunches',
	),
	'legalEntityTimeData.deleteHours': paycorSchemaEntry(
		'legalEntityTimeData.deleteHours',
	),
	'legalEntityTimeData.deletePayItems': paycorSchemaEntry(
		'legalEntityTimeData.deletePayItems',
	),
	'legalEntityTimeData.deletePunches': paycorSchemaEntry(
		'legalEntityTimeData.deletePunches',
	),
	'legalEntityTimeData.getEmployeePolicyGroupData': paycorSchemaEntry(
		'legalEntityTimeData.getEmployeePolicyGroupData',
	),
	'legalEntityTimeData.getEmployeePunchProfileData': paycorSchemaEntry(
		'legalEntityTimeData.getEmployeePunchProfileData',
	),
	'legalEntityTimeData.listEmployeeHours': paycorSchemaEntry(
		'legalEntityTimeData.listEmployeeHours',
	),
	'legalEntityTimeData.listEmployeePunches': paycorSchemaEntry(
		'legalEntityTimeData.listEmployeePunches',
	),
	'legalEntityTimeData.listHourErrorLog': paycorSchemaEntry(
		'legalEntityTimeData.listHourErrorLog',
	),
	'legalEntityTimeData.listMissedPunchRequests': paycorSchemaEntry(
		'legalEntityTimeData.listMissedPunchRequests',
	),
	'legalEntityTimeData.listPayItemErrorLog': paycorSchemaEntry(
		'legalEntityTimeData.listPayItemErrorLog',
	),
	'legalEntityTimeData.listPayItems': paycorSchemaEntry(
		'legalEntityTimeData.listPayItems',
	),
	'legalEntityTimeData.listPunchErrorLog': paycorSchemaEntry(
		'legalEntityTimeData.listPunchErrorLog',
	),
	'legalEntityTimeData.listReasonCodes': paycorSchemaEntry(
		'legalEntityTimeData.listReasonCodes',
	),
	'legalEntityTimeData.listTimeCardApprovalErrorLog': paycorSchemaEntry(
		'legalEntityTimeData.listTimeCardApprovalErrorLog',
	),
	'legalEntityTimeData.listUnassignedpunches': paycorSchemaEntry(
		'legalEntityTimeData.listUnassignedpunches',
	),
	'legalEntityTimeData.resolveMissedPunchRequests': paycorSchemaEntry(
		'legalEntityTimeData.resolveMissedPunchRequests',
	),
	'legalEntityTimeData.unapproveTimeCards': paycorSchemaEntry(
		'legalEntityTimeData.unapproveTimeCards',
	),
	'legalEntityTimeData.unlockPayPeriod': paycorSchemaEntry(
		'legalEntityTimeData.unlockPayPeriod',
	),
	'legalEntityTimeData.updateHours': paycorSchemaEntry(
		'legalEntityTimeData.updateHours',
	),
	'legalEntityTimeData.updatePayItems': paycorSchemaEntry(
		'legalEntityTimeData.updatePayItems',
	),
	'legalEntityTimeData.updatePunches': paycorSchemaEntry(
		'legalEntityTimeData.updatePunches',
	),
	'legalEntityTimeOffPlans.list': paycorSchemaEntry(
		'legalEntityTimeOffPlans.list',
	),
	'legalEntityTimeOffTypes.list': paycorSchemaEntry(
		'legalEntityTimeOffTypes.list',
	),
	'legalEntityWorkLocations.create': paycorSchemaEntry(
		'legalEntityWorkLocations.create',
	),
	'legalEntityWorkLocations.delete': paycorSchemaEntry(
		'legalEntityWorkLocations.delete',
	),
	'legalEntityWorkLocations.get': paycorSchemaEntry(
		'legalEntityWorkLocations.get',
	),
	'legalEntityWorkLocations.list': paycorSchemaEntry(
		'legalEntityWorkLocations.list',
	),
	'legalEntityWorkLocations.update': paycorSchemaEntry(
		'legalEntityWorkLocations.update',
	),
	'legalEntityWorkSites.list': paycorSchemaEntry('legalEntityWorkSites.list'),
	'managerProfiles.list': paycorSchemaEntry('managerProfiles.list'),
	'perkDeductions.createPerkdeduction': paycorSchemaEntry(
		'perkDeductions.createPerkdeduction',
	),
	'perkDeductions.createPerkdeductionForEmployee': paycorSchemaEntry(
		'perkDeductions.createPerkdeductionForEmployee',
	),
	'perkDeductions.listPerkdeduction': paycorSchemaEntry(
		'perkDeductions.listPerkdeduction',
	),
	'perkDeductions.listPerkdeductionForEmployee': paycorSchemaEntry(
		'perkDeductions.listPerkdeductionForEmployee',
	),
	'perkDeductions.listPerksPaystubDeductionsByPartner': paycorSchemaEntry(
		'perkDeductions.listPerksPaystubDeductionsByPartner',
	),
	'perkDeductions.listPerksPaystubDeductionsByPartnerForLegalEntity':
		paycorSchemaEntry(
			'perkDeductions.listPerksPaystubDeductionsByPartnerForLegalEntity',
		),
	'perkDeductions.updatePerkdeduction': paycorSchemaEntry(
		'perkDeductions.updatePerkdeduction',
	),
	'perkDeductions.updatePerkdeductionForEmployee': paycorSchemaEntry(
		'perkDeductions.updatePerkdeductionForEmployee',
	),
	'personStatusHistory.list': paycorSchemaEntry('personStatusHistory.list'),
	'persons.getEmployees': paycorSchemaEntry('persons.getEmployees'),
	'persons.getTenants': paycorSchemaEntry('persons.getTenants'),
	'persons.listLegalEntities': paycorSchemaEntry('persons.listLegalEntities'),
	'persons.listTenants': paycorSchemaEntry('persons.listTenants'),
	'retirementData.list': paycorSchemaEntry('retirementData.list'),
	'tenants.get': paycorSchemaEntry('tenants.get'),
	'tenants.list': paycorSchemaEntry('tenants.list'),
	'timeOffRequests.create': paycorSchemaEntry('timeOffRequests.create'),
	'timeOffRequests.deleteMany': paycorSchemaEntry('timeOffRequests.deleteMany'),
	'timeOffRequests.get': paycorSchemaEntry('timeOffRequests.get'),
	'timeOffRequests.listTimeOffRequestsErrorLog': paycorSchemaEntry(
		'timeOffRequests.listTimeOffRequestsErrorLog',
	),
	'timeOffRequests.listTimeoffrequests': paycorSchemaEntry(
		'timeOffRequests.listTimeoffrequests',
	),
	'timeOffRequests.listTimeoffrequestsForLegalEntity': paycorSchemaEntry(
		'timeOffRequests.listTimeoffrequestsForLegalEntity',
	),
	'timeOffRequests.update': paycorSchemaEntry('timeOffRequests.update'),
} satisfies RequiredPluginEndpointSchemas<typeof paycorEndpointsNested>;

export const paycorEndpointMeta = {
	'applicantTrackingSystem.create': {
		riskLevel: 'write',
		description: 'Create ATS Candidate.',
	},
	'applicantTrackingSystem.getCandidates': {
		riskLevel: 'read',
		description: 'View ATS Candidate by Candidate Id.',
	},
	'applicantTrackingSystem.getJobs': {
		riskLevel: 'read',
		description: 'View ATS Account Job by ATS Job Id.',
	},
	'applicantTrackingSystem.listAccounts': {
		riskLevel: 'read',
		description:
			'View ATS Accounts By Legal Entity Id. Pass the response continuationToken to fetch the next page.',
	},
	'applicantTrackingSystem.listCandidates': {
		riskLevel: 'read',
		description:
			'View ATS Candidates By Job Id. Pass the response continuationToken to fetch the next page.',
	},
	'applicantTrackingSystem.listJobs': {
		riskLevel: 'read',
		description:
			'View ATS Account jobs by ATS Account ID. Pass the response continuationToken to fetch the next page.',
	},
	'businessEntity.create': {
		riskLevel: 'write',
		description: 'Create Or Update Legal Entity Custom field values.',
	},
	'businessEntity.getPayrollCustomFieldsValues': {
		riskLevel: 'read',
		description:
			'Get Payroll Business Entity Custom Field Values By Legal Entity. Pass the response continuationToken to fetch the next page.',
	},
	'businessEntity.getPayrollCustomFieldsValuesForLegalEntity': {
		riskLevel: 'read',
		description:
			'Get Payroll Business Entity Custom Field Values By Entity Type Id.',
	},
	'employeeBenefitClassification.list': {
		riskLevel: 'read',
		description: 'View Employee Benefit Classification By Employee Id.',
	},
	'employeeCertifications.create': {
		riskLevel: 'destructive',
		description: 'Create and Update Certification.',
	},
	'employeeCertifications.list': {
		riskLevel: 'read',
		description:
			'View Certification Information for Employee. Pass the response continuationToken to fetch the next page.',
	},
	'employeeCertifications.update': {
		riskLevel: 'destructive',
		description: 'Create and Update Certification.',
	},
	'employeeCustomFields.list': {
		riskLevel: 'read',
		description:
			'View Employee Custom Fields. Pass the response continuationToken to fetch the next page.',
	},
	'employeeCustomFields.update': {
		riskLevel: 'destructive',
		description: 'Update Employee Custom Fields.',
	},
	'employeeDeductions.create': {
		riskLevel: 'destructive',
		description:
			'Tip: first call "Get Legal Entity Deductions by Legal Entity ID" to get the valid Deduction Codes Data Access: Add Employee Deduction.',
	},
	'employeeDeductions.get': {
		riskLevel: 'read',
		description: 'View Employee Deduction Information.',
	},
	'employeeDeductions.list': {
		riskLevel: 'read',
		description:
			'View Employee Deductions Information. Pass the response continuationToken to fetch the next page.',
	},
	'employeeDeductions.update': {
		riskLevel: 'destructive',
		description: 'Update Employee Deduction.',
	},
	'employeeDirectDeposits.createDirectDeposits': {
		riskLevel: 'destructive',
		description: 'Add Employee Direct Deposit.',
	},
	'employeeDirectDeposits.createHsaAccounts': {
		riskLevel: 'destructive',
		description: 'Add Employee HSA Account.',
	},
	'employeeDirectDeposits.get': {
		riskLevel: 'read',
		description:
			'View Employee Direct Deposit Information by Direct Deposit Id Optional Data Access: Include Unmasked Direct Deposit Account Number.',
	},
	'employeeDirectDeposits.listDirectDeposits': {
		riskLevel: 'read',
		description:
			'View Employee Direct Deposit Information by Employee Id. Pass the response continuationToken to fetch the next page.',
	},
	'employeeDirectDeposits.listHsaAccounts': {
		riskLevel: 'read',
		description:
			'View Employee HSA Account Information. Pass the response continuationToken to fetch the next page.',
	},
	'employeeDirectDeposits.updateDirectDeposits': {
		riskLevel: 'destructive',
		description: 'Update Employee Direct Deposit Information.',
	},
	'employeeDirectDeposits.updateHsaAccounts': {
		riskLevel: 'destructive',
		description: 'Update Employee HSA Account Information.',
	},
	'employeeDocuments.list': {
		riskLevel: 'read',
		description:
			'Start Date and End Date are required parameters. Data Access: Get Employee Pay Stub Document Link. Pass the response continuationToken to fetch the next page.',
	},
	'employeeEarnings.create': {
		riskLevel: 'destructive',
		description: 'Add Employee Earning.',
	},
	'employeeEarnings.get': {
		riskLevel: 'read',
		description: 'View Employee Earning Information.',
	},
	'employeeEarnings.list': {
		riskLevel: 'read',
		description:
			'View Employee Earnings Information. Pass the response continuationToken to fetch the next page.',
	},
	'employeeEarnings.update': {
		riskLevel: 'destructive',
		description: 'Update Employee Earning.',
	},
	'employeeEmergencyContact.create': {
		riskLevel: 'destructive',
		description:
			'Either Home Phone, Work Phone or Mobile Phone must be specified Data Access: Create Emergency Contact.',
	},
	'employeeHours.get': {
		riskLevel: 'read',
		description:
			"This pulls Hours and Punch data from Paycor's Perform Time system, for one employee. * Clients *do not* need to run payroll before hours are returned by this endpoint. * Our Public API currently does not include whether the hours have already been Approved or not. Date requirements: * Start Date and End Date must not be more than one year ago * Start Date must not be in future * Start date and end date range can be no greater than 90 days Data Access: View Employee Hours.",
	},
	'employeeOnboarding.create': {
		riskLevel: 'destructive',
		description:
			'This will allow partners to add a new employee entry for pending hire Data Access: Create Employee Onboarding.',
	},
	'employeeOnboarding.listI9dElegateUsers': {
		riskLevel: 'read',
		description:
			'This endpoint allows partners to see the I9 delegate users. Data Access: View I9 Delegate Users. Pass the response continuationToken to fetch the next page.',
	},
	'employeeOnboarding.listOnboardingNotificationUsers': {
		riskLevel: 'read',
		description:
			'This endpoint allows partners to retrieve Onboarding Notification Users. Data Access: View Legal Entity Onboarding Notification Users. Pass the response continuationToken to fetch the next page.',
	},
	'employeeOnboarding.listOnboardingemployees': {
		riskLevel: 'read',
		description:
			'This endpoint allows partners to see the employees in the onboarding state. Data Access: View Legal Entity Onboarding Employees. Pass the response continuationToken to fetch the next page.',
	},
	'employeePayRates.create': {
		riskLevel: 'destructive',
		description:
			"This immediately creates a new payrate related to an Employee in Paycor's system. There is no way to undo or reverse this operation. Data Access: Create Employee PayRates Sequence numbers must be consecutive and unique.",
	},
	'employeePayRates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Employee PayRates.',
	},
	'employeePayRates.listPayrates': {
		riskLevel: 'read',
		description:
			'View Employee Payrates. Pass the response continuationToken to fetch the next page.',
	},
	'employeePayRates.listUnpaidPayrates': {
		riskLevel: 'read',
		description: 'Get Unpaid Employee Payrates By Employee Id.',
	},
	'employeePayRates.update': {
		riskLevel: 'destructive',
		description: 'Update Employee PayRates.',
	},
	'employeePaySchedule.list': {
		riskLevel: 'read',
		description:
			"This API will return upcoming pay scheduled for a given employee (upcoming check dates), or allow looking up the check date for specific pay period dates. * You must either specify the exact Period Start & End Date, or leave them blank. * Alternatively you may consider 'GET Legal Entity Pay Schedule' which takes a range parameter. * You can look up pay period dates from 'GET Legal Entity Pay Schedule' (scheduled dates) or 'GET Legal Entity Pay Data' (actual dates) * The actual pay dates may change depending on when the client admin processes payroll. Data Access: View Employee Pay Schedule. Pass the response continuationToken to fetch the next page.",
	},
	'employeePayStubs.get': {
		riskLevel: 'read',
		description:
			'* To Check Date is required parameter. * To get a list of check dates, you can use the GET Legal Entity Pay data endpoint. Data Access: View Paystub Information YTD.',
	},
	'employeePayStubs.listPaystubs': {
		riskLevel: 'read',
		description:
			"Note: Either CheckDate, ProcessDate, PlannerId, or a Check Date Range (startCheckDate / endCheckDate) is required as a parameter. You can find a list of valid dates by calling 'GET Legal Entity Pay Data by Legal Entity ID'. Data Access: View Paystub Information. Pass the response continuationToken to fetch the next page.",
	},
	'employeePayStubs.listPaystubsForLegalEntity': {
		riskLevel: 'read',
		description:
			'Note: Either CheckDate, ProcessDate or PlannerId is required as a parameter. Data Access: View Paystub Information by Legal Entity Id. Pass the response continuationToken to fetch the next page.',
	},
	'employeePayStubs.listPaystubsytd': {
		riskLevel: 'read',
		description:
			'* To Check Date is required parameter. * To get a list of check dates, you can use the GET Legal Entity Pay data endpoint. Data Access: View Paystub Information YTD By Legal Entity. Pass the response continuationToken to fetch the next page.',
	},
	'employeePayrollHours.createPayrollHours': {
		riskLevel: 'destructive',
		description:
			'Required parameters in body are: IntegrationVendor, ProcessId, LegalEntityId, EmployeeId, DepartmentCode, EarningCode, BusinessStartDate Data Access: Import Employee Hours and Earnings to Paygrid.',
	},
	'employeePayrollHours.createPayrollHoursForEmployee': {
		riskLevel: 'destructive',
		description: 'Import Payroll Hours to Employee.',
	},
	'employeePayrollHours.list': {
		riskLevel: 'read',
		description: 'View Legal Entity Imported Payroll Hours.',
	},
	'employeePreProcessedCheckData.get': {
		riskLevel: 'read',
		description: 'View Employee Pre-processed Check Data by EmployeeID.',
	},
	'employeeScheduling.create': {
		riskLevel: 'destructive',
		description: 'Create Scheduling Shifts.',
	},
	'employeeScheduling.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Scheduling Shift.',
	},
	'employeeScheduling.get': {
		riskLevel: 'read',
		description: 'View Scheduling Shift.',
	},
	'employeeScheduling.listSchedulingJobs': {
		riskLevel: 'read',
		description:
			'View Legal Entity Scheduling Jobs. Pass the response continuationToken to fetch the next page.',
	},
	'employeeScheduling.listSchedulingShifts': {
		riskLevel: 'read',
		description:
			'View scheduling shifts. Pass the response continuationToken to fetch the next page.',
	},
	'employeeScheduling.update': {
		riskLevel: 'destructive',
		description: 'Update Scheduling Shifts.',
	},
	'employeeTaxes.create': {
		riskLevel: 'destructive',
		description:
			'* Use GET Tax Fields by Tax Code to determine payload needed to complete this call Data Access: Create Employee Tax.',
	},
	'employeeTaxes.getFilingStatus': {
		riskLevel: 'read',
		description: 'View Filing Status by Tax Code.',
	},
	'employeeTaxes.getTaxFields': {
		riskLevel: 'read',
		description:
			'* This endpoint will allow you to pass in a Tax Code and will return the fields that are expected to be passed for PUT/POST Employee Taxes * To get the Tax Codes available for your account to be used for this endpoint, use GET Legal Entity Taxes by Legal Entity ID Data Access: Get Tax Fields By Tax Code.',
	},
	'employeeTaxes.list': {
		riskLevel: 'read',
		description:
			'View Employee Taxes. Pass the response continuationToken to fetch the next page.',
	},
	'employeeTaxes.updateFederalTaxWithholding': {
		riskLevel: 'destructive',
		description: 'Update Employee Federal Tax Withholding.',
	},
	'employeeTaxes.updateTaxes': {
		riskLevel: 'destructive',
		description:
			'* Use GET Tax Fields by Tax Code to determine payload needed to complete this call Data Access: Update Employee Tax.',
	},
	'employeeTimeCardHours.listTimeCard': {
		riskLevel: 'read',
		description:
			"This pulls Hours and Punch data from Paycor's Perform Time system, for one employee. * Clients *do not* need to run payroll before hours are returned by this endpoint. * Our Public API currently does not include whether the hours have already been Approved or not. * Employee Time Card hours may be delayed by 20 minutes. Date requirements: * Start Date and End Date must not be more than one year ago * Start Date must not be in future * Start date and end date range can be no greater than 90 days Data Access: View Employee Time Card Hours. Pass the response continuationToken to fetch the next page.",
	},
	'employeeTimeCardHours.listTimeCardForLegalEntity': {
		riskLevel: 'read',
		description:
			"This pulls Hours and Punch data from Paycor's Perform Time system, for one legal entity. * Clients *do not* need to run payroll before hours are returned by this endpoint. * Our Public API currently does not include whether the hours have already been Approved or not. * Time Card hours may be delayed by 20 minutes. Date requirements: * Start Date and End Date must not be more than one year ago * Start Date must not be in future * Start date and end date range can be no greater than 90 days Data Access: View Employee Time Card Hours By Legal Entity Id. Pass the response continuationToken to fetch the next page.",
	},
	'employeeTimeCardPunches.listPunches': {
		riskLevel: 'read',
		description:
			"This pulls Punches data from Paycor's Perform Time system for one employee. * Clients *do not* need to run payroll before hours are returned by this endpoint. * Our Public API currently does not include whether the hours have already been Approved or not. * Time Card punches may be delayed by 20 minutes. Date requirements: * Start Date and End Date must not be more than one year ago * Start Date must not be in future * Start date and end date range can be no greater than 90 days * Only dates will be considered, time will be set to 00:00:00 for start date and 23:59:59 for end date Data Access: View Employee Time Card Punches Endpoint can only be used if the Client has the Perform Time Service. Pass the response continuationToken to fetch the next page.",
	},
	'employeeTimeCardPunches.listPunchesForLegalEntity': {
		riskLevel: 'read',
		description:
			"This pulls Punches data from Paycor's Perform Time system, for one legal entity. * Clients *do not* need to run payroll before hours are returned by this endpoint. * Our Public API currently does not include whether the hours have already been Approved or not. * Time Card hours may be delayed by 20 minutes. Date requirements: * Start Date and End Date must not be more than one year ago * Start Date must not be in future * Start date and end date range can be no greater than 90 days * Only dates will be considered, time will be set to 00:00:00 for start date and 23:59:59 for end date Data Access: View Employee Time Card Punches By Legal Entity Id Endpoint can only be used if the Client has the Perform Time Service. Pass the response continuationToken to fetch the next page.",
	},
	'employeeTimeOffAccruals.listTimeoffaccruals': {
		riskLevel: 'read',
		description:
			'View Employee Timeoff Accruals by Employee Id. Pass the response continuationToken to fetch the next page.',
	},
	'employeeTimeOffAccruals.listTimeoffaccrualsForLegalEntity': {
		riskLevel: 'read',
		description:
			'View Employee Timeoff Accruals by Legal Entity Id. Pass the response continuationToken to fetch the next page.',
	},
	'employeeTimeOffPlanAssignment.create': {
		riskLevel: 'destructive',
		description: 'Assign an Employee to Time Off Plans.',
	},
	'employeeTimeOffPlanAssignment.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Assignment of an Employee to Time Off Plans.',
	},
	'employeeTimeOffPlanAssignment.list': {
		riskLevel: 'read',
		description: 'Get Assignment of an Employee to Time Off Plans.',
	},
	'employeeTimeOffPlanAssignment.updateStartingBalance': {
		riskLevel: 'destructive',
		description: 'Update an Employee Starting Balance to Time Off Plans.',
	},
	'employeeTimeOffPlanAssignment.updateTimeOffPlanAssignment': {
		riskLevel: 'destructive',
		description: 'Update an Employee Assignment to Time Off Plans.',
	},
	'employees.create': {
		riskLevel: 'destructive',
		description:
			'This immediately "hires" a new employee and associated Person in Paycor\'s system. There is no way to undo or reverse this operation. After creating an employee, please wait sixty seconds before using employeeId to call other endpoints. Data Access: Create Employee.',
	},
	'employees.get': {
		riskLevel: 'read',
		description:
			"Tip: you can retrieve a valid EmployeeID guid via endpoints like 'Get Employees by Legal Entity ID' Data Access: View Employee Information.",
	},
	'employees.list': {
		riskLevel: 'read',
		description:
			'View Legal Entity Employees. Pass the response continuationToken to fetch the next page.',
	},
	'employees.listEmployeesIdentifyingData': {
		riskLevel: 'read',
		description:
			'View Legal Entity Employees Identifying Data Optional Data Access: View Legal Entity Employees SSN and BirthDate. Pass the response continuationToken to fetch the next page.',
	},
	'employees.listTenants': {
		riskLevel: 'read',
		description:
			'View Tenant Employees. Pass the response continuationToken to fetch the next page.',
	},
	'employees.updateContact': {
		riskLevel: 'destructive',
		description:
			"This immediately updates an employee's contact information and associated Person's in Paycor's system. Data Access: Update Employee Contact.",
	},
	'employees.updateIdentifyingData': {
		riskLevel: 'destructive',
		description:
			"This endpoint updates an employee's personal information. Data Access: Update Employee Identifying Data.",
	},
	'employees.updatePayGroup': {
		riskLevel: 'destructive',
		description:
			"This endpoint updates an employee's paygroup. Data Access: Update Employee Paygroup.",
	},
	'employees.updatePersonalData': {
		riskLevel: 'destructive',
		description:
			"This endpoint updates an employee's personal data. Data Access: Update Employee Personal Data.",
	},
	'employees.updatePosition': {
		riskLevel: 'destructive',
		description:
			"This endpoint updates an employee's position information. Data Access: Update Employee Position.",
	},
	'employees.updatePositionAndStatus': {
		riskLevel: 'destructive',
		description:
			"This endpoint updates an employee's status and position information. Data Access: Update Employee Position And Status.",
	},
	'employees.updateStatus': {
		riskLevel: 'destructive',
		description:
			'This endpoint updates an employee status information. Data Access: Update Employee Status Data.',
	},
	'generalLedger.listGeneralledger': {
		riskLevel: 'read',
		description:
			'* Planner id is required Data Access: View General Ledger Data. Pass the response continuationToken to fetch the next page.',
	},
	'generalLedger.listGeneralledgerbydepth': {
		riskLevel: 'read',
		description:
			'* Planner id is required * Depth is required (1–10) Data Access: View General Ledger Data. Pass the response continuationToken to fetch the next page.',
	},
	'generalLedger.listGeneralledgerwithemployee': {
		riskLevel: 'read',
		description:
			'View General Ledger With Employee Data. Pass the response continuationToken to fetch the next page.',
	},
	'generalLedger.listGeneralledgerwithemployeebydepth': {
		riskLevel: 'read',
		description:
			'* Planner id is required * Depth is required (1–99) Data Access: View General Ledger With Employee Data. Pass the response continuationToken to fetch the next page.',
	},
	'generalLedgerJobCosting.listGeneralLedgerJobCostingWithEmployee': {
		riskLevel: 'read',
		description:
			'View General Ledger Job Costing With Employee Data. Pass the response continuationToken to fetch the next page.',
	},
	'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingData': {
		riskLevel: 'read',
		description:
			'View General Ledger Work Location Job Costing Data. Pass the response continuationToken to fetch the next page.',
	},
	'generalLedgerJobCosting.listGeneralLedgerWorkLocationJobCostingWithEmployee':
		{
			riskLevel: 'read',
			description:
				'View General Ledger Work Location Job Costing With Employee Data. Pass the response continuationToken to fetch the next page.',
		},
	'generalLedgerJobCosting.listLegalEntities': {
		riskLevel: 'read',
		description:
			'View General Ledger Job Costing Data. Pass the response continuationToken to fetch the next page.',
	},
	'jobTitles.list': {
		riskLevel: 'read',
		description:
			'Job Titles are configured at a Tenant level, unlike most other objects which are configured at a Legal Entity level. Data Access: View Tenant Job Titles. Pass the response continuationToken to fetch the next page.',
	},
	'laborCategories.list': {
		riskLevel: 'read',
		description:
			'To make this call you will need the Job Costing or Workforce Management Service. Data Access: View Labor Categories by Legal Entity Id. Pass the response continuationToken to fetch the next page.',
	},
	'laborCodes.create': {
		riskLevel: 'destructive',
		description:
			"This immediately creates a new labor code related to a Legal Entity in Paycor's system. There is no way to undo or reverse this operation. * Required body attributes: * LaborCategoryId * Code * LaborCodeName To make this call you will need the Job Costing or Workforce Management Service. Data Access: Create and Update Labor Codes.",
	},
	'laborCodes.list': {
		riskLevel: 'read',
		description:
			'Returns list of all Labor Code items. * Labor code is not active if effective start date is after current date or if effective end date is before current date. To make this call you will need the Job Costing or Workforce Management Service. Data Access: View Labor Codes by Legal Entity Id. Pass the response continuationToken to fetch the next page.',
	},
	'laborCodes.update': {
		riskLevel: 'write',
		description:
			"This operation updates specified labor code in Paycor's system. To make this call you will need the Job Costing or Workforce Management Service. LaborCodeId is required. Data Access: Create and Update Labor Codes.",
	},
	'laborCodesWithRates.create': {
		riskLevel: 'write',
		description:
			"This operation creates a labor code with associated rates for a Legal Entity in Paycor's system. * Required body attributes: * LaborCategoryId * LaborCodeName * LaborCode * Rates[].Action (permitted values: A, D) * Rates[].EffectiveStartDate * Rates[].Rate (required when Action is 'A') To make this call you will need the Job Costing or Workforce Management Service. Data Access: Create and Update Labor Codes.",
	},
	'laborCodesWithRates.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated collection of labor codes with associated rates for a Legal Entity. To make this call you will need the Job Costing or Workforce Management Service. Data Access: View Labor Codes by Legal Entity Id. Pass the response continuationToken to fetch the next page.',
	},
	'laborProfiles.listLaborcodes': {
		riskLevel: 'read',
		description:
			'Returns list of all Labor Code items for specific Legal Entity ID and and Labor Profile ID. * Labor code is not active if effective start date is after current date or if effective end date is before current date. To make this call you will need the Job Costing or Workforce Management Service. Data Access: View Labor Codes by Legal Entity Id and Labor Profile Id. Pass the response continuationToken to fetch the next page.',
	},
	'laborProfiles.listLaborprofiles': {
		riskLevel: 'read',
		description:
			'View Labor Profiles. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntities.getActivatedLegalEntityTenantList': {
		riskLevel: 'read',
		description: 'Get Legal Entities/Tenants for the user logged in.',
	},
	'legalEntities.getBasiclocationinformation': {
		riskLevel: 'read',
		description: 'View Legal Entity Basic Location Information.',
	},
	'legalEntities.getLegalEntities': {
		riskLevel: 'read',
		description: 'View Legal Entity Basic Information.',
	},
	'legalEntities.getSettings': {
		riskLevel: 'read',
		description: 'View Legal Entity Settings Information.',
	},
	'legalEntityActivityTypes.list': {
		riskLevel: 'read',
		description:
			'View Activity Types by Legal Entity. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityCertifications.listCertificationOrganizations': {
		riskLevel: 'read',
		description:
			'View Certification Organizations for Legal Entity. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityCertifications.listCertifications': {
		riskLevel: 'read',
		description:
			"Tip: you can retrieve a list of certiifcates via endpoints like 'Get Certificates by Legal Entity ID' Data Access: View Certification Information for Legal Entity. Pass the response continuationToken to fetch the next page.",
	},
	'legalEntityCustomFields.listForLegalEntities': {
		riskLevel: 'write',
		description:
			'View custom fields across multiple Legal Entities Validation Rules: - At least one Legal Entity ID is required - Either FieldNames or FieldValues must be provided (but not both). Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityCustomFields.listForLegalEntity': {
		riskLevel: 'write',
		description:
			"Legal Entity CustomFields Validation Rules: - Filters are optional; if omitted, all custom fields are returned - If filters are provided, each filter's FieldName must be non-null and non-empty - If FieldValue is set on a filter, FieldName must also be set - Use continuationToken to retrieve subsequent pages. Pass the response continuationToken to fetch the next page.",
	},
	'legalEntityDeals.get': {
		riskLevel: 'read',
		description:
			'Returns closed-won opportunity deal line items for the specified legal entity within the given lookback window. Data Access: Get Deals By Legal Entity ID.',
	},
	'legalEntityDeductions.list': {
		riskLevel: 'read',
		description:
			'View Legal Entity Deductions. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityDepartments.create': {
		riskLevel: 'write',
		description:
			'Creates new Department With Custom Fields for a Legal Entity. * the newly created Department With Custom Fields will take at least 60 seconds to propagate through the system Data Access: Create and Update Legal Entity Departments.',
	},
	'legalEntityDepartments.get': {
		riskLevel: 'read',
		description: 'View Legal Entity Departments by Department Id.',
	},
	'legalEntityDepartments.list': {
		riskLevel: 'read',
		description:
			'View Legal Entity Departments Information. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityDepartments.update': {
		riskLevel: 'write',
		description:
			'Updates existing Department for a Legal Entity. * The update of the Department will take at least 60 seconds to propagate through the system * When updating top level departments, payroll id should be used as parent id Data Access: Create and Update Legal Entity Departments.',
	},
	'legalEntityEarnings.list': {
		riskLevel: 'read',
		description:
			'. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityForecasting.createCalculateddemandforecasting': {
		riskLevel: 'destructive',
		description:
			'Add Legal Entity Calculated Demand Forecasting Data Data requirements: * Accepts Maximum of 5000 Objects in Request Body.',
	},
	'legalEntityForecasting.createCalculatedforecasting': {
		riskLevel: 'destructive',
		description:
			'Add Legal Entity Calculated Forecasting Data Data requirements: * Accepts Maximum of 5000 Objects in Request Body.',
	},
	'legalEntityForecasting.createForecasting': {
		riskLevel: 'destructive',
		description:
			'Data requirements: * Accepts Maximum of 5000 Objects in Request Body. Data Access: Add Legal Entity Forecasting Data.',
	},
	'legalEntityForecasting.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Legal Entity Calculated Demand Forecasting Data.',
	},
	'legalEntityForecasting.listCalculatedforecasting': {
		riskLevel: 'read',
		description:
			'View Legal Entity Calculated Forecasting Data. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityForecasting.listForecasting': {
		riskLevel: 'read',
		description:
			'View Legal Entity Forecasting Data. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityJobTitles.list': {
		riskLevel: 'read',
		description:
			'Job Titles are configured at a Tenant level, unlike most other objects which are configured at a Legal Entity level. Data Access: View Legal Entity Job Titles. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityLocks.get': {
		riskLevel: 'read',
		description:
			'View Legal Entity Lock Data. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityPayData.list': {
		riskLevel: 'read',
		description:
			"This endpoint returns the dates that particular employees were actually paid. * You can retrieve all employees by not passing EmployeeId, or you can pass EmployeeId to filter. * The returned values (Check Date or Process Date) can be used as an input for GET Employee Pay Stubs. * Only dates from provided fromCheckDate and toCheckDate are used. * Requires exactly one filtering parameter to be passed in. Choose *one* of these three: * Check Date range: parameters fromCheckDate and toCheckDate * Process Date: the single date the payrun was processed. * PlannerID: You can retrieve your Planner ID by using the Legal Entity Payroll Processing Data endpoint. * Returns one object per pay date, even if there were multiple paychecks on that same date. * Does include Additional Payruns, which don't have to follow the schedule and can be used for bonuses. Data Access: View Paydata Information. Pass the response continuationToken to fetch the next page.",
	},
	'legalEntityPayGroups.list': {
		riskLevel: 'read',
		description:
			'View Legal Entity Pay Groups. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityPayRates.list': {
		riskLevel: 'read',
		description:
			'Returns pay rate information for each active employee in the Legal Entity. Data Access: View Legal Entity Payrates. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityPaySchedule.list': {
		riskLevel: 'read',
		description:
			'This returns the schedule of regularly-scheduled payruns for a given Paygroup and date range. * Tip: first list the Paygroups within a Legal Entity using GET Legal Entity Pay Groups, in order to populate the payGroupId parameter * Tip: You can take the returned Check Dates or Process Dates and pass into Get Employee Pay Stubs by EmployeeID Note that query parameters PayGroupId, AsOfDate and UntilDate are required. Data Access: View Pay Schedule Information. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityPayrollProcessingData.list': {
		riskLevel: 'read',
		description:
			'* By default, only Regular Payruns will be returned. Data Access: View Legal Entity Payroll Processing Data. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityScheduleGroups.list': {
		riskLevel: 'read',
		description:
			'View Legal Entity Schedule Groups. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityServices.get': {
		riskLevel: 'read',
		description: 'View Legal Entity Services.',
	},
	'legalEntityStatusReason.list': {
		riskLevel: 'read',
		description: 'Legal Entity Status Reason.',
	},
	'legalEntityTaxes.list': {
		riskLevel: 'read',
		description:
			'View Legal Entity Taxes. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityTimeData.approveTimeCards': {
		riskLevel: 'destructive',
		description:
			'Approve Time Cards for Employee(s) Tip: * Maximum allowed number of records per request: 100 * Use the Tracking ID (CorrelationId) returned to track processing status * Date range must not exceed 31 days for each employee * StartDate must be less than or equal to EndDate.',
	},
	'legalEntityTimeData.createHours': {
		riskLevel: 'destructive',
		description:
			'Create Hours for Employee(s) Tip: * Use the Tracking ID for the hours being created to check if there are any errors with the hours. * To check Hour error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Employee Hour error logs by Legal Entity Id and Tracking Id.',
	},
	'legalEntityTimeData.createMissedPunchRequests': {
		riskLevel: 'destructive',
		description:
			'Create Missed Punch Requests for Employee(s) Tip: * Maximum allowed number of records per request: 100 * Use the Tracking ID for the missedPunchRequestsforEmployees being created to check if there are any errors with the missedpunches. * To check MissedPunchRequestsforEmployee error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Punch error logs by Legal Entity Id and Tracking Id.',
	},
	'legalEntityTimeData.createPayItems': {
		riskLevel: 'destructive',
		description:
			'Tip: * It can take up to 5 minutes for a created Pay Item to return from the API. * Maximum allowed number of records per request: 100 Data Access: Create Pay Items for Employee(s) Tip: * Use the Tracking ID for the payitem being created to check if there are any errors with the payitems. * To check PayItem error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Employee PayItem Request error logs by Legal Entity Id and Tracking Id.',
	},
	'legalEntityTimeData.createPunches': {
		riskLevel: 'destructive',
		description:
			'Create Punches for Employee(s) Tip: * Use the Tracking ID for the punches being created to check if there are any errors with the punches. * To check Punch error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Punch error logs by Legal Entity Id and Tracking Id.',
	},
	'legalEntityTimeData.deleteHours': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Tip: * Ensure that the HourId provided is valid and exists in the system. * Maximum allowed number of records per request: 100 Data Access: Delete Employee Hours By Hour Id Tip: * Use the Tracking ID for the hours being deleted to check if there are any errors with the hours. * To check Hour error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Employee hour error logs by Legal Entity Id and Tracking Id.',
	},
	'legalEntityTimeData.deletePayItems': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Tip: * Ensure that the PayItemId provided is valid and exists in the system. * Maximum allowed number of records per request: 100 Data Access: Delete Employee PayItems by PayItemId Tip: * Use the Tracking ID for the payitems being deleted to check if there are any errors with the payitems. * To check PayItem error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Employee PayItem Request error logs by Legal Entity Id and Tracking Id.',
	},
	'legalEntityTimeData.deletePunches': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Tip: * Ensure that the PunchId provided is valid and exists in the system. * Maximum allowed number of records per request: 100 Data Access: Delete Employee Punches by Punch Id Tip: * Use the Tracking ID for the punches being deleted to check if there are any errors with the punches. * To check Punch error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Punches error logs by Legal Entity Id and Tracking Id.',
	},
	'legalEntityTimeData.getEmployeePolicyGroupData': {
		riskLevel: 'read',
		description:
			'Tip: * It can take up to 5 minutes for a employee policy group data to return from the API. Data Access: View Employee Policy Group Data by EmployeeId.',
	},
	'legalEntityTimeData.getEmployeePunchProfileData': {
		riskLevel: 'read',
		description:
			'Tip: * It can take up to 5 minutes for a employee punch profile data to return from the API. Data Access: View Employee Punch Profile Data by EmployeeId.',
	},
	'legalEntityTimeData.listEmployeeHours': {
		riskLevel: 'read',
		description:
			'Tip: * It can take up to 5 minutes for a created Hours to return from the API. Date requirements: * Start date and end date range can be no greater than 31 days Data Access: View Employee Hours by EmployeeId. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityTimeData.listEmployeePunches': {
		riskLevel: 'read',
		description:
			'Tip: * It can take up to 5 minutes for a created Punches to return from the API. Date requirements: * Start date and end date range can be no greater than 31 days Data Access: View Employee Punches by EmployeeId. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityTimeData.listHourErrorLog': {
		riskLevel: 'read',
		description:
			'View Hour Error Log. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityTimeData.listMissedPunchRequests': {
		riskLevel: 'read',
		description:
			'Tip: * It can take up to 5 minutes for Missed Punch requests to return from the API. Date requirements: * Start date and end date range can be upto 31 days Data Access: Get Missed Punch Requests by Legal Entity Id. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityTimeData.listPayItemErrorLog': {
		riskLevel: 'read',
		description:
			'View Pay Item Error Log. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityTimeData.listPayItems': {
		riskLevel: 'read',
		description:
			'Tip: * It can take up to 5 minutes for a created Pay Item to return from the API. Date requirements: * Start date and end date range can be no greater than 30 days Data Access: View Employee Pay Items by Legal Entity ID. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityTimeData.listPunchErrorLog': {
		riskLevel: 'read',
		description:
			'View Punch Error Log. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityTimeData.listReasonCodes': {
		riskLevel: 'read',
		description:
			'Get Reason Codes by Legal Entity ID. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityTimeData.listTimeCardApprovalErrorLog': {
		riskLevel: 'read',
		description:
			'View Approval/Unapproval Error log. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityTimeData.listUnassignedpunches': {
		riskLevel: 'read',
		description:
			"This pulls Punches data from Paycor's Perform Time system for one employee. * Clients *do not* need to run payroll before hours are returned by this endpoint. * Our Public API currently does not include whether the hours have already been Approved or not. * Time Card punches may be delayed by 20 minutes. Date requirements: * Start Date and End Date must not be more than one year ago * Start Date must not be in future * Start date and end date range can be no greater than 90 days Data Access: View Legal Entity Unassigned Punches Endpoint can only be used if the Client has the Perform Time Service. Pass the response continuationToken to fetch the next page.",
	},
	'legalEntityTimeData.resolveMissedPunchRequests': {
		riskLevel: 'destructive',
		description:
			'Tip: * Maximum allowed number of records per request: 100 * Missed Punch Request can be either Approve or Deny. Data Access: Approve or Deny Missed Punch Requests by Legal Entity Id Tip: * Use the Tracking ID for the approveOrDenyMissedPunchRequests being updated to check if there are any errors with the missedpunches. * To check ApproveOrDenyMissedPunchRequests error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Punch error logs by Legal Entity Id and Tracking Id.',
	},
	'legalEntityTimeData.unapproveTimeCards': {
		riskLevel: 'destructive',
		description:
			'Unapprove Time Cards for Employee(s) Tip: * Maximum allowed number of records per request: 100 * Use the Tracking ID (CorrelationId) returned to track processing status * Date range must not exceed 31 days for each employee * StartDate must be less than or equal to EndDate * Only previously approved time cards can be unapproved.',
	},
	'legalEntityTimeData.unlockPayPeriod': {
		riskLevel: 'destructive',
		description:
			"Unlocks a specific employee's pay period to allow retro pay processing. Data Access: Add Unlock Employee Pay Period for Retro Pay Requirements: * The legal entity must have the Perform Time service enabled. * startDate must be earlier than or equal to endDate. Tip: * Use this endpoint to unlock a pay period before submitting retro pay adjustments. * The employeeId is the Paycor employee GUID available from the Get Employee endpoints.",
	},
	'legalEntityTimeData.updateHours': {
		riskLevel: 'destructive',
		description:
			'Tip: * Ensure that the HourId provided is valid and exists in the system. * Maximum allowed number of records per request: 100 * StartDateTime of the Hour cannot be edited. Data Access: Update Employee Hours by Hour Id Tip: * Use the Tracking ID for the hours being updated to check if there are any errors with the hours. * To check Hour error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Employee Hour error logs by Legal Entity Id and Tracking Id.',
	},
	'legalEntityTimeData.updatePayItems': {
		riskLevel: 'destructive',
		description:
			'Tip: * Ensure that the PayItemId provided is valid and exists in the system. * Maximum allowed number of records per request: 100 * DateTime of the PayItem cannot be edited. Data Access: Update Employee PayItems by PayItemId Tip: * Use the Tracking ID for the payitems being updated to check if there are any errors with the payitems. * To check PayItem error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Employee PayItem Request error logs by Legal Entity Id and Tracking Id.',
	},
	'legalEntityTimeData.updatePunches': {
		riskLevel: 'destructive',
		description:
			'Tip: * Ensure that the PunchId provided is valid and exists in the system. * Maximum allowed number of records per request: 100 Data Access: Update Employee Punches by Punch Id Tip: * Use the Tracking ID for the punches being updated to check if there are any errors with the punches. * To check Punch error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Punches error logs by Legal Entity Id and Tracking Id.',
	},
	'legalEntityTimeOffPlans.list': {
		riskLevel: 'read',
		description:
			'View Legal Entity Time Off Plans. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityTimeOffTypes.list': {
		riskLevel: 'read',
		description:
			'View Legal Entity Time Off Types. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityWorkLocations.create': {
		riskLevel: 'destructive',
		description:
			'The newly created work location will take up to 10 minutes to propagate through the system. Data Access: Create Legal Entity Work Location.',
	},
	'legalEntityWorkLocations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Legal Entity Work Location.',
	},
	'legalEntityWorkLocations.get': {
		riskLevel: 'read',
		description: 'View Legal Entity Work Location.',
	},
	'legalEntityWorkLocations.list': {
		riskLevel: 'read',
		description:
			'View Legal Entity Work Locations. Pass the response continuationToken to fetch the next page.',
	},
	'legalEntityWorkLocations.update': {
		riskLevel: 'destructive',
		description: 'Update Legal Entity Work Location.',
	},
	'legalEntityWorkSites.list': {
		riskLevel: 'read',
		description:
			'View Legal Entity Work Sites. Pass the response continuationToken to fetch the next page.',
	},
	'managerProfiles.list': {
		riskLevel: 'read',
		description:
			'View Legal Entity Manager Profiles. Pass the response continuationToken to fetch the next page.',
	},
	'perkDeductions.createPerkdeduction': {
		riskLevel: 'destructive',
		description:
			'Creates a new Perk deduction for the specified legal entity. Data Access: Create Perk Deduction By Legal Entity ID.',
	},
	'perkDeductions.createPerkdeductionForEmployee': {
		riskLevel: 'destructive',
		description:
			'Creates a new Perk deduction for the specified employee. Data Access: Create Perk Deduction By Employee ID.',
	},
	'perkDeductions.listPerkdeduction': {
		riskLevel: 'read',
		description:
			'Returns a list of Perk deductions associated with the specified legal entity. Data Access: View Perk Deductions By Legal Entity ID.',
	},
	'perkDeductions.listPerkdeductionForEmployee': {
		riskLevel: 'read',
		description:
			'Returns a list of Perk deductions associated with the specified employee. Data Access: View Perk Deductions By Employee ID.',
	},
	'perkDeductions.listPerksPaystubDeductionsByPartner': {
		riskLevel: 'read',
		description:
			'Returns a list of perks paystub deductions by partner for the specified planner. The legal entity is resolved from the planner ID. Data Access: View Perks Paystub Deductions By Partner.',
	},
	'perkDeductions.listPerksPaystubDeductionsByPartnerForLegalEntity': {
		riskLevel: 'read',
		description:
			'Returns a list of perks paystub deductions by partner associated with the specified legal entity and planner. Note: This endpoint is planned for deprecation at a later time. Use GET /v1/planners/{plannerId}/perksPaystubDeductionsByPartner instead. Data Access: View Perks Paystub Deductions By Partner.',
	},
	'perkDeductions.updatePerkdeduction': {
		riskLevel: 'destructive',
		description:
			'Updates an existing Perk deduction for the specified legal entity. Data Access: Update Perk Deduction By Legal Entity ID.',
	},
	'perkDeductions.updatePerkdeductionForEmployee': {
		riskLevel: 'destructive',
		description:
			'Updates an existing Perk deduction for the specified employee. Data Access: Update Perk Deduction By Employee ID.',
	},
	'personStatusHistory.list': {
		riskLevel: 'read',
		description:
			'Retrieves the status history for a specific person within a given tenant. Data Access: View Person Status History. Pass the response continuationToken to fetch the next page.',
	},
	'persons.getEmployees': {
		riskLevel: 'read',
		description: 'View Employee Person.',
	},
	'persons.getTenants': {
		riskLevel: 'read',
		description:
			'Note that PersonID and TenantID must always be passed together. Data Access: View Person Information.',
	},
	'persons.listLegalEntities': {
		riskLevel: 'read',
		description:
			'View Legal Entity Persons. Pass the response continuationToken to fetch the next page.',
	},
	'persons.listTenants': {
		riskLevel: 'read',
		description:
			'PersonList provides a subset of the full Person fields. Data Access: View Tenant Persons. Pass the response continuationToken to fetch the next page.',
	},
	'retirementData.list': {
		riskLevel: 'read',
		description:
			'View Retirement Data. Pass the response continuationToken to fetch the next page.',
	},
	'tenants.get': {
		riskLevel: 'read',
		description: 'View Tenant Information.',
	},
	'tenants.list': {
		riskLevel: 'read',
		description:
			'Work Locations are configured at a Tenant level, unlike most other objects which are configured at a Legal Entity level. Data Access: View Tenant Work Locations. Pass the response continuationToken to fetch the next page.',
	},
	'timeOffRequests.create': {
		riskLevel: 'destructive',
		description:
			'Data requirements: * Accepts Maximum of 200 Objects in Request Body. * StartTime and EndTime must not be more than one year ago. Data Access: Add Timeoff Requests Tip: * It can take up to 5 minutes for successfully created Time Off Requests to return from the API. * Use the Tracking ID for the timeoffRequests being created to check if there are any errors with the timeoffRequests. * To check TimeoffRequests error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Employee Timeoff Request error logs by Legal Entity Id and Tracking Id.',
	},
	'timeOffRequests.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Tip: * Ensure that the TimeOffRequestId provided is valid and exists in the system. * Maximum allowed number of records per request: 100 Data Access: Delete Employee Time Off Requests By Time Off Request Id * Use the Tracking ID of the timeoffRequests being deleted to check if there are any errors with the timeoffRequests. * To check TimeoffRequests error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Employee Timeoff Request error logs by Legal Entity Id and Tracking Id.',
	},
	'timeOffRequests.get': {
		riskLevel: 'read',
		description: 'View Timeoff Requests by Timeoff Request Id.',
	},
	'timeOffRequests.listTimeOffRequestsErrorLog': {
		riskLevel: 'read',
		description:
			'View Timeoff Requests Error log by Legal entity Id and Tracking Id. Pass the response continuationToken to fetch the next page.',
	},
	'timeOffRequests.listTimeoffrequests': {
		riskLevel: 'read',
		description:
			'Date requirements: * Start Date and End Date must not be more than one year ago * Start date and end date range can be no greater than 90 days Data Access: View Timeoff Requests by Employee Id. Pass the response continuationToken to fetch the next page.',
	},
	'timeOffRequests.listTimeoffrequestsForLegalEntity': {
		riskLevel: 'read',
		description:
			'Date requirements: * Start Date and End Date must not be more than one year ago * Start date and end date range can be no greater than 90 days Data Access: View Timeoff Requests by Legal Entity Id. Pass the response continuationToken to fetch the next page.',
	},
	'timeOffRequests.update': {
		riskLevel: 'destructive',
		description:
			'Tip: * Ensure that the TimeOffRequestId provided is valid and exists in the system. * Maximum allowed number of records per request: 100. * Only pending TimeOffRequests can be approved or denied. Data Access: Update Employee Time Off Requests By Time Off Request Id * Use the Tracking ID for the timeoffRequests being updated to check if there are any errors with the timeoffRequests. * To check TimeoffRequests error logs by Legal Entity ID and Tracking ID, use the following GET endpoint: Get Employee Timeoff Request error logs by Legal Entity Id and Tracking Id.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof paycorEndpointsNested>;
