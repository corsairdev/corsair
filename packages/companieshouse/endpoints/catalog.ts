// Generated with endpoints/operation-types.ts from CompaniesHouse's OpenAPI spec:
// one entry per operation in companieshouse-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { companieshouseSchemaEntry } from './openapi-schema';
import { createCompaniesHouseOperation as op } from './operations';

export const companieshouseEndpointsNested = {
	charges: {
		get: op('charges.get'),
		list: op('charges.list'),
	},
	companies: {
		exemptions: op('companies.exemptions'),
		get: op('companies.get'),
		insolvency: op('companies.insolvency'),
		registeredOffice: op('companies.registeredOffice'),
		registers: op('companies.registers'),
		ukEstablishments: op('companies.ukEstablishments'),
	},
	controllers: {
		corporate: op('controllers.corporate'),
		corporateBeneficialOwner: op('controllers.corporateBeneficialOwner'),
		getStatement: op('controllers.getStatement'),
		individual: op('controllers.individual'),
		individualBeneficialOwner: op('controllers.individualBeneficialOwner'),
		legalPerson: op('controllers.legalPerson'),
		legalPersonBeneficialOwner: op('controllers.legalPersonBeneficialOwner'),
		list: op('controllers.list'),
		notifications: op('controllers.notifications'),
		protected: op('controllers.protected'),
		protectedBeneficialOwner: op('controllers.protectedBeneficialOwner'),
		statements: op('controllers.statements'),
	},
	disqualifications: {
		corporate: op('disqualifications.corporate'),
		individual: op('disqualifications.individual'),
	},
	filings: {
		get: op('filings.get'),
		list: op('filings.list'),
	},
	officers: {
		appointments: op('officers.appointments'),
		get: op('officers.get'),
		list: op('officers.list'),
	},
	search: {
		advancedCompanies: op('search.advancedCompanies'),
		all: op('search.all'),
		alphabeticalCompanies: op('search.alphabeticalCompanies'),
		companies: op('search.companies'),
		disqualifiedOfficers: op('search.disqualifiedOfficers'),
		dissolvedCompanies: op('search.dissolvedCompanies'),
		officers: op('search.officers'),
	},
} as const;

export const companieshouseEndpointSchemas = {
	'charges.get': companieshouseSchemaEntry('charges.get'),
	'charges.list': companieshouseSchemaEntry('charges.list'),
	'companies.exemptions': companieshouseSchemaEntry('companies.exemptions'),
	'companies.get': companieshouseSchemaEntry('companies.get'),
	'companies.insolvency': companieshouseSchemaEntry('companies.insolvency'),
	'companies.registeredOffice': companieshouseSchemaEntry(
		'companies.registeredOffice',
	),
	'companies.registers': companieshouseSchemaEntry('companies.registers'),
	'companies.ukEstablishments': companieshouseSchemaEntry(
		'companies.ukEstablishments',
	),
	'controllers.corporate': companieshouseSchemaEntry('controllers.corporate'),
	'controllers.corporateBeneficialOwner': companieshouseSchemaEntry(
		'controllers.corporateBeneficialOwner',
	),
	'controllers.getStatement': companieshouseSchemaEntry(
		'controllers.getStatement',
	),
	'controllers.individual': companieshouseSchemaEntry('controllers.individual'),
	'controllers.individualBeneficialOwner': companieshouseSchemaEntry(
		'controllers.individualBeneficialOwner',
	),
	'controllers.legalPerson': companieshouseSchemaEntry(
		'controllers.legalPerson',
	),
	'controllers.legalPersonBeneficialOwner': companieshouseSchemaEntry(
		'controllers.legalPersonBeneficialOwner',
	),
	'controllers.list': companieshouseSchemaEntry('controllers.list'),
	'controllers.notifications': companieshouseSchemaEntry(
		'controllers.notifications',
	),
	'controllers.protected': companieshouseSchemaEntry('controllers.protected'),
	'controllers.protectedBeneficialOwner': companieshouseSchemaEntry(
		'controllers.protectedBeneficialOwner',
	),
	'controllers.statements': companieshouseSchemaEntry('controllers.statements'),
	'disqualifications.corporate': companieshouseSchemaEntry(
		'disqualifications.corporate',
	),
	'disqualifications.individual': companieshouseSchemaEntry(
		'disqualifications.individual',
	),
	'filings.get': companieshouseSchemaEntry('filings.get'),
	'filings.list': companieshouseSchemaEntry('filings.list'),
	'officers.appointments': companieshouseSchemaEntry('officers.appointments'),
	'officers.get': companieshouseSchemaEntry('officers.get'),
	'officers.list': companieshouseSchemaEntry('officers.list'),
	'search.advancedCompanies': companieshouseSchemaEntry(
		'search.advancedCompanies',
	),
	'search.all': companieshouseSchemaEntry('search.all'),
	'search.alphabeticalCompanies': companieshouseSchemaEntry(
		'search.alphabeticalCompanies',
	),
	'search.companies': companieshouseSchemaEntry('search.companies'),
	'search.disqualifiedOfficers': companieshouseSchemaEntry(
		'search.disqualifiedOfficers',
	),
	'search.dissolvedCompanies': companieshouseSchemaEntry(
		'search.dissolvedCompanies',
	),
	'search.officers': companieshouseSchemaEntry('search.officers'),
} satisfies RequiredPluginEndpointSchemas<typeof companieshouseEndpointsNested>;

