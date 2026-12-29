// Generated with endpoints/operation-types.ts from HiBob's OpenAPI spec:
// one entry per operation in hibob-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { hibobSchemaEntry } from './openapi-schema';
import { createHiBobOperation as op } from './operations';

export const hibobEndpointsNested = {
	actualPayments: {
		search: op('actualPayments.search'),
	},
	adjustments: {
		create: op('adjustments.create'),
	},
	applicationFormAnswers: {
		search: op('applicationFormAnswers.search'),
	},
	applications: {
		search: op('applications.search'),
	},
	avatars: {
		get: op('avatars.get'),
		getByEmail: op('avatars.getByEmail'),
		update: op('avatars.update'),
	},
	balance: {
		list: op('balance.list'),
	},
	bankAccounts: {
		create: op('bankAccounts.create'),
		delete: op('bankAccounts.delete'),
		list: op('bankAccounts.list'),
		update: op('bankAccounts.update'),
	},
	candidateEducations: {
		search: op('candidateEducations.search'),
	},
	candidateExperiences: {
		search: op('candidateExperiences.search'),
	},
	candidateLanguages: {
		search: op('candidateLanguages.search'),
	},
	candidateProfessionalAssociationsMemberships: {
		search: op('candidateProfessionalAssociationsMemberships.search'),
	},
	candidateQualificationsLicenses: {
		search: op('candidateQualificationsLicenses.search'),
	},
	candidateSkills: {
		search: op('candidateSkills.search'),
	},
	candidateVolunteerExperiences: {
		search: op('candidateVolunteerExperiences.search'),
	},
	candidates: {
		search: op('candidates.search'),
	},
	changes: {
		list: op('changes.list'),
	},
	clockIn: {
		create: op('clockIn.create'),
	},
	clockOut: {
		update: op('clockOut.update'),
	},
	companyPeopleEmployeeTables: {
		listMetadataMetadata: op(
			'companyPeopleEmployeeTables.listMetadataMetadata',
		),
	},
	companyReports: {
		downloadDownload: op('companyReports.downloadDownload'),
	},
	confidential: {
		create: op('confidential.create'),
		delete: op('confidential.delete'),
	},
	custom: {
		create: op('custom.create'),
	},
	customTables: {
		create: op('customTables.create'),
		delete: op('customTables.delete'),
		get: op('customTables.get'),
		listForEmployees: op('customTables.listForEmployees'),
		listMetadata: op('customTables.listMetadata'),
		update: op('customTables.update'),
	},
	dailyBreakdown: {
		search: op('dailyBreakdown.search'),
	},
	deduction: {
		create: op('deduction.create'),
		delete: op('deduction.delete'),
		listForEmployees: op('deduction.listForEmployees'),
		update: op('deduction.update'),
	},
	dependents: {
		create: op('dependents.create'),
		delete: op('dependents.delete'),
		listForEmployees: op('dependents.listForEmployees'),
		update: op('dependents.update'),
	},
	docs: {
		getPeople: op('docs.getPeople'),
	},
	docsPeopleConfidential: {
		createUpload: op('docsPeopleConfidential.createUpload'),
	},
	docsPeopleFolders: {
		createUpload: op('docsPeopleFolders.createUpload'),
	},
	employeeFields: {
		create: op('employeeFields.create'),
		delete: op('employeeFields.delete'),
		list: op('employeeFields.list'),
		update: op('employeeFields.update'),
	},
	employeeTables: {
		listMetadata: op('employeeTables.listMetadata'),
	},
	employees: {
		invite: op('employees.invite'),
		revokeAccess: op('employees.revokeAccess'),
		search: op('employees.search'),
		setStartDate: op('employees.setStartDate'),
		terminate: op('employees.terminate'),
	},
	employers: {
		search: op('employers.search'),
		searchMetadata: op('employers.searchMetadata'),
	},
	employment: {
		create: op('employment.create'),
		delete: op('employment.delete'),
		list: op('employment.list'),
		listForEmployees: op('employment.listForEmployees'),
		update: op('employment.update'),
	},
	entitlement: {
		create: op('entitlement.create'),
		delete: op('entitlement.delete'),
		listForEmployees: op('entitlement.listForEmployees'),
		update: op('entitlement.update'),
	},
	entries: {
		create: op('entries.create'),
		delete: op('entries.delete'),
		search: op('entries.search'),
		update: op('entries.update'),
	},
	equities: {
		create: op('equities.create'),
		delete: op('equities.delete'),
		list: op('equities.list'),
		listForEmployees: op('equities.listForEmployees'),
		update: op('equities.update'),
	},
	evaluationScorecardTemplates: {
		search: op('evaluationScorecardTemplates.search'),
	},
	evaluations: {
		search: op('evaluations.search'),
	},
	events: {
		search: op('events.search'),
	},
	folders: {
		delete: op('folders.delete'),
		listMetadata: op('folders.listMetadata'),
	},
	goalCycles: {
		listMetadata: op('goalCycles.listMetadata'),
		search: op('goalCycles.search'),
	},
	goalTypes: {
		listMetadata: op('goalTypes.listMetadata'),
		search: op('goalTypes.search'),
	},
	goals: {
		create: op('goals.create'),
		delete: op('goals.delete'),
		listMetadata: op('goals.listMetadata'),
		search: op('goals.search'),
		update: op('goals.update'),
		updateStatus: op('goals.updateStatus'),
	},
	history: {
		list: op('history.list'),
	},
	import: {
		create: op('import.create'),
	},
	interviews: {
		search: op('interviews.search'),
	},
	jobAds: {
		get: op('jobAds.get'),
		search: op('jobAds.search'),
	},
	jobFamilies: {
		list: op('jobFamilies.list'),
		listMetadata: op('jobFamilies.listMetadata'),
	},
	jobFamilyGroups: {
		list: op('jobFamilyGroups.list'),
		listMetadata: op('jobFamilyGroups.listMetadata'),
	},
	jobOpenings: {
		search: op('jobOpenings.search'),
	},
	jobProfiles: {
		listMetadata: op('jobProfiles.listMetadata'),
		search: op('jobProfiles.search'),
	},
	jobRoles: {
		list: op('jobRoles.list'),
		listMetadata: op('jobRoles.listMetadata'),
	},
	keyResults: {
		create: op('keyResults.create'),
		delete: op('keyResults.delete'),
		listMetadata: op('keyResults.listMetadata'),
		search: op('keyResults.search'),
		update: op('keyResults.update'),
		updateProgress: op('keyResults.updateProgress'),
	},
	lifecycle: {
		list: op('lifecycle.list'),
		listForEmployees: op('lifecycle.listForEmployees'),
	},
	namedLists: {
		create: op('namedLists.create'),
		delete: op('namedLists.delete'),
		get: op('namedLists.get'),
		list: op('namedLists.list'),
		update: op('namedLists.update'),
	},
	names: {
		list: op('names.list'),
	},
	offers: {
		search: op('offers.search'),
	},
	outtoday: {
		list: op('outtoday.list'),
	},
	people: {
		create: op('people.create'),
		get: op('people.get'),
		search: op('people.search'),
		update: op('people.update'),
		updateEmail: op('people.updateEmail'),
	},
	peopleCustomTables: {
		listMetadataMetadata: op('peopleCustomTables.listMetadataMetadata'),
	},
	policies: {
		list: op('policies.list'),
	},
	policyTypes: {
		get: op('policyTypes.get'),
		list: op('policyTypes.list'),
	},
	position: {
		list: op('position.list'),
		search: op('position.search'),
	},
	positionBudget: {
		create: op('positionBudget.create'),
		listMetadata: op('positionBudget.listMetadata'),
		search: op('positionBudget.search'),
		update: op('positionBudget.update'),
	},
	positionOpenings: {
		create: op('positionOpenings.create'),
		delete: op('positionOpenings.delete'),
		listMetadata: op('positionOpenings.listMetadata'),
		search: op('positionOpenings.search'),
		update: op('positionOpenings.update'),
	},
	positions: {
		cancel: op('positions.cancel'),
		create: op('positions.create'),
		update: op('positions.update'),
	},
	proficiencyLevels: {
		list: op('proficiencyLevels.list'),
	},
	profiles: {
		list: op('profiles.list'),
	},
	projectClients: {
		listMetadata: op('projectClients.listMetadata'),
		search: op('projectClients.search'),
	},
	projectTasks: {
		archive: op('projectTasks.archive'),
		create: op('projectTasks.create'),
		listMetadata: op('projectTasks.listMetadata'),
		restore: op('projectTasks.restore'),
		search: op('projectTasks.search'),
		update: op('projectTasks.update'),
	},
	projects: {
		archive: op('projects.archive'),
		create: op('projects.create'),
		listMetadata: op('projects.listMetadata'),
		restore: op('projects.restore'),
		search: op('projects.search'),
		update: op('projects.update'),
	},
	reasonCodes: {
		create: op('reasonCodes.create'),
		list: op('reasonCodes.list'),
	},
	reports: {
		download: op('reports.download'),
		downloadAsync: op('reports.downloadAsync'),
		list: op('reports.list'),
	},
	requests: {
		create: op('requests.create'),
		delete: op('requests.delete'),
		get: op('requests.get'),
	},
	rightToWork: {
		create: op('rightToWork.create'),
		delete: op('rightToWork.delete'),
		listForEmployees: op('rightToWork.listForEmployees'),
		update: op('rightToWork.update'),
	},
	salaries: {
		create: op('salaries.create'),
		delete: op('salaries.delete'),
		list: op('salaries.list'),
		listForEmployees: op('salaries.listForEmployees'),
	},
	scheduleCancellation: {
		create: op('scheduleCancellation.create'),
	},
	shared: {
		create: op('shared.create'),
		delete: op('shared.delete'),
	},
	skills: {
		archive: op('skills.archive'),
		create: op('skills.create'),
		search: op('skills.search'),
		update: op('skills.update'),
	},
	summaries: {
		search: op('summaries.search'),
	},
	tasks: {
		complete: op('tasks.complete'),
		list: op('tasks.list'),
		listByEmployee: op('tasks.listByEmployee'),
	},
	training: {
		create: op('training.create'),
		delete: op('training.delete'),
		list: op('training.list'),
	},
	upload: {
		create: op('upload.create'),
	},
	variable: {
		create: op('variable.create'),
		delete: op('variable.delete'),
		list: op('variable.list'),
		listForEmployees: op('variable.listForEmployees'),
		update: op('variable.update'),
	},
	whosout: {
		list: op('whosout.list'),
	},
	wizards: {
		list: op('wizards.list'),
	},
	work: {
		create: op('work.create'),
		delete: op('work.delete'),
		list: op('work.list'),
		listForEmployees: op('work.listForEmployees'),
		update: op('work.update'),
	},
	workLocations: {
		search: op('workLocations.search'),
		searchMetadata: op('workLocations.searchMetadata'),
	},
} as const;

