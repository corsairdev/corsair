// Generated with endpoints/operation-types.ts from Detrack's OpenAPI spec:
// one entry per operation in detrack-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { detrackSchemaEntry } from './openapi-schema';
import { createDetrackOperation as op } from './operations';

export const detrackEndpointsNested = {
	contactImports: {
		downloadSample: op('contactImports.downloadSample'),
		get: op('contactImports.get'),
		getLast: op('contactImports.getLast'),
	},
	contacts: {
		create: op('contacts.create'),
		createMany: op('contacts.createMany'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		update: op('contacts.update'),
	},
	depots: {
		create: op('depots.create'),
		createMany: op('depots.createMany'),
		deleteMany: op('depots.deleteMany'),
		get: op('depots.get'),
		list: op('depots.list'),
		updateMany: op('depots.updateMany'),
	},
	jobs: {
		create: op('jobs.create'),
		createMany: op('jobs.createMany'),
		delete: op('jobs.delete'),
		deleteMany: op('jobs.deleteMany'),
		downloadDocument: op('jobs.downloadDocument'),
		get: op('jobs.get'),
		list: op('jobs.list'),
		reattempt: op('jobs.reattempt'),
		search: op('jobs.search'),
		update: op('jobs.update'),
		updateMany: op('jobs.updateMany'),
	},
	routes: {
		get: op('routes.get'),
		list: op('routes.list'),
		plan: op('routes.plan'),
	},
	vehicleChecks: {
		get: op('vehicleChecks.get'),
		list: op('vehicleChecks.list'),
	},
} as const;

export const detrackEndpointSchemas = {
	'contactImports.downloadSample': detrackSchemaEntry(
		'contactImports.downloadSample',
	),
	'contactImports.get': detrackSchemaEntry('contactImports.get'),
	'contactImports.getLast': detrackSchemaEntry('contactImports.getLast'),
	'contacts.create': detrackSchemaEntry('contacts.create'),
	'contacts.createMany': detrackSchemaEntry('contacts.createMany'),
	'contacts.delete': detrackSchemaEntry('contacts.delete'),
	'contacts.get': detrackSchemaEntry('contacts.get'),
	'contacts.list': detrackSchemaEntry('contacts.list'),
	'contacts.update': detrackSchemaEntry('contacts.update'),
	'depots.create': detrackSchemaEntry('depots.create'),
	'depots.createMany': detrackSchemaEntry('depots.createMany'),
	'depots.deleteMany': detrackSchemaEntry('depots.deleteMany'),
	'depots.get': detrackSchemaEntry('depots.get'),
	'depots.list': detrackSchemaEntry('depots.list'),
	'depots.updateMany': detrackSchemaEntry('depots.updateMany'),
	'jobs.create': detrackSchemaEntry('jobs.create'),
	'jobs.createMany': detrackSchemaEntry('jobs.createMany'),
	'jobs.delete': detrackSchemaEntry('jobs.delete'),
	'jobs.deleteMany': detrackSchemaEntry('jobs.deleteMany'),
	'jobs.downloadDocument': detrackSchemaEntry('jobs.downloadDocument'),
	'jobs.get': detrackSchemaEntry('jobs.get'),
	'jobs.list': detrackSchemaEntry('jobs.list'),
	'jobs.reattempt': detrackSchemaEntry('jobs.reattempt'),
	'jobs.search': detrackSchemaEntry('jobs.search'),
	'jobs.update': detrackSchemaEntry('jobs.update'),
	'jobs.updateMany': detrackSchemaEntry('jobs.updateMany'),
	'routes.get': detrackSchemaEntry('routes.get'),
	'routes.list': detrackSchemaEntry('routes.list'),
	'routes.plan': detrackSchemaEntry('routes.plan'),
	'vehicleChecks.get': detrackSchemaEntry('vehicleChecks.get'),
	'vehicleChecks.list': detrackSchemaEntry('vehicleChecks.list'),
} satisfies RequiredPluginEndpointSchemas<typeof detrackEndpointsNested>;

export const detrackEndpointMeta = {
	'contactImports.downloadSample': {
		riskLevel: 'read',
		description:
			'Returns an empty import file with one header row: the contact columns your account uses, named the way your account names them.',
	},
	'contactImports.get': {
		riskLevel: 'read',
		description:
			"Returns a contact import your API key's user started, with its status, the number of contacts added, and the rows that failed. Poll it after [Import contacts](/api-reference/contacts/import) until status is completed or failed.",
	},
	'contactImports.getLast': {
		riskLevel: 'read',
		description:
			"Returns the most recent contact import started by your API key's user, from the API or the dashboard.",
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create a contact',
	},
	'contacts.createMany': {
		riskLevel: 'write',
		description:
			"Creates up to 100 contacts. Each is checked and saved as [Create a contact](/api-reference/contacts/create) does, so one invalid contact doesn't stop the rest.",
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Retrieve a contact',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of the contacts your API key's user can see. Without sort, contacts are sorted by company_name and then deliver_to_collect_from if your account uses the company name field, or by deliver_to_collect_from if it doesn't.",
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			'Updates one contact. Send only the fields you want to change.',
	},
	'depots.create': {
		riskLevel: 'write',
		description:
			'Creates a depot, or updates the existing depot with the same name.',
	},
	'depots.createMany': {
		riskLevel: 'write',
		description:
			'Creates up to 100 depots. An existing depot with the same name is updated instead.',
	},
	'depots.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes up to 100 depots, matched by name.',
	},
	'depots.get': {
		riskLevel: 'read',
		description: 'Retrieve a depot',
	},
	'depots.list': {
		riskLevel: 'read',
		description: 'Returns a paginated list of depots, newest first.',
	},
	'depots.updateMany': {
		riskLevel: 'write',
		description: 'Updates up to 100 depots, matched by name.',
	},
	'jobs.create': {
		riskLevel: 'destructive',
		description: 'Create a job',
	},
	'jobs.createMany': {
		riskLevel: 'destructive',
		description:
			"Creates up to 100 jobs. Any beyond the first 100 are ignored. Each job is validated on its own, so one bad row doesn't block the rest.",
	},
	'jobs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a job',
	},
	'jobs.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes up to 100 jobs.',
	},
	'jobs.downloadDocument': {
		riskLevel: 'read',
		description: "Downloads one job's POD or shipping label as a file.",
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Returns one job, including its items and milestones.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description: 'Returns a paginated list of jobs, newest date first.',
	},
	'jobs.reattempt': {
		riskLevel: 'destructive',
		description:
			'Schedules a new attempt for a job that failed or was partially completed. Returns the new attempt: a new job with attempt one higher and date set to new_date. Point-to-point jobs are updated in place instead.',
	},
	'jobs.search': {
		riskLevel: 'read',
		description:
			"Searches jobs using the filters in data. Pagination and sorting aren't part of data: send page, limit, and sort as query parameters. Filters on job and item fields only apply if they're enabled in your account's job search settings; other filters are ignored without an error. data is optional: without it, all jobs are returned, newest first.",
	},
	'jobs.update': {
		riskLevel: 'destructive',
		description:
			"Updates one job. The items you send replace the job's existing items. Dispatchers can only change assign_to.",
	},
	'jobs.updateMany': {
		riskLevel: 'destructive',
		description:
			"Updates up to 100 jobs. The items you send replace each job's existing items. Jobs that are no longer editable, such as completed ones, are only updated when overwrite is true.",
	},
	'routes.get': {
		riskLevel: 'read',
		description:
			"Returns route plans with this name across all dates, newest first. This endpoint doesn't filter by date.",
	},
	'routes.list': {
		riskLevel: 'read',
		description: 'Returns the route plans for a date, newest first.',
	},
	'routes.plan': {
		riskLevel: 'destructive',
		description:
			"Creates a route plan, or replaces the plan with the same name and date, then optimizes it. The existing plan is currently deleted before the request is validated, so a 422 still removes it (DTR-6207). Returns 200 with the plan in data when optimization has finished, or 202 with the plan unwrapped while it's still running.",
	},
	'vehicleChecks.get': {
		riskLevel: 'read',
		description: 'Retrieve a vehicle check submission',
	},
	'vehicleChecks.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of the vehicle checks your drivers submitted, newest first.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof detrackEndpointsNested>;