export const companieshouseEndpointMeta = {
	'charges.get': {
		riskLevel: 'read',
		description: 'Read one registered charge against a company.',
	},
	'charges.list': {
		riskLevel: 'read',
		description: 'List the charges registered against a company.',
	},
	'companies.exemptions': {
		riskLevel: 'read',
		description: 'Read the exemptions recorded against a company.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Get the company profile for a registration number.',
	},
	'companies.insolvency': {
		riskLevel: 'read',
		description: 'Read insolvency cases recorded against a company.',
	},
	'companies.registeredOffice': {
		riskLevel: 'read',
		description: 'Get the current registered office address.',
	},
	'companies.registers': {
		riskLevel: 'read',
		description: 'Find out where a company keeps its statutory registers.',
	},
	'companies.ukEstablishments': {
		riskLevel: 'read',
		description: 'List the UK establishments of an overseas company.',
	},
	'controllers.corporate': {
		riskLevel: 'read',
		description:
			'Get details of a corporate entity with significant control notification.',
	},
	'controllers.corporateBeneficialOwner': {
		riskLevel: 'read',
		description:
			'Get details of the corporate entity beneficial owner notification.',
	},
	'controllers.getStatement': {
		riskLevel: 'read',
		description: 'Get details of a person with significant control statement.',
	},
	'controllers.individual': {
		riskLevel: 'read',
		description:
			'Get details of the individual person with significant control notification.',
	},
	'controllers.individualBeneficialOwner': {
		riskLevel: 'read',
		description: 'Get details of an individual beneficial owner notification.',
	},
	'controllers.legalPerson': {
		riskLevel: 'read',
		description:
			'Get details of the legal person with significant control notification.',
	},
	'controllers.legalPersonBeneficialOwner': {
		riskLevel: 'read',
		description:
			'Get details of the legal person beneficial owner notification.',
	},
	'controllers.list': {
		riskLevel: 'read',
		description:
			'List of all persons with significant control (not statements).',
	},
	'controllers.notifications': {
		riskLevel: 'read',
		description:
			'List of all notifications of a specific person with significant control.',
	},
	'controllers.protected': {
		riskLevel: 'read',
		description:
			'Get details of a super secure person with significant control.',
	},
	'controllers.protectedBeneficialOwner': {
		riskLevel: 'read',
		description: 'Get details of a super secure beneficial owner.',
	},
	'controllers.statements': {
		riskLevel: 'read',
		description: 'List of all persons with significant control statements.',
	},
	'disqualifications.corporate': {
		riskLevel: 'read',
		description: "Get a corporate officer's disqualifications.",
	},
	'disqualifications.individual': {
		riskLevel: 'read',
		description: "Get a natural officer's disqualifications.",
	},
	'filings.get': {
		riskLevel: 'read',
		description: 'Get the filing history entry for a transaction.',
	},
	'filings.list': {
		riskLevel: 'read',
		description: 'List filings for a company in register order.',
	},
	'officers.appointments': {
		riskLevel: 'read',
		description: 'List the company appointments held by an officer.',
	},
	'officers.get': {
		riskLevel: 'read',
		description: 'Read one officer appointment at a company.',
	},
	'officers.list': {
		riskLevel: 'read',
		description: 'List a company’s registered officers.',
	},
	'search.advancedCompanies': {
		riskLevel: 'read',
		description:
			'Find companies by name, status, location and incorporation dates.',
	},
	'search.all': {
		riskLevel: 'read',
		description:
			'Search companies, officers and disqualified officers together.',
	},
	'search.alphabeticalCompanies': {
		riskLevel: 'read',
		description:
			'Browse company names in alphabetical order around a search term.',
	},
	'search.companies': {
		riskLevel: 'read',
		description: 'Search the register by company name or number.',
	},
	'search.disqualifiedOfficers': {
		riskLevel: 'read',
		description: 'Find officers on the disqualified officers register.',
	},
	'search.dissolvedCompanies': {
		riskLevel: 'read',
		description: 'Search the dissolved companies register.',
	},
	'search.officers': {
		riskLevel: 'read',
		description: 'Search for registered company officers by name.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof companieshouseEndpointsNested
>;