export const hibobEndpointSchemas = {
	'actualPayments.search': hibobSchemaEntry('actualPayments.search'),
	'adjustments.create': hibobSchemaEntry('adjustments.create'),
	'applicationFormAnswers.search': hibobSchemaEntry(
		'applicationFormAnswers.search',
	),
	'applications.search': hibobSchemaEntry('applications.search'),
	'avatars.get': hibobSchemaEntry('avatars.get'),
	'avatars.getByEmail': hibobSchemaEntry('avatars.getByEmail'),
	'avatars.update': hibobSchemaEntry('avatars.update'),
	'balance.list': hibobSchemaEntry('balance.list'),
	'bankAccounts.create': hibobSchemaEntry('bankAccounts.create'),
	'bankAccounts.delete': hibobSchemaEntry('bankAccounts.delete'),
	'bankAccounts.list': hibobSchemaEntry('bankAccounts.list'),
	'bankAccounts.update': hibobSchemaEntry('bankAccounts.update'),
	'candidateEducations.search': hibobSchemaEntry('candidateEducations.search'),
	'candidateExperiences.search': hibobSchemaEntry(
		'candidateExperiences.search',
	),
	'candidateLanguages.search': hibobSchemaEntry('candidateLanguages.search'),
	'candidateProfessionalAssociationsMemberships.search': hibobSchemaEntry(
		'candidateProfessionalAssociationsMemberships.search',
	),
	'candidateQualificationsLicenses.search': hibobSchemaEntry(
		'candidateQualificationsLicenses.search',
	),
	'candidateSkills.search': hibobSchemaEntry('candidateSkills.search'),
	'candidateVolunteerExperiences.search': hibobSchemaEntry(
		'candidateVolunteerExperiences.search',
	),
	'candidates.search': hibobSchemaEntry('candidates.search'),
	'changes.list': hibobSchemaEntry('changes.list'),
	'clockIn.create': hibobSchemaEntry('clockIn.create'),
	'clockOut.update': hibobSchemaEntry('clockOut.update'),
	'companyPeopleEmployeeTables.listMetadataMetadata': hibobSchemaEntry(
		'companyPeopleEmployeeTables.listMetadataMetadata',
	),
	'companyReports.downloadDownload': hibobSchemaEntry(
		'companyReports.downloadDownload',
	),
	'confidential.create': hibobSchemaEntry('confidential.create'),
	'confidential.delete': hibobSchemaEntry('confidential.delete'),
	'custom.create': hibobSchemaEntry('custom.create'),
	'customTables.create': hibobSchemaEntry('customTables.create'),
	'customTables.delete': hibobSchemaEntry('customTables.delete'),
	'customTables.get': hibobSchemaEntry('customTables.get'),
	'customTables.listForEmployees': hibobSchemaEntry(
		'customTables.listForEmployees',
	),
	'customTables.listMetadata': hibobSchemaEntry('customTables.listMetadata'),
	'customTables.update': hibobSchemaEntry('customTables.update'),
	'dailyBreakdown.search': hibobSchemaEntry('dailyBreakdown.search'),
	'deduction.create': hibobSchemaEntry('deduction.create'),
	'deduction.delete': hibobSchemaEntry('deduction.delete'),
	'deduction.listForEmployees': hibobSchemaEntry('deduction.listForEmployees'),
	'deduction.update': hibobSchemaEntry('deduction.update'),
	'dependents.create': hibobSchemaEntry('dependents.create'),
	'dependents.delete': hibobSchemaEntry('dependents.delete'),
	'dependents.listForEmployees': hibobSchemaEntry(
		'dependents.listForEmployees',
	),
	'dependents.update': hibobSchemaEntry('dependents.update'),
	'docs.getPeople': hibobSchemaEntry('docs.getPeople'),
	'docsPeopleConfidential.createUpload': hibobSchemaEntry(
		'docsPeopleConfidential.createUpload',
	),
	'docsPeopleFolders.createUpload': hibobSchemaEntry(
		'docsPeopleFolders.createUpload',
	),
	'employeeFields.create': hibobSchemaEntry('employeeFields.create'),
	'employeeFields.delete': hibobSchemaEntry('employeeFields.delete'),
	'employeeFields.list': hibobSchemaEntry('employeeFields.list'),
	'employeeFields.update': hibobSchemaEntry('employeeFields.update'),
	'employeeTables.listMetadata': hibobSchemaEntry(
		'employeeTables.listMetadata',
	),
	'employees.invite': hibobSchemaEntry('employees.invite'),
	'employees.revokeAccess': hibobSchemaEntry('employees.revokeAccess'),
	'employees.search': hibobSchemaEntry('employees.search'),
	'employees.setStartDate': hibobSchemaEntry('employees.setStartDate'),
	'employees.terminate': hibobSchemaEntry('employees.terminate'),
	'employers.search': hibobSchemaEntry('employers.search'),
	'employers.searchMetadata': hibobSchemaEntry('employers.searchMetadata'),
	'employment.create': hibobSchemaEntry('employment.create'),
	'employment.delete': hibobSchemaEntry('employment.delete'),
	'employment.list': hibobSchemaEntry('employment.list'),
	'employment.listForEmployees': hibobSchemaEntry(
		'employment.listForEmployees',
	),
	'employment.update': hibobSchemaEntry('employment.update'),
	'entitlement.create': hibobSchemaEntry('entitlement.create'),
	'entitlement.delete': hibobSchemaEntry('entitlement.delete'),
	'entitlement.listForEmployees': hibobSchemaEntry(
		'entitlement.listForEmployees',
	),
	'entitlement.update': hibobSchemaEntry('entitlement.update'),
	'entries.create': hibobSchemaEntry('entries.create'),
	'entries.delete': hibobSchemaEntry('entries.delete'),
	'entries.search': hibobSchemaEntry('entries.search'),
	'entries.update': hibobSchemaEntry('entries.update'),
	'equities.create': hibobSchemaEntry('equities.create'),
	'equities.delete': hibobSchemaEntry('equities.delete'),
	'equities.list': hibobSchemaEntry('equities.list'),
	'equities.listForEmployees': hibobSchemaEntry('equities.listForEmployees'),
	'equities.update': hibobSchemaEntry('equities.update'),
	'evaluationScorecardTemplates.search': hibobSchemaEntry(
		'evaluationScorecardTemplates.search',
	),
	'evaluations.search': hibobSchemaEntry('evaluations.search'),
	'events.search': hibobSchemaEntry('events.search'),
	'folders.delete': hibobSchemaEntry('folders.delete'),
	'folders.listMetadata': hibobSchemaEntry('folders.listMetadata'),
	'goalCycles.listMetadata': hibobSchemaEntry('goalCycles.listMetadata'),
	'goalCycles.search': hibobSchemaEntry('goalCycles.search'),
	'goalTypes.listMetadata': hibobSchemaEntry('goalTypes.listMetadata'),
	'goalTypes.search': hibobSchemaEntry('goalTypes.search'),
	'goals.create': hibobSchemaEntry('goals.create'),
	'goals.delete': hibobSchemaEntry('goals.delete'),
	'goals.listMetadata': hibobSchemaEntry('goals.listMetadata'),
	'goals.search': hibobSchemaEntry('goals.search'),
	'goals.update': hibobSchemaEntry('goals.update'),
	'goals.updateStatus': hibobSchemaEntry('goals.updateStatus'),
	'history.list': hibobSchemaEntry('history.list'),
	'import.create': hibobSchemaEntry('import.create'),
	'interviews.search': hibobSchemaEntry('interviews.search'),
	'jobAds.get': hibobSchemaEntry('jobAds.get'),
	'jobAds.search': hibobSchemaEntry('jobAds.search'),
	'jobFamilies.list': hibobSchemaEntry('jobFamilies.list'),
	'jobFamilies.listMetadata': hibobSchemaEntry('jobFamilies.listMetadata'),
	'jobFamilyGroups.list': hibobSchemaEntry('jobFamilyGroups.list'),
	'jobFamilyGroups.listMetadata': hibobSchemaEntry(
		'jobFamilyGroups.listMetadata',
	),
	'jobOpenings.search': hibobSchemaEntry('jobOpenings.search'),
	'jobProfiles.listMetadata': hibobSchemaEntry('jobProfiles.listMetadata'),
	'jobProfiles.search': hibobSchemaEntry('jobProfiles.search'),
	'jobRoles.list': hibobSchemaEntry('jobRoles.list'),
	'jobRoles.listMetadata': hibobSchemaEntry('jobRoles.listMetadata'),
	'keyResults.create': hibobSchemaEntry('keyResults.create'),
	'keyResults.delete': hibobSchemaEntry('keyResults.delete'),
	'keyResults.listMetadata': hibobSchemaEntry('keyResults.listMetadata'),
	'keyResults.search': hibobSchemaEntry('keyResults.search'),
	'keyResults.update': hibobSchemaEntry('keyResults.update'),
	'keyResults.updateProgress': hibobSchemaEntry('keyResults.updateProgress'),
	'lifecycle.list': hibobSchemaEntry('lifecycle.list'),
	'lifecycle.listForEmployees': hibobSchemaEntry('lifecycle.listForEmployees'),
	'namedLists.create': hibobSchemaEntry('namedLists.create'),
	'namedLists.delete': hibobSchemaEntry('namedLists.delete'),
	'namedLists.get': hibobSchemaEntry('namedLists.get'),
	'namedLists.list': hibobSchemaEntry('namedLists.list'),
	'namedLists.update': hibobSchemaEntry('namedLists.update'),
	'names.list': hibobSchemaEntry('names.list'),
	'offers.search': hibobSchemaEntry('offers.search'),
	'outtoday.list': hibobSchemaEntry('outtoday.list'),
	'people.create': hibobSchemaEntry('people.create'),
	'people.get': hibobSchemaEntry('people.get'),
	'people.search': hibobSchemaEntry('people.search'),
	'people.update': hibobSchemaEntry('people.update'),
	'people.updateEmail': hibobSchemaEntry('people.updateEmail'),
	'peopleCustomTables.listMetadataMetadata': hibobSchemaEntry(
		'peopleCustomTables.listMetadataMetadata',
	),
	'policies.list': hibobSchemaEntry('policies.list'),
	'policyTypes.get': hibobSchemaEntry('policyTypes.get'),
	'policyTypes.list': hibobSchemaEntry('policyTypes.list'),
	'position.list': hibobSchemaEntry('position.list'),
	'position.search': hibobSchemaEntry('position.search'),
	'positionBudget.create': hibobSchemaEntry('positionBudget.create'),
	'positionBudget.listMetadata': hibobSchemaEntry(
		'positionBudget.listMetadata',
	),
	'positionBudget.search': hibobSchemaEntry('positionBudget.search'),
	'positionBudget.update': hibobSchemaEntry('positionBudget.update'),
	'positionOpenings.create': hibobSchemaEntry('positionOpenings.create'),
	'positionOpenings.delete': hibobSchemaEntry('positionOpenings.delete'),
	'positionOpenings.listMetadata': hibobSchemaEntry(
		'positionOpenings.listMetadata',
	),
	'positionOpenings.search': hibobSchemaEntry('positionOpenings.search'),
	'positionOpenings.update': hibobSchemaEntry('positionOpenings.update'),
	'positions.cancel': hibobSchemaEntry('positions.cancel'),
	'positions.create': hibobSchemaEntry('positions.create'),
	'positions.update': hibobSchemaEntry('positions.update'),
	'proficiencyLevels.list': hibobSchemaEntry('proficiencyLevels.list'),
	'profiles.list': hibobSchemaEntry('profiles.list'),
	'projectClients.listMetadata': hibobSchemaEntry(
		'projectClients.listMetadata',
	),
	'projectClients.search': hibobSchemaEntry('projectClients.search'),
	'projectTasks.archive': hibobSchemaEntry('projectTasks.archive'),
	'projectTasks.create': hibobSchemaEntry('projectTasks.create'),
	'projectTasks.listMetadata': hibobSchemaEntry('projectTasks.listMetadata'),
	'projectTasks.restore': hibobSchemaEntry('projectTasks.restore'),
	'projectTasks.search': hibobSchemaEntry('projectTasks.search'),
	'projectTasks.update': hibobSchemaEntry('projectTasks.update'),
	'projects.archive': hibobSchemaEntry('projects.archive'),
	'projects.create': hibobSchemaEntry('projects.create'),
	'projects.listMetadata': hibobSchemaEntry('projects.listMetadata'),
	'projects.restore': hibobSchemaEntry('projects.restore'),
	'projects.search': hibobSchemaEntry('projects.search'),
	'projects.update': hibobSchemaEntry('projects.update'),
	'reasonCodes.create': hibobSchemaEntry('reasonCodes.create'),
	'reasonCodes.list': hibobSchemaEntry('reasonCodes.list'),
	'reports.download': hibobSchemaEntry('reports.download'),
	'reports.downloadAsync': hibobSchemaEntry('reports.downloadAsync'),
	'reports.list': hibobSchemaEntry('reports.list'),
	'requests.create': hibobSchemaEntry('requests.create'),
	'requests.delete': hibobSchemaEntry('requests.delete'),
	'requests.get': hibobSchemaEntry('requests.get'),
	'rightToWork.create': hibobSchemaEntry('rightToWork.create'),
	'rightToWork.delete': hibobSchemaEntry('rightToWork.delete'),
	'rightToWork.listForEmployees': hibobSchemaEntry(
		'rightToWork.listForEmployees',
	),
	'rightToWork.update': hibobSchemaEntry('rightToWork.update'),
	'salaries.create': hibobSchemaEntry('salaries.create'),
	'salaries.delete': hibobSchemaEntry('salaries.delete'),
	'salaries.list': hibobSchemaEntry('salaries.list'),
	'salaries.listForEmployees': hibobSchemaEntry('salaries.listForEmployees'),
	'scheduleCancellation.create': hibobSchemaEntry(
		'scheduleCancellation.create',
	),
	'shared.create': hibobSchemaEntry('shared.create'),
	'shared.delete': hibobSchemaEntry('shared.delete'),
	'skills.archive': hibobSchemaEntry('skills.archive'),
	'skills.create': hibobSchemaEntry('skills.create'),
	'skills.search': hibobSchemaEntry('skills.search'),
	'skills.update': hibobSchemaEntry('skills.update'),
	'summaries.search': hibobSchemaEntry('summaries.search'),
	'tasks.complete': hibobSchemaEntry('tasks.complete'),
	'tasks.list': hibobSchemaEntry('tasks.list'),
	'tasks.listByEmployee': hibobSchemaEntry('tasks.listByEmployee'),
	'training.create': hibobSchemaEntry('training.create'),
	'training.delete': hibobSchemaEntry('training.delete'),
	'training.list': hibobSchemaEntry('training.list'),
	'upload.create': hibobSchemaEntry('upload.create'),
	'variable.create': hibobSchemaEntry('variable.create'),
	'variable.delete': hibobSchemaEntry('variable.delete'),
	'variable.list': hibobSchemaEntry('variable.list'),
	'variable.listForEmployees': hibobSchemaEntry('variable.listForEmployees'),
	'variable.update': hibobSchemaEntry('variable.update'),
	'whosout.list': hibobSchemaEntry('whosout.list'),
	'wizards.list': hibobSchemaEntry('wizards.list'),
	'work.create': hibobSchemaEntry('work.create'),
	'work.delete': hibobSchemaEntry('work.delete'),
	'work.list': hibobSchemaEntry('work.list'),
	'work.listForEmployees': hibobSchemaEntry('work.listForEmployees'),
	'work.update': hibobSchemaEntry('work.update'),
	'workLocations.search': hibobSchemaEntry('workLocations.search'),
	'workLocations.searchMetadata': hibobSchemaEntry(
		'workLocations.searchMetadata',
	),
} satisfies RequiredPluginEndpointSchemas<typeof hibobEndpointsNested>;

