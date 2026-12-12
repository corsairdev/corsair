// Generated with endpoints/operation-types.ts from Dayforce's OpenAPI spec:
// one entry per operation in dayforce-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { dayforceSchemaEntry } from './openapi-schema';
import { createDayforceOperation as op } from './operations';

export const dayforceEndpointsNested = {
	contactInformationTypes: {
		get: op('contactInformationTypes.get'),
		list: op('contactInformationTypes.list'),
	},
	departments: {
		create: op('departments.create'),
		get: op('departments.get'),
		list: op('departments.list'),
		update: op('departments.update'),
	},
	employees: {
		create: op('employees.create'),
		get: op('employees.get'),
		list: op('employees.list'),
		update: op('employees.update'),
	},
	employmentStatusReasons: {
		get: op('employmentStatusReasons.get'),
		list: op('employmentStatusReasons.list'),
	},
	employmentStatuses: {
		get: op('employmentStatuses.get'),
		list: op('employmentStatuses.list'),
	},
	jobs: {
		create: op('jobs.create'),
		get: op('jobs.get'),
		list: op('jobs.list'),
		update: op('jobs.update'),
	},
	orgUnits: {
		create: op('orgUnits.create'),
		get: op('orgUnits.get'),
		list: op('orgUnits.list'),
		update: op('orgUnits.update'),
	},
	payTypes: {
		get: op('payTypes.get'),
		list: op('payTypes.list'),
	},
	positions: {
		create: op('positions.create'),
		get: op('positions.get'),
		list: op('positions.list'),
		update: op('positions.update'),
	},
} as const;

export const dayforceEndpointSchemas = {
	'contactInformationTypes.get': dayforceSchemaEntry(
		'contactInformationTypes.get',
	),
	'contactInformationTypes.list': dayforceSchemaEntry(
		'contactInformationTypes.list',
	),
	'departments.create': dayforceSchemaEntry('departments.create'),
	'departments.get': dayforceSchemaEntry('departments.get'),
	'departments.list': dayforceSchemaEntry('departments.list'),
	'departments.update': dayforceSchemaEntry('departments.update'),
	'employees.create': dayforceSchemaEntry('employees.create'),
	'employees.get': dayforceSchemaEntry('employees.get'),
	'employees.list': dayforceSchemaEntry('employees.list'),
	'employees.update': dayforceSchemaEntry('employees.update'),
	'employmentStatusReasons.get': dayforceSchemaEntry(
		'employmentStatusReasons.get',
	),
	'employmentStatusReasons.list': dayforceSchemaEntry(
		'employmentStatusReasons.list',
	),
	'employmentStatuses.get': dayforceSchemaEntry('employmentStatuses.get'),
	'employmentStatuses.list': dayforceSchemaEntry('employmentStatuses.list'),
	'jobs.create': dayforceSchemaEntry('jobs.create'),
	'jobs.get': dayforceSchemaEntry('jobs.get'),
	'jobs.list': dayforceSchemaEntry('jobs.list'),
	'jobs.update': dayforceSchemaEntry('jobs.update'),
	'orgUnits.create': dayforceSchemaEntry('orgUnits.create'),
	'orgUnits.get': dayforceSchemaEntry('orgUnits.get'),
	'orgUnits.list': dayforceSchemaEntry('orgUnits.list'),
	'orgUnits.update': dayforceSchemaEntry('orgUnits.update'),
	'payTypes.get': dayforceSchemaEntry('payTypes.get'),
	'payTypes.list': dayforceSchemaEntry('payTypes.list'),
	'positions.create': dayforceSchemaEntry('positions.create'),
	'positions.get': dayforceSchemaEntry('positions.get'),
	'positions.list': dayforceSchemaEntry('positions.list'),
	'positions.update': dayforceSchemaEntry('positions.update'),
} satisfies RequiredPluginEndpointSchemas<typeof dayforceEndpointsNested>;

export const dayforceEndpointMeta = {
	'contactInformationTypes.get': {
		riskLevel: 'read',
		description:
			'Return a contact information type record granted to the web services role.',
	},
	'contactInformationTypes.list': {
		riskLevel: 'read',
		description:
			'Return the reference codes configured for contact information type records.',
	},
	'departments.create': {
		riskLevel: 'write',
		description:
			'Create a department or validate the supplied record without committing it.',
	},
	'departments.get': {
		riskLevel: 'read',
		description: 'Return a department record granted to the web services role.',
	},
	'departments.list': {
		riskLevel: 'read',
		description:
			'Return the reference codes configured for department records.',
	},
	'departments.update': {
		riskLevel: 'write',
		description:
			'Update a department or validate the supplied record without committing it.',
	},
	'employees.create': {
		riskLevel: 'destructive',
		description:
			'Create a employee or validate the supplied record without committing it.',
	},
	'employees.get': {
		riskLevel: 'read',
		description: 'Return a employee record granted to the web services role.',
	},
	'employees.list': {
		riskLevel: 'read',
		description: 'Return the reference codes configured for employee records.',
	},
	'employees.update': {
		riskLevel: 'destructive',
		description:
			'Update a employee or validate the supplied record without committing it.',
	},
	'employmentStatusReasons.get': {
		riskLevel: 'read',
		description:
			'Return a employment status reason record granted to the web services role.',
	},
	'employmentStatusReasons.list': {
		riskLevel: 'read',
		description:
			'Return the reference codes configured for employment status reason records.',
	},
	'employmentStatuses.get': {
		riskLevel: 'read',
		description:
			'Return a employment status record granted to the web services role.',
	},
	'employmentStatuses.list': {
		riskLevel: 'read',
		description:
			'Return the reference codes configured for employment status records.',
	},
	'jobs.create': {
		riskLevel: 'write',
		description:
			'Create a job or validate the supplied record without committing it.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Return a job record granted to the web services role.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description: 'Return the reference codes configured for job records.',
	},
	'jobs.update': {
		riskLevel: 'write',
		description:
			'Update a job or validate the supplied record without committing it.',
	},
	'orgUnits.create': {
		riskLevel: 'write',
		description:
			'Create a organizational unit or validate the supplied record without committing it.',
	},
	'orgUnits.get': {
		riskLevel: 'read',
		description:
			'Return a organizational unit record granted to the web services role.',
	},
	'orgUnits.list': {
		riskLevel: 'read',
		description:
			'Return the reference codes configured for organizational unit records.',
	},
	'orgUnits.update': {
		riskLevel: 'write',
		description:
			'Update a organizational unit or validate the supplied record without committing it.',
	},
	'payTypes.get': {
		riskLevel: 'read',
		description: 'Return a pay type record granted to the web services role.',
	},
	'payTypes.list': {
		riskLevel: 'read',
		description: 'Return the reference codes configured for pay type records.',
	},
	'positions.create': {
		riskLevel: 'write',
		description:
			'Create a position or validate the supplied record without committing it.',
	},
	'positions.get': {
		riskLevel: 'read',
		description: 'Return a position record granted to the web services role.',
	},
	'positions.list': {
		riskLevel: 'read',
		description: 'Return the reference codes configured for position records.',
	},
	'positions.update': {
		riskLevel: 'write',
		description:
			'Update a position or validate the supplied record without committing it.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof dayforceEndpointsNested>;