export const hibobEndpointMeta = {
	'actualPayments.search': {
		riskLevel: 'read',
		description:
			"This endpoint allows you to search for actual payments based on various filters.<br /> <br /> **<b>Pagination</b>** <br /> This endpoint uses cursor-based pagination to handle large number of table entries. To learn more, see <a href=\"https://apidocs.hibob.com/docs/pagination\" target=”_blank”>Pagination in Bob's API</a> <br><br> <b>Required permissions</b><br> **For all the actual payments table entries**: People's Data > People's fields > Actual Payments (Table) > View history, and View on the table or required columns. <br /> **For the employees**: People's Data > Access data for > Make sure the employees are in the list. Employees that are not listed and were specifically requested will be listed under `errors` in the response. <br><br>**Testing notes**:<br/> 1. Use the testing widget's **Try It!** option to test this endpoint. <br> 2. Request Example: Use the **Examples > Request example** option to see how to initiate body parameters.<br /> 3. **To test more than a single filter**",
	},
	'adjustments.create': {
		riskLevel: 'write',
		description:
			'Create a balance adjustment for a given employee for a given effective date.<br /> <br /> **Permissions required**: Please refer to the main <a href="https://apidocs.hibob.com/reference/time-off#required-permissions">Time off API Required Permissions</a> page.',
	},
	'applicationFormAnswers.search': {
		riskLevel: 'read',
		description:
			"Searches application form answer records using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'applications.search': {
		riskLevel: 'read',
		description:
			"Searches applications using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'avatars.get': {
		riskLevel: 'read',
		description: 'Returns the avatar image URL of the employee.',
	},
	'avatars.getByEmail': {
		riskLevel: 'read',
		description: 'Returns the avatar image URL of the employee.',
	},
	'avatars.update': {
		riskLevel: 'write',
		description:
			"Upload an employee's Avatar by providing a URL to the image to upload.<br />",
	},
	'balance.list': {
		riskLevel: 'read',
		description:
			'Retrieve the balance for a given employee, for a given policy type, as of a given date.<br /> <br /> **Permissions required**: Please refer to the main <a href="https://apidocs.hibob.com/reference/time-off#required-permissions">Time off API Required Permissions</a> page.',
	},
	'bankAccounts.create': {
		riskLevel: 'destructive',
		description: 'Create a new bank account entry for a given employee',
	},
	'bankAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a bank account entry from a given employee's bank accounts table",
	},
	'bankAccounts.list': {
		riskLevel: 'read',
		description:
			"<p>Returns a list of the bank accounts table entries for a given employee.</p> <p><b>Important:</b><br>The Bank Account details are listed under the 'Financial' category in Bob's UI. They include basic bank account details, and may include also a list of bank accounts (if using more than a single bank account). <br><br> <b>If you are using a list of Bank Accounts</b>: <br> Use this endpoint will fetch the <b>list of bank accounts</b>.<br> Use the <a href=\"https://apidocs.hibob.com/reference/get_people-custom-tables-metadata-custom-table-id\"> Read metadata for specific custom table</a> endpoint and provide the table name: `bankAccounts` to fetch the table's metadata. </p> <p><b>If you are using only a single Bank Account</b>: <br> To fetch the basic bank account details (not the table), use the <a href=\"https://apidocs.hibob.com/reference/people\" target=\"_blank\">employee's search endpoint</a> instead, and specify the fields you want to fetch (e.g. 'financial.bankName'). To learn more, s",
	},
	'bankAccounts.update': {
		riskLevel: 'destructive',
		description:
			"This endpoint updates an entry in the employee’s Bank accounts table.<br> The unique identifier for the bank account entry is the entry id. To obtain the employee's bank account entries use the GET /people/{employee-id}/bank-accounts endpoint.<br> <p>**Notes**: <br /> 1. **Out-of-the-box columns**: These columns will be completely overwritten with the data provided in your payload. Any columns not included in the payload will be cleared (set to empty values). 2. **Custom columns**: These columns will remain unchanged unless explicitly included in the payload. </p>",
	},
	'candidateEducations.search': {
		riskLevel: 'read',
		description:
			"Searches candidate education records using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'candidateExperiences.search': {
		riskLevel: 'read',
		description:
			"Searches candidate work experience records using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'candidateLanguages.search': {
		riskLevel: 'read',
		description:
			"Searches candidate language records using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'candidateProfessionalAssociationsMemberships.search': {
		riskLevel: 'read',
		description:
			"Searches candidate professional association membership records using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'candidateQualificationsLicenses.search': {
		riskLevel: 'read',
		description:
			"Searches candidate qualification and license records using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'candidateSkills.search': {
		riskLevel: 'read',
		description:
			"Searches candidate skill records using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'candidateVolunteerExperiences.search': {
		riskLevel: 'read',
		description:
			"Searches candidate volunteer experience records using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'candidates.search': {
		riskLevel: 'read',
		description:
			"Searches candidates using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'changes.list': {
		riskLevel: 'read',
		description:
			"Returns an array of all changes made to time off requests within a specified date range. Each item in the array includes: the time off request details at the time of the change, and the type of change, such as `created` or `deleted`. Optionally, requests that were changed to status `pending` can also be included. <br /><br /> **Notes:** <p> <ul> <li>The results are filtered by **the date the change has occurred** (when the request was created or updated), not the start/end date of the time off request itself. </li> <li>Each change reflects a snapshot of the time off request's status **at the time of the change**, and may not reflect the current status. </li> </ul></p> <p><strong>Durations and cost:</strong></p> <ul> <li> This endpoint returns daily durations only for requests that use day-by-day duration configurations, including: <code>DifferentDayDurations</code>, <code>specificHoursDayDurations</code>, <code>differentSpecificHoursDayDurations</code>. </li> <li>These durations do not",
	},
	'clockIn.create': {
		riskLevel: 'write',
		description:
			'Create a new attendance entry by clocking in the employee identified by the path. Returns the created entry ID.',
	},
	'clockOut.update': {
		riskLevel: 'write',
		description:
			'Record clock-out for the employee identified by the path. Updates the most recent open clock-in entry for that employee with the given clock-out time. Returns the updated entry ID.',
	},
	'companyPeopleEmployeeTables.listMetadataMetadata': {
		riskLevel: 'read',
		description:
			'Returns the schema of a single built-in (out-of-the-box) employee table that has a data endpoint. The response includes the table ID, its category, whether it is effective-dated, and all of its columns, including the custom columns added by the company. To get the table IDs, use `/company/people/employee-tables/metadata`, which lists all the built-in employee tables. The table `id` is the resource name used in the URL to access the table data, both in the per-employee form and in the bulk form. For example, `work` is used in `/people/{id}/work` and in `/bulk/people/work`, and `equities` is used in `/people/{id}/equities` and in `/bulk/people/equities`. Custom tables are not included. For those, see `/people/custom-tables/metadata/{custom_table_id}`.',
	},
	'companyReports.downloadDownload': {
		riskLevel: 'read',
		description:
			'Downloads the report that was generated with the Get the report download URL for polling endpoint.<br /> <br />To download the report:<br /> 1. Use the <a href="https://apidocs.hibob.com/reference/get_company-reports-reportid-download-async" target="_blank">Get the report download URL for polling</a> endpoint to obtain the report URL.<br /> 2. Copy only the name of the report (after the /download/) from the URL returned in the response header, and use it as the `reportName` for download. <br /><br />For example: `https://app.hibob.com/v1/company/reports/download/2022-06-17T11_22_14.798810-test.JsonFormat`<br /> 3. If you receive 204 error response, this means the reports is not ready yet. In this case you should try again.<br /> <br /> <b>Permissions required:</b> <br /> The service user that you use for this call should have the required permissions. To learn more, see <a href="https://apidocs.hibob.com/reference/reports" target="_blank">Reports permissions</a>.',
	},
	'confidential.create': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload a file from a specified URL directly into a confidential folder of a specific employee in Bob. <br><br>Make sure you set the right permissions to the Service User in order to upload the file. See more details in <a href="https://help.hibob.com/hc/en-us/articles/4409792096273-Create-a-document-folder#h_01HDNE82T44QA6632JB9ZGPZ6G">How to set up permissions for People\'s Docs </a>.',
	},
	'confidential.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete a specific document from a confidential folder of a specific employee in Bob. <br><br>Make sure you set the right permissions to the Service User in order to remove the file. See more details in <a href="https://help.hibob.com/hc/en-us/articles/4409792096273-Create-a-document-folder#h_01HDNE82T44QA6632JB9ZGPZ6G">How to set up permissions for People\'s Docs </a>.',
	},
	'custom.create': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload a file from a specified URL directly into a specific custom folder of a specific employee in Bob. <br><br>Make sure you set the right permissions to the Service User in order to upload the file. See more details in <a href="https://help.hibob.com/hc/en-us/articles/4409792096273-Create-a-document-folder#h_01HDNE82T44QA6632JB9ZGPZ6G">How to set up permissions for People\'s Docs </a>.',
	},
	'customTables.create': {
		riskLevel: 'write',
		description:
			'Provide an array of columns and their values. Columns that are defined as **Mandatory** (from the custom column\'s settings) must be provided. <br> Values can be any of the <a href="https://apidocs.hibob.com/docs/fields-metadata#field-types">supported field types</a>.<br><br> **Note**: You can use **Examples > Request Example** option for a basic example, however, we recommend that you copy the endpoint to Postman and test more complicated structures using the JSON editor.',
	},
	'customTables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete custom table entry',
	},
	'customTables.get': {
		riskLevel: 'read',
		description: 'Read all entries of the given custom table',
	},
	'customTables.listForEmployees': {
		riskLevel: 'read',
		description:
			'Returns the entries of one custom table for all employees or a specific list of employees, in a single paginated call. The rows have the same shape as the response of <a href="https://apidocs.hibob.com/reference/get_people-custom-tables-employee-id-custom-table-id" target="_blank">Read all entries of the given custom table</a>. Use <a href="https://apidocs.hibob.com/reference/get_people-custom-tables-metadata" target="_blank">Read metadata of custom tables defined</a> to get the custom table ID and its columns.<br /> <br /> Only custom tables created in Bob are supported. Out-of-the-box employee tables are read with their own <code>/bulk/people/{table}</code> endpoints.<br /> <br /> You can fetch employee IDs using the <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">People search</a> endpoint.<br /> <br /> **<b>Required permissions</b>** <br /> People\'s Data > People\'s fields > the custom table\'s category > View (or Edit), or the equivalent permissions',
	},
	'customTables.listMetadata': {
		riskLevel: 'read',
		description: 'Read metadata of custom tables defined',
	},
	'customTables.update': {
		riskLevel: 'write',
		description:
			'Provide an array of columns and their values. <br>**Important**: Although this is a PUT method, it behaves like a PATCH request, meaning you only need to send the fields you want to update, and any other fields will remain unchanged. <br> Values can be any of the <a href="https://apidocs.hibob.com/docs/fields-metadata#field-types">supported field types</a>.<br><br> **Note**: You can use **Examples > Request Example** option for a basic example, however, we recommend that you copy the endpoint to Postman and test more complicated structures using the JSON editor.',
	},
	'dailyBreakdown.search': {
		riskLevel: 'read',
		description:
			'This endpoint allows you to retrieve daily attendance breakdown data for employees. Each item in the response represents one day\'s attendance data for an employee, including hours worked, breaks, overtime, and other daily metrics. Please note that this endpoint requires body parameters, which is why it utilizes a POST request for a read operation. <p><b>Before using this endpoint:</b></p> <ul> <li>Explore the <a href="/docs/explore-attendance-api" target="_blank">Attendance API</a> for more details on usage, rate limits, permissions, and more.</li> <li>You must provide both `date` and `employeeId` filters in the request.</li> <li>Only fields mentioned in the `fields` parameter are returned in the response.</li> <li><b>Pagination:</b> Use `limit` and `cursor` parameters to paginate through results. The `cursor` value for the next page is returned in `response_metadata.next_cursor`. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob\'s',
	},
	'deduction.create': {
		riskLevel: 'write',
		description:
			'Creates a new deduction table entry for the employee. On success, returns the new entry id. The combination of `effectiveDate` and `deduction` must be unique per employee; duplicate pairs are rejected. Creating or updating entries may also sync current deduction amounts onto derived employee fields such as `payroll.deduction.<Type>.amount` (employee fields you can fetch with the <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">People search</a> endpoint).<br /><br /> To read deduction rows, use <a href="https://apidocs.hibob.com/reference/get_bulk-people-deduction" target="_blank">List deduction entries for a list of employees</a> (there is no per-employee GET).<br /><br /> **Required permissions**: People\'s Data > People\'s fields > Deduction (Table) > Edit.',
	},
	'deduction.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a deduction entry for the given employee. Returns no content on success.<br /><br /> **Required permissions**: People's Data > People's fields > Deduction (Table) > Edit.",
	},
	'deduction.listForEmployees': {
		riskLevel: 'read',
		description:
			'Returns deduction table entries for all employees or a specific list of employees. Deduction is a multi-current history table: an employee may have multiple deduction types concurrently (for example Childcare vouchers and Health insurance), each with its own effective-date timeline. Responses include timeline fields such as `effectiveDate`, `endEffectiveDate`, and `isCurrent`.<br /> <br /> There is no per-employee GET for this table — use this bulk endpoint with a single `employeeIds` value when you need one employee.<br /> <br /> You can fetch employee IDs using the <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">People search</a> endpoint.<br /> <br /> **<b>Required permissions</b>** <br /> People\'s Data > People\'s fields > Deduction (Table) > View history (and View on the table or required columns), or View for current-effective rows only.<br /> **For the employees**: People\'s Data > Access data for > Make sure the employees are in the list. Employee',
	},
	'deduction.update': {
		riskLevel: 'write',
		description:
			"Updates an existing deduction entry for the given employee. Send the full row (not a partial patch). Returns no content on success.<br /><br /> **Required permissions**: People's Data > People's fields > Deduction (Table) > Edit.",
	},
	'dependents.create': {
		riskLevel: 'write',
		description:
			'Creates a new dependent entry for the employee. In the Bob UI this table may appear as <b>Children</b> or <b>Dependents</b>, depending on your company configuration. On success, returns the new entry id. Creating or deleting dependents also updates the employee\'s `home.numberOfKids` field (an employee field you can fetch with the <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">People search</a> endpoint).<br /><br /> **Required permissions**: People\'s Data > People\'s fields > Home > Edit (or Children/Dependents table Edit).',
	},
	'dependents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a dependent entry for the given employee. In the Bob UI this table may appear as <b>Children</b> or <b>Dependents</b>, depending on your company configuration. Returns no content on success. Also updates the employee\'s `home.numberOfKids` field (an employee field you can fetch with the <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">People search</a> endpoint).<br /><br /> **Required permissions**: People\'s Data > People\'s fields > Home > Edit (or Children/Dependents table Edit).',
	},
	'dependents.listForEmployees': {
		riskLevel: 'read',
		description:
			'Returns dependent entries for all employees or a specific list of employees. In the Bob UI this table may appear as <b>Children</b> or <b>Dependents</b>, depending on your company configuration.<br /> <br /> You can fetch employee IDs using the <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">People search</a> endpoint.<br /> <br /> **<b>Required permissions</b>** <br /> People\'s Data > People\'s fields > Home > View (or Edit), or the equivalent Children/Dependents table permissions under People\'s fields.<br /> **For the employees**: People\'s Data > Access data for > Make sure the employees are in the list. Employees that are not listed and were specifically requested will be listed under `errors` in the response. <br /> <br /> **<b>Pagination</b>** <br /> This endpoint uses cursor-based pagination to handle large number of table entries. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob\'s API</a>',
	},
	'dependents.update': {
		riskLevel: 'write',
		description:
			"Updates an existing dependent entry for the given employee. In the Bob UI this table may appear as <b>Children</b> or <b>Dependents</b>, depending on your company configuration. Returns no content on success.<br /><br /> **Required permissions**: People's Data > People's fields > Home > Edit (or Children/Dependents table Edit).",
	},
	'docs.getPeople': {
		riskLevel: 'read',
		description: 'Returns a list of documents and download links.<br />',
	},
	'docsPeopleConfidential.createUpload': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload a file directly into a confidential folder of a specific employee in Bob. <br><br>Make sure you set the right permissions to the Service User in order to upload the file. See more details in <a href="https://help.hibob.com/hc/en-us/articles/4409792096273-Create-a-document-folder#h_01HDNE82T44QA6632JB9ZGPZ6G">How to set up permissions for People\'s Docs </a>.',
	},
	'docsPeopleFolders.createUpload': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload a file directly into a custom folder of a specific employee in Bob. <br><br>Make sure you set the right permissions to the Service User in order to upload the file. See more details in <a href="https://help.hibob.com/hc/en-us/articles/4409792096273-Create-a-document-folder#h_01HDNE82T44QA6632JB9ZGPZ6G">How to set up permissions for People\'s Docs </a>.',
	},
	'employeeFields.create': {
		riskLevel: 'write',
		description: 'Create a custom employee field in Bob.',
	},
	'employeeFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing field',
	},
	'employeeFields.list': {
		riskLevel: 'read',
		description:
			'This endpoint retrieves only metadata about the employee fields and includes all employee fields. Calling this endpoint does not require any permissions for the service user performing this action. <br/><br/>However, fetching the actual data requires setting the relevant permissions for the service user, including permissions to access employee data and relevant categories. <br />To learn more, see <a href="https://apidocs.hibob.com/reference/post_people-search">Search for employees</a> .',
	},
	'employeeFields.update': {
		riskLevel: 'write',
		description: 'Update an existing field',
	},
	'employeeTables.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns the schema of the built-in (out-of-the-box) employee tables that have a data endpoint. For each table, the response includes the table ID, its category, whether it is effective-dated, and all of its columns, including the custom columns added by the company. The table `id` is the resource name used in the URL to access the table data, both in the per-employee form and in the bulk form. For example, `work` is used in `/people/{id}/work` and in `/bulk/people/work`, and `equities` is used in `/people/{id}/equities` and in `/bulk/people/equities`. Custom tables are not included. For those, see `/people/custom-tables/metadata`.',
	},
	'employees.invite': {
		riskLevel: 'destructive',
		description:
			'<p>Explore the <a href="https://apidocs.hibob.com/reference/people">People API</a> main reference page for information about rate limits, permissions, troubleshooting and more.</p>',
	},
	'employees.revokeAccess': {
		riskLevel: 'destructive',
		description:
			'<p>Explore the <a href="https://apidocs.hibob.com/reference/people">People API</a> main reference page for information about rate limits, permissions, troubleshooting and more.</p>',
	},
	'employees.search': {
		riskLevel: 'read',
		description:
			"Resolves which holiday calendar applies to each employee in a single bulk call. Each employee's effective calendar is computed server-side using the canonical resolution rule (matches Bob's product behaviour): 1. **Employment override** — if `payroll.employment.calendarId` is set on the employee's employment record **and** that calendar currently exists in the company, it is returned with `source = employment`. 2. **Site default** — otherwise, the calendar assigned to the employee's site is returned with `source = site`. 3. **None** — if neither layer supplies a calendar (no override and the site has no calendar configured, or the employee has no site), the item is returned with `source = none` and `calendarId` / `calendarName` set to `null`. **Missing employees:** Employee IDs that don't exist in the caller's company are silently dropped from `items` (the request does **not** fail). Diff the requested IDs against the returned `employeeId`s to detect unknowns. **IAM permission:** `Sett",
	},
	'employees.setStartDate': {
		riskLevel: 'write',
		description:
			'<p>Explore the <a href="https://apidocs.hibob.com/reference/people">People API</a> main reference page for information about rate limits, permissions, troubleshooting and more.</p>',
	},
	'employees.terminate': {
		riskLevel: 'destructive',
		description:
			'This changes the employee’s status to Terminated according to specified termination date. <br /> <p>Explore the <a href="https://apidocs.hibob.com/reference/people">People API</a> main reference page for information about rate limits, permissions, troubleshooting and more.</p>',
	},
	'employers.search': {
		riskLevel: 'read',
		description:
			'Searches employers in the caller\'s company. Returns a page of employers matching the supplied filters. Use the employer metadata endpoint (`/v1/employers/metadata/search`) to discover available field IDs and supported filter operators. There is no single-employer endpoint — read one employer by filtering on `/employer/id`. **Before using this endpoint** - Discover readable field IDs (including custom fields) via the <a href="https://apidocs.hibob.com/reference/post_employers-metadata-search" target="_blank">employer metadata search endpoint</a>. Out-of-the-box field IDs are also listed as keys on the `Employer` response schema for this search endpoint. - There is no single-employer endpoint — filter on `/employer/id` with operator `equals` to read one employer. - Filterable field IDs: `/employer/id`, `/employer/legalName`, `/employer/country`, `/employer/employerStatus`, `/employer/supportsRemoteWorkers`. Any other `fieldId` in `filters` returns **400 Bad Request**. **Pagination** — cu',
	},
	'employers.searchMetadata': {
		riskLevel: 'read',
		description:
			"Returns the field catalog for the `employer` object — the set of fields a client can read, with their types, validations, and status. Use it to discover the path-style field IDs (for example `/employer/legalName`) that drive the employer search endpoint. Out-of-the-box fields are documented on the search endpoint; metadata search is primarily useful for discovering custom fields. **Before using this endpoint** - Use this endpoint before the employer search endpoint to discover the full field catalog — every readable field ID (including custom fields), its type, and status. - Out-of-the-box field IDs are also listed as keys on the `Employer` response schema on the search endpoint. - Send an empty body (`{}`) to return the object with default properties and all active fields. **Testing notes** - Use the testing widget's **Try It!** option to test this endpoint. - Open **Examples** and select **Request Example** to populate the request body. **OAuth scope (app-user):** `employers:read`. *",
	},
	'employment.create': {
		riskLevel: 'write',
		description: 'Creates a new employment entry for a given employee',
	},
	'employment.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an employment entry from a given employee's employment history",
	},
	'employment.list': {
		riskLevel: 'read',
		description:
			"<p>Returns a list of employment history entries for a given employee.</p> <p>Each employment entry includes the working pattern assigned to this employee. To learn more about working patterns, see <a href=\"https://apidocs.hibob.com/docs/how-to-work-with-working-patterns\" target=\"_blank\">How to work with Working patterns</a>.</p> <p><b>Required permissions</b> </p> <p><li>For all the employment table entries: <b>People's Data > People's fields > Employment > View history</b>, and <b>View</b> on the category or required fields.</li> <p><li>For the current effective employment entry only: <b>People's Data > People's fields > Employment > View</b>.</li> <li>For the employees: <b>People's Data > Access data for</b>: Make sure the employees are in the list. Employees that are not listed and were specifically requested will be listed under `errors` in the response. </li></p>",
	},
	'employment.listForEmployees': {
		riskLevel: 'read',
		description:
			"<p>Returns a list of historical employment entries from the employment table for all employees or a specific list of employees.</p> <p>Each employment entry includes the working pattern assigned to this employee. To learn more about working patterns, see <a href=\"https://apidocs.hibob.com/docs/how-to-work-with-working-patterns\" target=\"_blank\">How to work with Working patterns</a>.</p> <p><b>Required permissions</b></p> <p>In order to access the employment history of each requested employee, the service user making the call must have the following permissions: </p> <p><li>For all the employment table entries: <b>People's Data > People's fields > Employment > View history</b>, and <b>View</b> on the category or required fields.</li> <p><li>For the current effective employment entry only: <b>People's Data > People's fields > Employment > View</b>.</li> <li>For the employees: <b>People's Data > Access data for</b>: Make sure the employees are in the list. Employees that are not listed and",
	},
	'employment.update': {
		riskLevel: 'write',
		description:
			'This endpoint updates an entry in the employee’s employment history table.<br> <p>Note that the entire employnebt entry will be overwritten with the data provided in your payload. Any columns not included in the payload will be cleared (set to empty values).</p>',
	},
	'entitlement.create': {
		riskLevel: 'write',
		description:
			'Creates a new entitlement table entry for the employee. On success, returns the new entry id. Creating or updating entries may also sync current entitlement amounts onto derived employee fields such as `payroll.entitlement.<Type>.amount` (employee fields you can fetch with the <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">People search</a> endpoint).<br /><br /> To read entitlement rows, use <a href="https://apidocs.hibob.com/reference/get_bulk-people-entitlement" target="_blank">List entitlement entries for a list of employees</a> (there is no per-employee GET).<br /><br /> **Required permissions**: People\'s Data > People\'s fields > Entitlement (Table) > Edit.',
	},
	'entitlement.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an entitlement entry for the given employee. Returns no content on success.<br /><br /> **Required permissions**: People's Data > People's fields > Entitlement (Table) > Edit.",
	},
	'entitlement.listForEmployees': {
		riskLevel: 'read',
		description:
			'Returns entitlement table entries for all employees or a specific list of employees. Entitlement is a multi-current history table: an employee may have multiple entitlement types concurrently (for example Lunch vouchers and Company Car), each with its own effective-date timeline. Responses include timeline fields such as `effectiveDate`, `endEffectiveDate`, and `isCurrent`.<br /> <br /> There is no per-employee GET for this table — use this bulk endpoint with a single `employeeIds` value when you need one employee.<br /> <br /> You can fetch employee IDs using the <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">People search</a> endpoint.<br /> <br /> **<b>Required permissions</b>** <br /> People\'s Data > People\'s fields > Entitlement (Table) > View history (and View on the table or required columns), or View for current-effective rows only.<br /> **For the employees**: People\'s Data > Access data for > Make sure the employees are in the list. Employees',
	},
	'entitlement.update': {
		riskLevel: 'write',
		description:
			"Updates an existing entitlement entry for the given employee. Send the full row (not a partial patch). Returns no content on success.<br /><br /> **Required permissions**: People's Data > People's fields > Entitlement (Table) > Edit.",
	},
	'entries.create': {
		riskLevel: 'write',
		description:
			'Create one or more attendance entries (time log entries) for employees. Entries must match the <b>reporting method</b> (duration or start-end) and rules of the <b>attendance policy</b> linked to the employee. <p><b>Before using this endpoint</b></p> <ul> <li>Read the <a href="/docs/explore-attendance-api" target="_blank">Explore Attendance API</a> for concepts, usage, rate limits, and permissions.</li> <li>Maximum <b>100 entries</b> per request.</li> <li><b>Reporting method</b>: <ul> <li><b>Duration</b>: Use when you only need to log a total amount of time for a day. Send <code>clockInDate</code> (YYYY-MM-DD) and <code>duration</code> (minutes). Maximum <b>24 hours</b> </li> <li><b>Start-end</b>: Use when you know the actual start and end times. Send <code>clockInTime</code> (timestamp that includes the date) and optionally <code>clockOutTime</code>. The entry date is taken from <code>clockInTime</code>.</li> </ul> </li> <li><b>Cross-midnight</b>: <code>clockInTime</code> and <code>clo',
	},
	'entries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an attendance entry by ID.',
	},
	'entries.search': {
		riskLevel: 'read',
		description:
			'Fetch attendance entries (time log entries) with filters and pagination. Only fields listed in the <code>fields</code> parameter are returned. You must provide an <code>employeeId</code> filter and at least one <code>clockInDate</code> filter (using <code>from</code> and <code>to</code> operators). The maximum date range is 33 days. <p><b>Before using this endpoint:</b></p> <ul> <li>Explore the <a href="/docs/explore-attendance-api" target="_blank">Attendance API</a> for more details on usage, rate limits, permissions, and more.</li> <li>Field IDs are prefixed with <code>/attendanceEntry/</code> (e.g. <code>/attendanceEntry/id</code>, <code>/attendanceEntry/employeeId</code>).</li> <li>Use <code>limit</code> and <code>cursor</code> for pagination; next page cursor is in <code>response_metadata.next_cursor</code>.</li> </ul>',
	},
	'entries.update': {
		riskLevel: 'write',
		description:
			'Update one or more attendance entries (time log entries) for a specific employee. Only provided fields are updated. Entries must match the <b>reporting method</b> (duration or start-end) and rules of the <b>attendance policy</b> linked to the employee. Update is scoped per employee to keep authorization, validation (such as overlaps or locked days), and transactional boundaries simple and safe, since those rules are typically employee-centric. <ul> <li>Each item must include the entry <code>id</code> field to identify the entry to update.</li> <li>Maximum 100 entries per request.</li> <li><b>Read-only fields</b>: <code>employeeId</code>, <code>clockInDate</code>, <code>type</code>.</li> <li><b>Reporting method</b>: <ul> <li><b>Duration</b>: Update <code>duration</code>, maximum 24 hours..</li> <li><b>Start-end</b>: Update <code>clockInTime</code> and/or <code>clockOutTime</code> (timestamps).</li> <li><b>Start-end (cross-midnight)</b>: <code>clockInTime</code> and <code>clockOutTime</c',
	},
	'equities.create': {
		riskLevel: 'destructive',
		description: 'Creates a new equity grant for a given employee',
	},
	'equities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an equity grant for an employee',
	},
	'equities.list': {
		riskLevel: 'read',
		description: 'Returns a list of equity grants for a given employee.',
	},
	'equities.listForEmployees': {
		riskLevel: 'read',
		description:
			'Returns equity table entries for all employees or a specific list of employees. Each entry in <code>values</code> uses the same schema as <a href="https://apidocs.hibob.com/reference/get_people-id-equities" target="_blank">List the employee\'s equity grants</a>.<br /> <br /> You can fetch employee IDs using the <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">People search</a> endpoint.<br /> <br /> **<b>Required permissions</b>** <br /> People\'s Data &gt; People\'s fields &gt; Payroll / Equity — View (or the equivalent table-level permission under People\'s fields).<br /> **For the employees**: People\'s Data &gt; Access data for &gt; Make sure the employees are in the list. Employees that are not listed and were specifically requested will be listed under <code>errors</code> in the response. <br /> <br /> **<b>Pagination</b>** <br /> This endpoint uses cursor-based pagination to handle large numbers of table entries. To learn more, see <a href="https://api',
	},
	'equities.update': {
		riskLevel: 'destructive',
		description:
			'This endpoint updates an entry in the employee’s equity table.<br> <p>Note that the entire equities entry will be overwritten with the data provided in your payload. Any columns not included in the payload will be cleared (set to empty values).</p>',
	},
	'evaluationScorecardTemplates.search': {
		riskLevel: 'read',
		description:
			"Searches evaluation scorecard template records using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'evaluations.search': {
		riskLevel: 'read',
		description:
			"Searches evaluation records using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'events.search': {
		riskLevel: 'read',
		description:
			"Calendar events are company-wide holidays and closures (and similar events) that affect work schedules and time off. Use this API to read those events and keep Bob's external calendars in sync. Each event is tied to a `calendarId` and `siteId`. To see which calendars and sites exist in your company (and their IDs), call the [Get a specific company list by name](https://apidocs.hibob.com/reference/get_company-named-lists-listname) endpoint with `listName = calendar` or `site`. **Events for a specific employee** To get the events that apply to a specific employee, you need to find out the calendar linked to the employee. The employee uses their site's default holiday calendar unless a calendar is set on the employment table. Read the following fields with the [Search employee by ID](https://apidocs.hibob.com/reference/post_people-identifier) endpoint (`POST /v1/people/{identifier}`): `payroll.employment.calendarId` and `work.siteId`. Then fetch the employee's assigned calendar events: -",
	},
	'folders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete a specific document from a custom folder of a specific employee in Bob. <br><br>Make sure you set the right permissions to the Service User in order to remove the file. See more details in <a href="https://help.hibob.com/hc/en-us/articles/4409792096273-Create-a-document-folder#h_01HDNE82T44QA6632JB9ZGPZ6G">How to set up permissions for People\'s Docs </a>.',
	},
	'folders.listMetadata': {
		riskLevel: 'read',
		description:
			'Use this endpoint to get the a list of available folders and their metadata, including the folder ID. Use the ID when uploading a file to a specific folder.',
	},
	'goalCycles.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns the goal cycle fields metadata schema. **OAuth scope (app-user):** `company.metadata:read`.',
	},
	'goalCycles.search': {
		riskLevel: 'read',
		description:
			"Search for available goal cycles. Returns all goal cycles accessible to the authenticated user. <br><br>**Notes**: - Filters are not supported for this endpoint. Providing filters will result in a 400 error. - Pagination parameters are currently accepted but not enforced. **OAuth scope (app-user):** `goals:read` or `goals:write`. **Testing notes:** <br> - Use the testing widget's **Try It!** option to test this endpoint.<br> - Use the **Examples > Request Example** option to see how to initiate body parameters.<br>",
	},
	'goalTypes.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns the goal type fields. **OAuth scope (app-user):** `company.metadata:read`.',
	},
	'goalTypes.search': {
		riskLevel: 'read',
		description:
			"Search for the available Goal Types using filters and pagination parameters. <br>**Note**: Pagination parameters are currently accepted but not enforced. <br><br> **OAuth scope (app-user):** `goals:read` or `goals:write`. **Testing notes:** <br> - Use the testing widget's **Try It!** option to test this endpoint.<br> - Use the **Examples > Request Example** option to see how to initiate body parameters.<br>",
	},
	'goals.create': {
		riskLevel: 'write',
		description:
			"Creates multiple goals in a single request using the `items` array. <br> Each goal will be created with the specified owner and properties. <br><br> **OAuth scope (app-user):** `goals:write`. **Limitations:** <br> - You can create up to 25 goals per request. <br> - If the request includes more than 25 goals, the operation will fail and return an error. <br><br> The response includes an array of the created Goal IDs. <br> If any key result fails to be created, a structured error response will be returned with details for each failed item. <br><br> **Testing notes:** <br> - Use the testing widget's **Try It!** option to test this endpoint.<br> - Use the **Examples > Request Example** option to see how to initiate body parameters.<br>",
	},
	'goals.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing goal. This will permanently remove the goal. This action is irreversible. **OAuth scope (app-user):** `goals:write`.',
	},
	'goals.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns the Goal fields. **OAuth scope (app-user):** `company.metadata:read`.',
	},
	'goals.search': {
		riskLevel: 'read',
		description:
			"Search for Goals using filters and pagination parameters. <br> <br>**Pagination parameters** are currently accepted but not enforced. <br>**Multiple filters** can be combined in a single request. All filters use AND logic (goals must match ALL specified filters). <br><br> **OAuth scope (app-user):** `goals:read` or `goals:write`. **Testing notes:** <br> - Use the testing widget's **Try It!** option to test this endpoint.<br> - Use the **Examples > Request Example** option to see how to initiate body parameters.<br>",
	},
	'goals.update': {
		riskLevel: 'write',
		description:
			'Update an existing goal details. Supports partial updates where only the fields that are provided in the request body will be updated. <br><br>**Cycle Management**: You can assign a goal to a cycle, move it between cycles, or unassign it from a cycle using the `cycleId` field: - To assign to a cycle: provide a valid cycle ID - To move between cycles: provide a different cycle ID - To unassign from a cycle: provide `null` as the value - To keep the current cycle: omit the field entirely **OAuth scope (app-user):** `goals:write`. <br>**Note**: Goal status updates are not supported via this endpoint. Use the Update Goal Status endpoint instead.',
	},
	'goals.updateStatus': {
		riskLevel: 'write',
		description:
			'Updates the status of an existing goal, optionally including a comment. <br>This endpoint is used to update the status independently from other goal fields such as title, description, or due date. <br><br>**Note**: In Bob, status changes are performed through a dedicated workflow (e.g., goal check-ins), which is why this action is exposed via a separate endpoint. **OAuth scope (app-user):** `goals:write`.',
	},
	'history.list': {
		riskLevel: 'read',
		description:
			'<strong>Note</strong>: This endpoint is maintained for legacy purposes but is planned for deprecation in the future. We recommend using alternative employee table endpoints where possible.',
	},
	'import.create': {
		riskLevel: 'write',
		description:
			'<p>This endpoint allows you to import attendance punches (entries) for employees. <p><b>Before using this endpoint</b>:</p> <ul> <li>Explore <a href="https://help.hibob.com/hc/en-us/articles/8108619113745" target="_blank">Import attendance punches into Bob via Public API</a> for detailed information about this endpoint. </li> <li>It\'s important to fully understand how to use this endpoint correctly to avoid errors in the import process.</li>',
	},
	'interviews.search': {
		riskLevel: 'read',
		description:
			"Searches interview records using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'jobAds.get': {
		riskLevel: 'read',
		description:
			'Returns the details of the job ad that was promoted on the Bob careers page. <br /><br /> To learn more about the Hiring API and how to integrate with your career page, see <a href="https://apidocs.hibob.com/docs/how-to-use-hiring-api-careers-page" target="_blank">How to integrate with your careers page</a>. <br /><br /> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget\'s <b>Try It!</b> option to test this endpoint.</li> </ul>',
	},
	'jobAds.search': {
		riskLevel: 'read',
		description:
			'Returns an array of active job ads as promoted on the Bob career page. <br /><br /> To learn more about the Hiring API and how to integrate with your career page, see <a href="https://apidocs.hibob.com/docs/how-to-use-hiring-api-careers-page" target="_blank">How to integrate with your careers page</a>. <br /><br /> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget\'s <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>',
	},
	'jobFamilies.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all objects of type job family.<br/> <br /><br /> **<b>Required permissions</b>** <br /> The service user making the call must have the required permissions: see <a href="/reference/job-catalog#permissions-required" target="_blank">Permissions required</a>. <br /><br /> **<b>Pagination</b>** <br /> This endpoint uses cursor-based pagination to handle large number of table entries. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob\'s API</a>',
	},
	'jobFamilies.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns a list of all fields of object type job family.<br/> <br /><br /> **<b>Required permissions</b>** <br /> The service user making the call must have the required permissions: see <a href="/reference/job-catalog#permissions-required" target="_blank">Permissions required</a>. <br />',
	},
	'jobFamilyGroups.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all objects of type job family group.<br/> <br /><br /> **<b>Required permissions</b>** <br /> The service user making the call must have the required permissions: see <a href="/reference/job-catalog#permissions-required" target="_blank">Permissions required</a>. <br /><br /> **<b>Pagination</b>** <br /> This endpoint uses cursor-based pagination to handle large number of table entries. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob\'s API</a>',
	},
	'jobFamilyGroups.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns a list of all fields of object type job family group.<br/> <br /><br /> **<b>Required permissions</b>** <br /> The service user making the call must have the required permissions: see <a href="/reference/job-catalog#permissions-required" target="_blank">Permissions required</a>. <br />',
	},
	'jobOpenings.search': {
		riskLevel: 'read',
		description:
			"Searches job openings using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'jobProfiles.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns a list of all fields of object type job profile.<br/> <br /><br /> **<b>Required permissions</b>** <br /> The service user making the call must have the required permissions: see <a href="/reference/job-catalog#permissions-required" target="_blank">Permissions required</a>. <br />',
	},
	'jobProfiles.search': {
		riskLevel: 'read',
		description:
			'This endpoint returns a list of company job profiles filtered by the specified attributes. Note that this endpoint requires body parameters, which is why it is implemented as a POST request. <br /><br /> To successfully use this endpoint, a filter is mandatory. Ensure you use the filter provided in the **Example > Request example** option; otherwise, the call will fail. <br /><br /> **<b>Required permissions</b>** <br /> The service user making the call must have the required permissions: see <a href="/reference/job-catalog#permissions-required" target="_blank">Permissions required</a>. <br /><br /> **<b>Pagination</b>** <br /> This endpoint uses cursor-based pagination to handle large number of table entries. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob\'s API</a>',
	},
	'jobRoles.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all objects of type job role.<br/> <br /><br /> **<b>Required permissions</b>** <br /> The service user making the call must have the required permissions: see <a href="/reference/job-catalog#permissions-required" target="_blank">Permissions required</a>. <br /><br /> **<b>Pagination</b>** <br /> This endpoint uses cursor-based pagination to handle large number of table entries. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob\'s API</a>',
	},
	'jobRoles.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns a list of all fields of object type job role.<br/> <br /><br /> **<b>Required permissions</b>** <br /> The service user making the call must have the required permissions: see <a href="/reference/job-catalog#permissions-required" target="_blank">Permissions required</a>. <br />',
	},
	'keyResults.create': {
		riskLevel: 'write',
		description:
			"Creates one or more key results for a specific goal. <br> **OAuth scope (app-user):** `goals:write`. Each key result will be created with the specified title, `measureBy` properties, and automatically associated with the given goal.<br> The optional `dueDate` (`YYYY-MM-DD`) sets the key result's due date; if omitted, it defaults to the due date of the goal.<br><br> **Limitations:**<br> - You can create up to 25 key results per request.<br> - If the request includes more than 25 items, it will return a 400 error.<br><br> The response includes an array of the created key result IDs. <br> If any key result fails to be created, a structured error response will be returned with details for each failed item. <br><br> **Testing notes:** <br> - Use the testing widget's **Try It!** option to test this endpoint.<br> - Use the **Examples > Request Example** option to see how to initiate body parameters.<br>",
	},
	'keyResults.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a specific key result from a goal. This completely removes the key result. <br>**Important:** This action is irreversible. The key result and all its progress history will be permanently deleted. **OAuth scope (app-user):** `goals:write`.',
	},
	'keyResults.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns the key result fields. **OAuth scope (app-user):** `company.metadata:read`.',
	},
	'keyResults.search': {
		riskLevel: 'read',
		description:
			"Search for Key Results of a specific Goals, using filters. The `goalId` filter is mandatory. <br>**Note: Pagination parameters are currently accepted but not enforced.** <br><br> **OAuth scope (app-user):** `goals:read` or `goals:write`. **Testing notes:** <br> - Use the testing widget's **Try It!** option to test this endpoint.<br> - Use the **Examples > Request Example** option to see how to initiate body parameters.<br>",
	},
	'keyResults.update': {
		riskLevel: 'write',
		description:
			'Update the details of the key results of a given goal. This endpoint supports updating the details: title, measureType, target, startValue, dueDate, currency, and currencySymbol fields only. Each key result update is processed independently with individual success/failure tracking. **OAuth scope (app-user):** `goals:write`. <br><br>**Note:** To update the key result progress (check-in), use the `/goals/goals/{goalId}/key-results/progress` endpoint. <br>',
	},
	'keyResults.updateProgress': {
		riskLevel: 'write',
		description:
			'Update the progress (check-in) of one or more key results for a specific goal without changing the goal status. **OAuth scope (app-user):** `goals:write`. <br><br>**Note**: This endpoint behaves like the check-in mechanism in Bob, however, it maintains the current goal status, updating only the key result progress. To update the goal status, use the Update Goal Status endpoint. <br><br>This endpoint supports optional audit fields at both levels: goal-level comment and key result-level notes. These parameters only affect check-in activity log for auditing purposes. They are not part of the Goal or Key Result entities, and are not returned by search/metadata endpoints.',
	},
	'lifecycle.list': {
		riskLevel: 'read',
		description:
			"Returns a list of historical lifecycle entries from the lifecycle table for an employee.<br /> <br /> **<b>Required permissions</b>** <br /> In order to access the lifecycle history, the service user making the call must have the following permissions: <br /> **For all the lifecycle table entries**: People's Data > People's fields > Lifecycle (Table) > View history, and View on the table or required columns. <br /> **For the current effective lifecycle entry only**: People's Data > People's fields > Lifecycle (Table) > View. <br /> **For the employees**: People's Data > Access data for > Make sure the employee is in the list.",
	},
	'lifecycle.listForEmployees': {
		riskLevel: 'read',
		description:
			"Returns a list of historical lifecycle entries from the lifecycle table for all employees or a specific list of employees.<br /> <br /> **<b>Required permissions</b>** <br /> In order to access the lifecycle history of each requested employee, the service user making the call must have the following permissions: <br /> **For all the lifecycle table entries**: People's Data > People's fields > Lifecycle (Table) > View history, and View on the table or required columns. <br /> **For the current effective lifecycle entry only**: People's Data > People's fields > Lifecycle (Table) > View. <br /> **For the employees**: People's Data > Access data for > Make sure the employees are in the list. Employees that are not listed and were specifically requested will be listed under `errors` in the response. <br /> **<b>Pagination</b>** <br /> This endpoint uses cursor-based pagination to handle large number of table entries. To learn more, see <a href=\"https://apidocs.hibob.com/docs/pagination\" tar",
	},
	'namedLists.create': {
		riskLevel: 'write',
		description: 'Add a new item to an existing list',
	},
	'namedLists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an item from an existing list',
	},
	'namedLists.get': {
		riskLevel: 'read',
		description: 'Get a specific company list by name',
	},
	'namedLists.list': {
		riskLevel: 'read',
		description: 'Get all company lists',
	},
	'namedLists.update': {
		riskLevel: 'write',
		description: 'Update an existing item from a list',
	},
	'names.list': {
		riskLevel: 'read',
		description:
			'Get a list of policy names for the user\'s defined policy type.<br /> <br /> **Permissions required**: Please refer to the main <a href="https://apidocs.hibob.com/reference/time-off#required-permissions">Time off API Required Permissions</a> page.',
	},
	'offers.search': {
		riskLevel: 'read',
		description:
			"Searches offer records using filters and returns paginated results. <ul> <li>Use the <code>fields</code> parameter to specify which fields to return</li> <li>Use the <code>filters</code> parameter to narrow down results</li> <li>Use cursor-based pagination with <code>limit</code> and <code>cursor</code></li> </ul> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget's <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>",
	},
	'outtoday.list': {
		riskLevel: 'read',
		description:
			'Returns the list of people that have a time off request today or on the specified date, only for the users the Service User can access.<br /><br /> <b>Possible time off request types (<code>requestRangeType</code>):</b> <ul> <li><b>days</b>: the request is for X full days.</li> <li> <b>hours</b>: the request is for X hours during the requested day (supported only for policy types measured in hours). </li> <li> <b>portionOnRange</b>: the request is for every morning or every afternoon during the requested days. </li> <li> <b>hoursOnRange</b>: the request is for X hours every day during the requested days. </li> <li> <b>differentDayDurations</b>: the request is for a different number of hours on each requested day. </li> <li> <b>specificHoursDayDurations</b>: the request is for specific hours per day. </li> <li> <b>differentSpecificHoursDayDurations</b>: the request is for different specific hours or portions on each day. </li> <li> <b>percentageOnRange</b>: the request is for X percent',
	},
	'people.create': {
		riskLevel: 'write',
		description:
			"<br>This endpoint allows you to create a new employee in the system. <br> The request body must include the minimum required fields: `email`, `firstName`, `surname`, and the `work` object with `site` and `startDate`.<br> While not all fields are mandatory, we recommend populating as many fields as possible to ensure complete employee records from the start. <br> Specifically, it's recommended to include `work.department` and `work.title`. <br>You can include **any additional fields** from the [Fields Metadata API](https://apidocs.hibob.com/reference/get_company-people-fields) to enrich the employee's profile during creation.",
	},
	'people.get': {
		riskLevel: 'read',
		description:
			'Single-employee read endpoint (not bulk search): returns field data for <b>one</b> employee identified by backend ID or email in the path in a single response. <b>No pagination.</b> For many employees in one call, use <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">Search for employees</a>. See <a href="https://apidocs.hibob.com/docs/people-read-api-contract#pagination-and-result-scope" target="_blank">Pagination and result scope</a>. This endpoint uses POST (not GET) because the request body selects fields. <p><b>Before using this endpoint</b> — see the <a href="https://apidocs.hibob.com/docs/people-read-api-contract" target="_blank">People read API contract</a> and <a href="https://apidocs.hibob.com/reference/people" target="_blank">People API</a> (rate limits, permissions table, troubleshooting):</p> <ul> <li><b>Field IDs (requests)</b>: use dot notation from <a href="https://apidocs.hibob.com/reference/get_company-people-fields" target="_blank">Fiel',
	},
	'people.search': {
		riskLevel: 'read',
		description:
			'Search employee fields for many employees in one call. <p>See <b>Critical behaviors</b> below on this page for field IDs, filters, <code>showInactive</code>, permissions, no pagination, large-company batching, and integration limits. Full contract: <a href="https://apidocs.hibob.com/docs/people-read-api-contract" target="_blank">People read API contract</a>.</p> <p><b>Testing notes</b>:</p> <ol> <li>Use <b>Try It!</b> and <b>Examples &gt; Request Example</b> (default: active employees only; other examples cover terminated employees and batched reads by ID).</li> <li>Explore the response payload using the <b>Example</b> in the Response panel.</li> </ol>',
	},
	'people.update': {
		riskLevel: 'write',
		description:
			'This endpoint allows you to update specific fields in an employee\'s record in Bob. <br /><br />**Important**: Although this is a PUT method, it behaves like a PATCH request—you only need to send the fields you want to update, and any other fields will remain unchanged. <br /> <br /> **Before using this endpoint**, read the instructions on how to update employee data. You can find them here: <a href="https://apidocs.hibob.com/docs/update-employee-data">Update Employee data</a>. <br /><br />**Notes**: <ol> <li>Only employee **fields** are supported; table updates are not allowed via this endpoint.</li> <li>**Position** fields cannot be updated using this endpoint.</li> <li>Recently updated employee data may take a few seconds to become available when fetching data. If you read immediately after an update, the response may still show the previous value or <code>null</code>. Wait up to <b>20 seconds</b> before a follow-up read. See <a href="https://apidocs.hibob.com/docs/people-read-api-co',
	},
	'people.updateEmail': {
		riskLevel: 'destructive',
		description:
			"Change an employee's email address. If you cannot change the self email an invitation will be sent to the new address to verify the email if the employee is invited/active.<br />",
	},
	'peopleCustomTables.listMetadataMetadata': {
		riskLevel: 'read',
		description: 'Read metadata for specific custom table',
	},
	'policies.list': {
		riskLevel: 'read',
		description:
			'Get details about a given policy.<br /> <br /> **Permissions required**: Please refer to the main <a href="https://apidocs.hibob.com/reference/time-off#required-permissions">Time off API Required Permissions</a> page.',
	},
	'policyTypes.get': {
		riskLevel: 'read',
		description:
			'Get details about a given policy type.<br /> <br /> **Permissions required**: Please refer to the main <a href="https://apidocs.hibob.com/reference/time-off#required-permissions">Time off API Required Permissions</a> page.<br /><br />',
	},
	'policyTypes.list': {
		riskLevel: 'read',
		description:
			'Get a list of all policy type names.<br /> <br /> **Permissions required**: Please refer to the main <a href="https://apidocs.hibob.com/reference/time-off#required-permissions">Time off API Required Permissions</a> page.',
	},
	'position.list': {
		riskLevel: 'read',
		description: 'Returns a list of all fields of object type position.<br/>',
	},
	'position.search': {
		riskLevel: 'read',
		description:
			'This endpoint returns a list of company positions filtered by the specified attributes. Note that this endpoint requires body parameters, which is why it is implemented as a POST request. <br /><br /> <br /><br /> **<b>Required permissions</b>** <br /> To access the positions, the service user making the call must have the following permissions: <br /> **Features > Workforce planning > Position management > Manage positions**. <br />',
	},
	'positionBudget.create': {
		riskLevel: 'write',
		description:
			'Creates a specific position budget within a position **Limitations:** <br> - You can create up to 1 budget per request. <br> - If the request includes more than 1 budget, the operation will fail and return an error. <br><br>',
	},
	'positionBudget.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns a list of all fields of object type position budget.<br/>',
	},
	'positionBudget.search': {
		riskLevel: 'read',
		description:
			'This endpoint returns a list of company positions budgets filtered by the specified attributes. Note that this endpoint requires body parameters, which is why it is implemented as a POST request. <br /><br /> The required body parameters are: <br /> - **Fields**: Specify the fields you want to retrieve. A list of available fields can be found in the 200 response body detailed below.<br /> - **Filters**: Define the filtering conditions. You can filter by the fields defined in the filter section.<br /> - **Pagination**: This endpoint uses cursor-based pagination to handle large number of table entries. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target=”_blank”>Pagination in Bob\'s API</a><br /> <br /><br /> **<b>Required permissions</b>** <br /> To access the positions, the service user making the call must have the following permissions: <br /> **Features > Workforce planning > Position management > Manage positions**. <br />',
	},
	'positionBudget.update': {
		riskLevel: 'write',
		description: 'Updates a specific position budget within a position',
	},
	'positionOpenings.create': {
		riskLevel: 'write',
		description:
			'Creates a new position opening within a position <br><br> **Limitations:** <br> - You can create up to 10 position openings per request. <br> - If the request includes more than 10 position openings, the operation will fail and return an error. <br><br> **Notes:**<br> - For fields that require reference to a list in Bob, use the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname">metadata endpoint</a> to fetch list values.<br>',
	},
	'positionOpenings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a position opening',
	},
	'positionOpenings.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns a list of all fields of object type position opening.<br/>',
	},
	'positionOpenings.search': {
		riskLevel: 'read',
		description:
			'This endpoint returns a list of company positions openings filtered by the specified attributes. Note that this endpoint requires body parameters, which is why it is implemented as a POST request. <br /><br /> The required body parameters are: <br /> - **Fields**: Specify the fields you want to retrieve. A list of available fields can be found in the 200 response body detailed below.<br /> - **Filters**: Define the filtering conditions. You can filter by the fields defined in the filter section.<br /> - **Pagination**: This endpoint uses cursor-based pagination to handle large number of table entries. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target=”_blank”>Pagination in Bob\'s API</a><br /> <br /><br /> **<b>Required permissions</b>** <br /> To access the positions, the service user making the call must have the following permissions: <br /> **Features > Workforce planning > Position management > Manage positions**. <br />',
	},
	'positionOpenings.update': {
		riskLevel: 'write',
		description:
			'Updates a specific position opening within a position **Notes:**<br> - For fields that require reference to a list in Bob, use the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname">metadata endpoint</a> to fetch list values.<br>',
	},
	'positions.cancel': {
		riskLevel: 'destructive',
		description:
			'<p>Immediately cancels a position and updates its status to <code>cancelled</code>.</p> <p><strong>Important:</strong> This operation will fail if the position is currently <code>filled</code> (i.e., employees are still assigned to its openings).</p> <p>To cancel filled positions, use the <a href="/reference/post_workforce-planning-positions-schedule-cancellation">Schedule Positions Cancellation</a> endpoint, which automatically unassigns employees before cancelling the position.</p>',
	},
	'positions.create': {
		riskLevel: 'write',
		description:
			'Creates new positions with associated position opening and optional position budget. <br><br> **Limitations:** <br> - You can create up to 10 positions per request. <br> - If the request includes more than 10 positions, the operation will fail and return an error. <br><br> **Notes:**<br> - When creating a Position, the position opening is mandatory.<br> - Position budget is optional and will be created only if the service user has the required permission.<br> - The endpoint will return the ID of the positions and the position opening that were created. To find out the budget ID you should read the position details.<br> - Currently, you cannot create "position requests" that require an approval flow, which are not supported via the API.<br> - This endpoint requires linking the position to a job profile, and can be used only with Job Catalog 2.0. To retrieve the `jobProfile`, use the <a href="https://apidocs.hibob.com/reference/job-catalog">Job Catalog API</a>.<br> - For fields that requ',
	},
	'positions.update': {
		riskLevel: 'write',
		description:
			'Updates an existing position **Notes:**<br> - Currently, you cannot use approval flows, which are not supported via the API.<br> - This endpoint requires linking the position to a job profile, and can be used only with Job Catalog 2.0. To retrieve the `jobProfile`, use the <a href="https://apidocs.hibob.com/reference/job-catalog">Job Catalog API</a>.<br> - For fields that require reference to a list in Bob (e.g. `department`), use the <a href="https://apidocs.hibob.com/reference/get_company-named-lists-listname">metadata endpoint</a> to fetch list values.<br> - For custom fields, use the Examples > Request Example, and copy to an external API client tool to add custom fields to the payload.<br>',
	},
	'proficiencyLevels.list': {
		riskLevel: 'read',
		description:
			'List the proficiency levels configured for the company. Proficiency levels are read-only in this API and are referenced by numeric ID from `/skill/proficiencyLevels` on skill create and update. **Rate limit:** 60 requests/min per tenant. **OAuth scope (app-user):** `job_catalog.skills:read`. **IAM permission:** `Job catalog / Skills / View` or `Manage` (company-scoped).',
	},
	'profiles.list': {
		riskLevel: 'read',
		description:
			'<p>Returns a predefined list of fields for all active employees the service user can access. Refer to the \'200\' response for the response schema. </p> <p> Ensure the service user has the necessary permissions to access all the users and fields you want to retrieve, including the vasic default fields permissions. <p>Explore the <a href="https://apidocs.hibob.com/reference/people">People API</a> main reference page for information about rate limits, permissions, troubleshooting and more. </p>',
	},
	'projectClients.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns the project client fields (out-of-the-box only) fields and custom fields. Use the field ID in fields and filters when calling the <a href="/reference/post_attendance-project-clients-search" target="_blank">project client search endpoint</a>.',
	},
	'projectClients.search': {
		riskLevel: 'read',
		description:
			'This endpoint allows you to retrieve project client data based on specified filters. Please note that this endpoint requires body parameters, which is why it utilizes a POST request for a read operation. <p><b>Before using this endpoint:</b></p> <ul> <li>Explore the <a href="/docs/explore-attendance-api" target="_blank">Attendance API</a> for more details on usage, rate limits, permissions, and more.</li> <li>Only project client fields mentioned in the `fields` parameter are returned. Use <a href="/reference/get_attendance-project-clients-metadata" target="_blank">project client metadata endpoint</a> to get the field IDs.</li> <li><b>Pagination note:</b> Pagination parameters are currently accepted but not enforced. The response includes all matching results regardless of the `limit` or `cursor` values. Pagination will be implemented in a future version to limit results per page. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank"> Pagination in Bob’s',
	},
	'projectTasks.archive': {
		riskLevel: 'write',
		description:
			'Archive a project task by setting its status to "archived". Archived tasks remain stored and queryable, but are not available for selection when adding new attendance entries.',
	},
	'projectTasks.create': {
		riskLevel: 'write',
		description:
			'Create one or more project tasks with the specified fields. Supports bulk creation of up to 100 tasks in a single request. <p><b>Note</b>: Tasks are created as `active` by default. To update the status, use <a href="/reference/patch_attendance-project-tasks-taskid-archive" target="_blank">archive</a>/<a href="/reference/patch_attendance-project-tasks-taskid-restore" target="_blank">restore</a> endpoints</p> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget\'s <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>',
	},
	'projectTasks.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns the project task fields (out-of-the-box only). Use the field ID in fields and filters when calling the <a href="/reference/post_attendance-project-tasks-search" target="_blank">project task search endpoint</a>.',
	},
	'projectTasks.restore': {
		riskLevel: 'write',
		description:
			'Restore a project task by setting its status to "active". This makes the task available for selection when adding new attendance entries.',
	},
	'projectTasks.search': {
		riskLevel: 'read',
		description:
			'This endpoint allows you to retrieve project task data based on specified filters. <p>Explore the <a href="/docs/explore-attendance-api" target="_blank">Attendance API</a> for more details on usage, rate limits, permissions, and more.</p> <p><b>Notes:</b></p> <ul> <li>Only project task fields mentioned in the `fields` parameter are returned. Use <a href="/reference/get_attendance-project-tasks-metadata" target="_blank">project task metadata endpoint</a> to get the field IDs.</li> <li>By default, only <b>active</b> project tasks will be retrieved. To fetch archived tasks, filter by `status` equals `archived`.</li> <li>Pagination parameters are currently accepted but not enforced. The response includes all matching results regardless of the `limit` or `cursor` values. Pagination will be implemented in a future version to limit results per page. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank"> Pagination in Bob’s API</a>.</li> <li>This endpoint requi',
	},
	'projectTasks.update': {
		riskLevel: 'write',
		description:
			'Update an existing project task. This endpoint will replace the record with the data in the request payload, so make sure to first read the whole record to avoid data loss. <p><b>Note</b>: The `/projectTask/status` field cannot be updated via this endpoint. Use <a href="/reference/patch_attendance-project-tasks-taskid-archive" target="_blank">archive</a>/<a href="/reference/patch_attendance-project-tasks-taskid-restore" target="_blank">restore</a> endpoints instead.</p> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget\'s <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> </ul>',
	},
	'projects.archive': {
		riskLevel: 'write',
		description:
			'Archive a project by setting its status to "archived". Archived projects remain stored and queryable, but are not available for selection when adding new attendance entries.',
	},
	'projects.create': {
		riskLevel: 'write',
		description:
			'Create one or more projects with the specified fields. Supports bulk creation of up to 100 projects in a single request. <p><b>Project Tracking</b>:</p> <ul> <li><b>By Project</b>: Use `/project/billable` field, do not pass `/project/taskIds`</li> <li><b>By Task</b>: Use `/project/taskIds` field, do not pass `/project/billable`</li> </ul> <p><b>Note</b>: Projects are created as `active` by default. To update the status, use <a href="/reference/post_attendance-project-archive" target="_blank">archive</a>/<a href="/reference/post_attendance-project-restore" target="_blank">restore</a> endpoints</p> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget\'s <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> <li>For custom fields, use the <b>Examples > Request Example > Create project with custom fields</b> and copy to an external API client tool to change parameters.</li> </ul>',
	},
	'projects.listMetadata': {
		riskLevel: 'read',
		description:
			'Returns project fields metadata, including out-of-the-box and custom fields. Use the field ID in fields and filters when calling the <a href="/reference/post_attendance-projects-search" target="_blank">project search endpoint</a>. <p><b>Note</b>: `/project/projectOwners` lists the employees that have Project Overview access to the project (array of employee IDs). The field can be returned on search and set on create/update, but it is not supported as a search filter.</p> <p><b>Important Note: Custom fields of the following types are not supported via the API: <ul><li>Multi-select list</li> <li>List</li> <li>Document</li> </ul></b></p>',
	},
	'projects.restore': {
		riskLevel: 'write',
		description:
			'Restore a project by setting its status to "active". This makes the project available for selection when adding new attendance entries.',
	},
	'projects.search': {
		riskLevel: 'read',
		description:
			'This endpoint allows you to retrieve project data based on specified filters. Please note that this endpoint requires body parameters, which is why it utilizes a POST request for a read operation. <p><b>Before using this endpoint:</b></p> <ul> <li>Explore the <a href="/docs/explore-attendance-api" target="_blank">Attendance API</a> for more details on usage, rate limits, permissions, and more.</li> <li>Only project fields mentioned in the `fields` parameter are returned. Use <a href="/reference/get_attendance-projects-metadata" target="_blank">project metadata endpoint</a> to get the field IDs.</li> <li><b>Pagination note:</b> Pagination parameters are currently accepted but not enforced. The response includes all matching results regardless of the `limit` or `cursor` values. Pagination will be implemented in a future version to limit results per page. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank"> Pagination in Bob’s API</a>.</li> </ul> <p><b>T',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'Update an existing project with the fields specified in the request body. <p><b>Note</b>: The `/project/status` field cannot be updated via this endpoint. Use <a href="/reference/patch_attendance-projects-projectid-archive" target="_blank">archive</a>/<a href="/reference/patch_attendance-projects-projectid-restore" target="_blank">restore</a> endpoints instead.</p> <p><b>Testing notes</b>:</p> <ul> <li>Use the testing widget\'s <b>Try It!</b> option to test this endpoint.</li> <li>Use the <b>Examples > Request Example</b> option to see how to initiate body parameters.</li> <li>For custom fields, use the <b>Examples > Request Example > Update project with fields</b> and copy to an external API client tool to change parameters.</li> </ul>',
	},
	'reasonCodes.create': {
		riskLevel: 'write',
		description:
			'Add a list of reason codes for a given policy type.<br /><b>Supported user types:</b> Service. <br /> **Permissions required**: Please refer to the main <a href="https://apidocs.hibob.com/reference/time-off#required-permissions">Time off API Required Permissions</a> page.',
	},
	'reasonCodes.list': {
		riskLevel: 'read',
		description:
			'Get list of reason codes for a given policy type.<br /> <br /> **Permissions required**: Please refer to the main <a href="https://apidocs.hibob.com/reference/time-off#required-permissions">Time off API Required Permissions</a> page.',
	},
	'reports.download': {
		riskLevel: 'read',
		description:
			'Returns a report data file in the specified format.<br /> <b>Supported user types:</b> Service. <br /> <br /> <b>Permissions required:</b> <br /> The service user that you use for this call should have the required permissions. To learn more, see [Reports permissions](https://apidocs.hibob.com/reference/reports).',
	},
	'reports.downloadAsync': {
		riskLevel: 'read',
		description:
			'This endpoint asynchronously generates a report, based on the specified format. If successful it returns the status `Accepted` and sets the URL of the newly generated report in the response header under a header called `Location`.<br /> You can then obtain the report name and pass it to the next endpoint (<a href="https://apidocs.hibob.com/reference/get_company-reports-download-reportname" target="_blank">Download report file by URL</a>):<br /> 1. Click **Headers** at the bottom of the response to see the URL.<br /> 2. Copy only the name of the report (after the /download/ part) and paste to the `reportName` for download.<br /> <br /> <b>Permissions required:</b> <br /> The service user that you use for this call should have the required permissions. To learn more, see <a href="https://apidocs.hibob.com/reference/reports" target="_blank">Reports permissions</a>.',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'Returns a list of all the company reports with their details. The data is filtered based on the access level of the service user making the call. Only viewable categories are returned.<br /> <br /> <b>Permissions required:</b> <br /> The service user that you use for this call should have the required permissions to access reports. To learn more, see <a href="https://apidocs.hibob.com/reference/reports" target="_blank">Reports permissions</a>.',
	},
	'requests.create': {
		riskLevel: 'write',
		description:
			'Submits a new time off request.<br /> <br />Time off requests can be of the listed types in the body params section below.<br /> <br />Each request type requires different parameters in the body params. Select the type in the body params section to view the expected fields. <br /><br>**Testing Note:**<br/> To test each type of request:<br /> 1. Open the relevant request type in the body params section.<br /> 2. In the test widget on the right, click "Request Example" to open the menu, and select the request type you want to send. <br /> 3. Update values and send.<br /> <br>**Important testing disclaimer:** Changing the request type example does not automatically switch the parameters. First, select the request schema, and then select the equivalent request in the "Request Example" to avoid inconsistencies in the example fields.',
	},
	'requests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels an existing time off request.<br /> <br /> **Permissions required**: Please refer to the main <a href="https://apidocs.hibob.com/reference/time-off#required-permissions">Time off API Required Permissions</a> page.',
	},
	'requests.get': {
		riskLevel: 'read',
		description:
			'Retrieve the detailed info about an existing time off request.<br> <br> <b>Possible time off request types:</b> <ul> <li><b>days</b>: the request is for X days.</li> <li> <b>hours</b>: the request is for X hours during the requested day (supported only for policy types measured in hours). </li> <li> <b>portionOnRange</b>: the request is for every morning or every afternoon during the requested days. </li> <li> <b>hoursOnRange</b>: the request is for X hours every day during the requested days. </li> <li> <b>differentDayDurations</b>: the request is for a different amount of hours on each requested day. </li> <li> <b>specificHoursDayDurations</b>: the request is for specific hours per day. </li> <li> <b>differentSpecificHoursDayDurations</b>: the request is for different specific hours or portions on each day. </li> <li> <b>percentageOnRange</b>: the request is for X percent of every day during the requested days. </li> <li><b>openEnded</b>: the request does not have an end date yet.</l',
	},
	'rightToWork.create': {
		riskLevel: 'write',
		description:
			'Creates a new right to work entry for the employee. On success, returns the new entry id. Creating, updating, or deleting entries also updates the employee\'s `financial.rightToWorkExpiryDate` field (an employee field you can fetch with the <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">People search</a> endpoint).<br /><br /> **Required permissions**: People\'s Data > People\'s fields > Right to Work > Edit.',
	},
	'rightToWork.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a right to work entry for the given employee. Returns no content on success. Also updates the employee\'s `financial.rightToWorkExpiryDate` field (an employee field you can fetch with the <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">People search</a> endpoint).<br /><br /> **Required permissions**: People\'s Data > People\'s fields > Right to Work > Edit.',
	},
	'rightToWork.listForEmployees': {
		riskLevel: 'read',
		description:
			'Returns right to work entries for all employees or a specific list of employees.<br /> <br /> You can fetch employee IDs using the <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">People search</a> endpoint.<br /> <br /> **<b>Required permissions</b>** <br /> People\'s Data > People\'s fields > Right to Work > View (or the equivalent Right to Work table permissions under People\'s fields).<br /> **For the employees**: People\'s Data > Access data for > Make sure the employees are in the list. Employees that are not listed and were specifically requested will be listed under `errors` in the response. <br /> <br /> **<b>Pagination</b>** <br /> This endpoint uses cursor-based pagination to handle large number of table entries. To learn more, see <a href="https://apidocs.hibob.com/docs/pagination" target="_blank">Pagination in Bob\'s API</a>',
	},
	'rightToWork.update': {
		riskLevel: 'write',
		description:
			"Updates an existing right to work entry for the given employee. Returns no content on success. Also updates the employee's `financial.rightToWorkExpiryDate` field.<br /><br /> **Required permissions**: People's Data > People's fields > Right to Work > Edit.",
	},
	'salaries.create': {
		riskLevel: 'destructive',
		description: 'Creates a new salary entry for a given employee',
	},
	'salaries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Deletes a salary entry from the employee's list",
	},
	'salaries.list': {
		riskLevel: 'read',
		description:
			"Returns a list of historical salary entries from the salary table in the payroll section for an employee.<br /> <br /> **<b>Required permissions</b>** <br /> In order to access the payroll history, the service user making the call must have the following permissions: <br /> **For all the salary table entries**: People's Data > People's fields > Salary (Table) > View history, and View on the table or required columns. <br /> **For the current effective salary entry only**: People's Data > People's fields > Salary (Table) > View. <br /> **For the employee**: People's Data > Access data for > Make sure the employee is in the list.",
	},
	'salaries.listForEmployees': {
		riskLevel: 'read',
		description:
			"Returns a list of historical salary entries from the payroll table for all employees or a specific list of employees.<br /> <br /> **<b>Required permissions</b>** <br /> In order to access the payroll history of each requested employee, the service user making the call must have the following permissions: <br /> **For all the salary table entries**: People's Data > People's fields > Salary (Table) > View history, and View on the table or required columns. <br /> **For the current effective salary entry only**: People's Data > People's fields > Salary (Table) > View. <br /> **For the employees**: People's Data > Access data for > Make sure the employees are in the list. Employees that are not listed and were specifically requested will be listed under `errors` in the response. <br /> **<b>Pagination</b>** <br /> This endpoint uses cursor-based pagination to handle large number of table entries. To learn more, see <a href=\"https://apidocs.hibob.com/docs/pagination\" target=”_blank”>Pagina",
	},
	'scheduleCancellation.create': {
		riskLevel: 'destructive',
		description:
			'<p>Schedules the cancellation of one or more positions. This endpoint automatically unassigns any employees connected to the position openings before cancellation.</p> <p><strong>Note:</strong></p> <ul> <li>Cancellation date is optional. If provided, Positions are scheduled to be cancelled at <strong>12:00 AM (midnight)</strong> on the specified date. Otherwise, they are cancelled immediately.</li> <li>If scheduled for a future date, the position and its openings will remain in status <strong>"Cancelled soon"</strong> until cancelled.</li> <li>After cancellation, the status will change to <strong>"Cancelled"</strong>.</li> <li>If a position is `filled`, the employees assigned to the openings will be automatically unassigned before cancellation.</li> </ul> <p><strong>Limitations:</strong></p> <ul> <li>Positions that are already canceled cannot be scheduled for cancellation again.</li> </ul>',
	},
	'shared.create': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload a file from a specified URL directly into a shared folder of a specific employee in Bob. <br><br>Make sure you set the right permissions to the Service User in order to upload the file. See more details in <a href="https://help.hibob.com/hc/en-us/articles/4409792096273-Create-a-document-folder#h_01HDNE82T44QA6632JB9ZGPZ6G">How to set up permissions for People\'s Docs </a>.',
	},
	'shared.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Use this endpoint to delete a specific document from a shared folder of a specific employee in Bob. <br><br>Make sure you set the right permissions to the Service User in order to remove the file. See more details in <a href="https://help.hibob.com/hc/en-us/articles/4409792096273-Create-a-document-folder#h_01HDNE82T44QA6632JB9ZGPZ6G">How to set up permissions for People\'s Docs </a>.',
	},
	'skills.archive': {
		riskLevel: 'write',
		description:
			'Bulk-archive (soft-delete) API-origin skills. Always a bulk operation: send an `items` array (1–100 items). Each item is resolved by its `/skill/source` + `/skill/externalId` locator. Archiving applies only to skills created via this public API; a locator that points to a non-API-origin skill is reported as not found. Per-item results are returned in `results`; the request returns **200** even when some items fail. **Rate limit:** 10 requests/min per tenant. **OAuth scope (app-user):** `job_catalog.skills:write`. **IAM permission:** `Job catalog / Skills / Manage` (company-scoped).',
	},
	'skills.create': {
		riskLevel: 'write',
		description:
			'Bulk-create API-origin skills. Always a bulk operation: send an `items` array (1–100 items). Each item is validated independently and reported per-item in `results`; the request returns **200** even when some items fail. Required fields per item: `/skill/name`, `/skill/source`, `/skill/externalId`. The `/skill/source` + `/skill/externalId` pair must be unique per company, and `/skill/name` must be unique per company (both within the request and against existing skills). Unknown proficiency level IDs, duplicate locators, duplicate skill names, and invalid status values are reported as per-item failures. **Rate limit:** 10 requests/min per tenant. **OAuth scope (app-user):** `job_catalog.skills:write`. **IAM permission:** `Job catalog / Skills / Manage` (company-scoped).',
	},
	'skills.search': {
		riskLevel: 'read',
		description:
			'Search API-origin skills using field projection, filters, and cursor pagination. Search always returns only API-origin skills (those with a `/skill/source` and `/skill/externalId`). Use it to verify sync outcomes and reconcile an external framework against Bob. **Filters:** optional. Only the `equals` operator is supported, on the fields listed in `SkillFilterFieldId`. Requesting an unsupported field or operator returns **400 Bad Request**. **Pagination:** cursor-based. Pass `limit` (1–200, default 50) and the `response_metadata.next_cursor` from the previous page as `cursor`. The last page returns `next_cursor: null`. **Rate limit:** 60 requests/min per tenant. **OAuth scope (app-user):** `job_catalog.skills:read`. **IAM permission:** `Job catalog / Skills / View` or `Manage` (company-scoped).',
	},
	'skills.update': {
		riskLevel: 'write',
		description:
			'Bulk-update API-origin skills. Always a bulk operation: send an `items` array (1–100 items). Each item is resolved by its `/skill/source` + `/skill/externalId` locator and must include at least one writable field. Updates apply only to skills created via this public API; a locator that points to a non-API-origin skill is reported as not found. `/skill/proficiencyLevels` is a full replacement when supplied. Per-item results are returned in `results`; the request returns **200** even when some items fail. **Rate limit:** 10 requests/min per tenant. **OAuth scope (app-user):** `job_catalog.skills:write`. **IAM permission:** `Job catalog / Skills / Manage` (company-scoped).',
	},
	'summaries.search': {
		riskLevel: 'read',
		description:
			'This endpoint returns aggregated attendance summary metrics for one or more employees within a specified date range. Results are returned as a summary per employee per date range and can include total worked hours, payable hours, overtime, breaks, and other attendance metrics (based on the fields you request). This is a read operation that uses POST because it requires a structured request body (filters, field selection, and pagination parameters). <p><b>Before using this endpoint:</b></p> <ul> <li>Explore the <a href="/docs/explore-attendance-api" target="_blank">Attendance API</a> for more details on usage, rate limits, permissions, and more.</li> <li>You must provide both `dateRange` and `employeeId` filters in the request.</li> <li>Only fields mentioned in the `fields` parameter are returned in the response.</li> <li><b>Pagination:</b> Use `limit` and `cursor` parameters to paginate through results. The `cursor` value for the next page is returned in `response_metadata.next_cursor`',
	},
	'tasks.complete': {
		riskLevel: 'destructive',
		description: 'Mark a task as complete',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Returns all open tasks for the company. **Record limit:** This endpoint returns a maximum of 5,000 tasks per request. This is a hard limit and cannot be increased. **No pagination:** This endpoint does not support pagination or cursors. If the company has more than 5,000 open tasks, only the first 5,000 (ordered by task ID) are returned in the response &mdash; the remaining tasks are not returned, and there is no way to retrieve them through this endpoint.',
	},
	'tasks.listByEmployee': {
		riskLevel: 'read',
		description: 'Read tasks of a specific employee',
	},
	'training.create': {
		riskLevel: 'write',
		description:
			'Create a new training record in the Training table. Follow the parameters description for more details on the values to pass to this endpoint.',
	},
	'training.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes any training records for an employee',
	},
	'training.list': {
		riskLevel: 'read',
		description:
			"Returns a list of training entries from the employee's Training table, for a given employee.",
	},
	'upload.create': {
		riskLevel: 'write',
		description:
			'Use this endpoint to upload a file directly into a shared folder of a specific employee in Bob. <br><br>Make sure you set the right permissions to the Service User in order to upload the file. See more details in <a href="https://help.hibob.com/hc/en-us/articles/4409792096273-Create-a-document-folder#h_01HDNE82T44QA6632JB9ZGPZ6G">How to set up permissions for People\'s Docs </a>.',
	},
	'variable.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new variable pay entry for the employee. On success, returns the new entry id. For multi-employee reads, use <a href="https://apidocs.hibob.com/reference/get_bulk-people-variable" target="_blank">List variable pay entries for a list of employees</a>.<br /><br /> **Required permissions**: People\'s Data > People\'s fields > Variable Pay (Table) > Edit.',
	},
	'variable.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a variable pay entry for the given employee. Returns no content on success.<br /><br /> **Required permissions**: People's Data > People's fields > Variable Pay (Table) > Edit.",
	},
	'variable.list': {
		riskLevel: 'read',
		description:
			'Returns a list of variable payments for a given employee. For multi-employee sync jobs, prefer <a href="https://apidocs.hibob.com/reference/get_bulk-people-variable" target="_blank">List variable pay entries for a list of employees</a>.',
	},
	'variable.listForEmployees': {
		riskLevel: 'read',
		description:
			'Returns variable pay table entries for all employees or a specific list of employees. Variable pay is a multi-current history table: an employee may have multiple variable types concurrently (for example Bonus and Commission), each with its own effective-date timeline. Responses include timeline fields such as `effectiveDate`, `endEffectiveDate`, and `isCurrent`.<br /> <br /> You can fetch employee IDs using the <a href="https://apidocs.hibob.com/reference/post_people-search" target="_blank">People search</a> endpoint.<br /> <br /> **<b>Required permissions</b>** <br /> People\'s Data > People\'s fields > Variable Pay (Table) > View history (and View on the table or required columns), or View for current-effective rows only.<br /> **For the employees**: People\'s Data > Access data for > Make sure the employees are in the list. Employees that are not listed and were specifically requested will be listed under `errors` in the response. <br /> <br /> **<b>Pagination</b>** <br /> This endpoi',
	},
	'variable.update': {
		riskLevel: 'destructive',
		description:
			"Updates an existing variable pay entry for the given employee. Send the full row (not a partial patch). Returns no content on success.<br /><br /> **Required permissions**: People's Data > People's fields > Variable Pay (Table) > Edit.",
	},
	'whosout.list': {
		riskLevel: 'read',
		description:
			'Returns time off information for a given date range, only for the users the Service User can access.<br /><br /> <b>Possible time off request types:</b> <ul> <li><b>days</b>: the request is for X days.</li> <li> <b>hours</b>: the request is for X hours during the requested day (supported only for policy types measured in hours). </li> <li> <b>portionOnRange</b>: the request is for every morning or every afternoon during the requested days. </li> <li> <b>hoursOnRange</b>: the request is for X hours every day during the requested days. </li> <li> <b>differentDayDurations</b>: the request is for a different amount of hours on each requested day. </li> <li> <b>specificHoursDayDurations</b>: the request is for specific hours per day. </li> <li> <b>differentSpecificHoursDayDurations</b>: the request is for different specific hours or portions on each day. </li> <li> <b>percentageOnRange</b>: the request is for X percent of every day during the requested days. </li> <li><b>openEnded</b>: the',
	},
	'wizards.list': {
		riskLevel: 'read',
		description:
			'Wizard info includes Wizard ID, name and description.<br /><b>Supported user types:</b> Service.',
	},
	'work.create': {
		riskLevel: 'write',
		description: 'Create a new work entry for a given employee',
	},
	'work.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Deletes a work entry from a given employee's work history",
	},
	'work.list': {
		riskLevel: 'read',
		description:
			"Returns a list of historical work entries from the work table for an employee.<br /> <br /> **<b>Required permissions</b>** <br /> In order to access the work history, the service user making the call must have the following permissions: <br /> **For all the work table entries**: People's Data > People's fields > Work > View history, and View on the category or required fields. <br /> **For the current effective work entry only**: People's Data > People's fields > Work > View. <br /> **For the employee**: People's Data > Access data for > Make sure the employee is in the list. <br /> <br />",
	},
	'work.listForEmployees': {
		riskLevel: 'read',
		description:
			"Returns a list of historical work entries from the work table for all employees or a specific list of employees.<br /> <br /> **<b>Required permissions</b>** <br /> In order to access the work history of each requested employee, the service user making the call must have the following permissions: <br /> **For all the work table entries**: People's Data > People's fields > Work > View history, and View on the category or required fields. <br /> **For the current effective work entry only**: People's Data > People's fields > Work > View. <br /> **For the employees**: People's Data > Access data for > Make sure the employees are in the list. Employees that are not listed and were specifically requested will be listed under `errors` in the response. <br /> <br /> **<b>Pagination</b>** <br /> This endpoint uses cursor-based pagination to handle large number of table entries. To learn more, see <a href=\"https://apidocs.hibob.com/docs/pagination\" target=”_blank”>Pagination in Bob's API</a>",
	},
	'work.update': {
		riskLevel: 'write',
		description:
			'This endpoint updates an entry in the employee’s work history table.<br> The unique identifier for the work entry is the site and effective date.<br> <p>Note that the entire work entry will be overwritten with the data provided in your payload. Any columns not included in the payload will be cleared (set to empty values).</p> <b>Patch Update Flag</b>:<br> As a best practice, we recommend reading the entire work entry data, updating the necessary fields, and then writing back the entire entry. However, for legacy purposes, we provide the flag: patchUpdate=true, which functions similarly to a PATCH request. <br> When using this flag, please note:<br> 1. Only the fields included in the payload will be updated; all others will remain unchanged.<br> 2. The identifier for the work entry should be entry_id, not the site/effective date.<br> 3. Note that using the patchUpdate approach is not recommended and should be reserved for legacy implementations only.',
	},
	'workLocations.search': {
		riskLevel: 'read',
		description:
			'Searches the work locations of a single employer, identified by the path parameter `{employerId}`. Returns a page of work locations matching the supplied filters. Use the work-location metadata endpoint (`/v1/employers/work-locations/metadata/search`) to discover available field IDs and supported filter operators. There is no single-work-location endpoint — read one by filtering on `/workLocation/id`. (Work-location metadata is not employer-scoped; its endpoint is `/v1/employers/work-locations/metadata/search`.) **Before using this endpoint** - Discover readable field IDs (including custom fields) via the <a href="https://apidocs.hibob.com/reference/post_employers-work-locations-metadata-search" target="_blank">work-location metadata search endpoint</a>. Out-of-the-box field IDs are also listed as keys on the `WorkLocation` response schema for this search endpoint. - Provide a numeric `employerId` in the path — use the employer search endpoint to look up employer IDs. - There is no sin',
	},
	'workLocations.searchMetadata': {
		riskLevel: 'read',
		description:
			"Returns the field catalog for the `workLocation` object — the set of fields a client can read, with their types, validations, and status. Use it to discover the path-style field IDs (for example `/workLocation/name`) that drive the work-location search endpoint. The catalog is the same across employers, so this endpoint is not scoped to a specific employer. Out-of-the-box fields are documented on the search endpoint; metadata search is primarily useful for discovering custom fields. **Before using this endpoint** - Use this endpoint before the work-location search endpoint to discover the full field catalog — every readable field ID (including custom fields), its type, and status. - Out-of-the-box field IDs are also listed as keys on the `WorkLocation` response schema on the search endpoint. - Send an empty body (`{}`) to return the object with default properties and all active fields. **Testing notes** - Use the testing widget's **Try It!** option to test this endpoint. - Open **Examp",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof hibobEndpointsNested>;
