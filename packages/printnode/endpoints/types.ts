// Typed contracts for PrintNode. Inspect connected computers and printers, submit and cancel print jobs and track printer and scale readings.
import { z } from 'zod';

const accountMeResult = z.object({
	id: z.int(),
	firstname: z.string().optional(),
	lastname: z.string().optional(),
	email: z.string().optional(),
	canCreateSubAccounts: z.boolean().optional(),
	credits: z.int().nullish(),
	numComputers: z.int().optional(),
	totalPrints: z.int().optional(),
	state: z.string().optional(),
	permissions: z.array(z.string()).optional(),
});
const computersListResultItem = z.object({
	id: z.int(),
	name: z.string().optional(),
	hostname: z.string().nullable().optional(),
	version: z.string().nullable().optional(),
	state: z.string().optional(),
	createTimestamp: z.string().optional(),
});
const printersListResultItem = z.object({
	id: z.int(),
	name: z.string().optional(),
	description: z.string().nullable().optional(),
	computer: computersListResultItem.optional(),
	default: z.boolean().nullable().optional(),
	capabilities: z.record(z.string(), z.json()).nullable().optional(),
	state: z.string().optional(),
	createTimestamp: z.string().optional(),
});
const jobsListResultItem = z.object({
	id: z.int(),
	printer: printersListResultItem.optional(),
	title: z.string().optional(),
	contentType: z.string().optional(),
	source: z.string().optional(),
	expireAt: z.string().nullable().optional(),
	createTimestamp: z.string().optional(),
	state: z.string().optional(),
});
const jobsCreateBodyOptions = z.strictObject({
	copies: z.int().min(1).optional(),
	paper: z.string().optional(),
	bin: z.string().optional(),
	duplex: z.string().optional(),
	dpi: z.string().optional(),
	fit_to_page: z.boolean().optional(),
	rotate: z.int().optional(),
	color: z.boolean().optional(),
	collate: z.boolean().optional(),
	pages: z.string().optional(),
	media: z.string().optional(),
});
const jobsCreateBody = z.strictObject({
	printerId: z.int().min(1),
	title: z.string().min(1),
	contentType: z.enum(['pdf_uri', 'raw_uri', 'pdf_base64', 'raw_base64']),
	content: z.string().min(1),
	source: z.string().min(1),
	qty: z.int().min(1).optional(),
	expireAfter: z.int().min(1).optional(),
	options: jobsCreateBodyOptions.optional(),
});
const jobsStatesResultItemItem = z.object({
	printJobId: z.int(),
	state: z.string(),
	message: z.string().nullable().optional(),
	clientVersion: z.string().nullable().optional(),
	createTimestamp: z.string().optional(),
	age: z.number().optional(),
});
const scalesListResultItemMeasurement = z.record(z.string(), z.number());
const scalesListResultItem = z.object({
	deviceName: z.string(),
	deviceNum: z.int(),
	computerId: z.int().optional(),
	measurement: scalesListResultItemMeasurement.nullable().optional(),
	mass: z.array(z.number().nullable()).optional(),
	port: z.string().nullable().optional(),
	count: z.int().nullable().optional(),
	vendor: z.string().nullable().optional(),
	product: z.string().nullable().optional(),
	ageOfData: z.number().optional(),
	clientReportedCreateTimestamp: z.string().optional(),
});
const webhooksListResultItemCounts = z.object({
	receivedEvents: z.int().optional(),
	droppedEvents: z.int().optional(),
	failedRequests: z.int().optional(),
	successfulRequests: z.int().optional(),
});
const webhooksListResultItem = z.object({
	webhookId: z.int(),
	messages: z.array(z.string()).optional(),
	counts: webhooksListResultItemCounts.optional(),
});
export const printnodeEndpointInputSchemas = {
	'account.me': z.strictObject({}),
	'computers.list': z.strictObject({
		limit: z.int().min(1).optional(),
		after: z.int().min(0).optional(),
		dir: z.enum(['asc', 'desc']).optional(),
	}),
	'computers.get': z.strictObject({ computerId: z.int().min(1) }),
	'computers.delete': z.strictObject({ computerId: z.int().min(1) }),
	'printers.list': z.strictObject({
		limit: z.int().min(1).optional(),
		after: z.int().min(0).optional(),
		dir: z.enum(['asc', 'desc']).optional(),
	}),
	'printers.get': z.strictObject({ printerId: z.int().min(1) }),
	'printers.listForComputer': z.strictObject({
		computerId: z.int().min(1),
		limit: z.int().min(1).optional(),
		after: z.int().min(0).optional(),
		dir: z.enum(['asc', 'desc']).optional(),
	}),
	'printers.getForComputer': z.strictObject({
		computerId: z.int().min(1),
		printerId: z.int().min(1),
	}),
	'jobs.list': z.strictObject({
		limit: z.int().min(1).optional(),
		after: z.int().min(0).optional(),
		dir: z.enum(['asc', 'desc']).optional(),
	}),
	'jobs.create': z.strictObject({
		body: jobsCreateBody,
		idempotencyKey: z
			.string()
			.regex(/^[!-~]{1,200}$/)
			.optional(),
	}),
	'jobs.get': z.strictObject({ jobId: z.int().min(1) }),
	'jobs.cancel': z.strictObject({ jobId: z.int().min(1) }),
	'jobs.listForPrinter': z.strictObject({
		printerId: z.int().min(1),
		limit: z.int().min(1).optional(),
		after: z.int().min(0).optional(),
		dir: z.enum(['asc', 'desc']).optional(),
	}),
	'jobs.getForPrinter': z.strictObject({
		printerId: z.int().min(1),
		jobId: z.int().min(1),
	}),
	'jobs.cancelForPrinter': z.strictObject({
		printerId: z.int().min(1),
		jobId: z.int().min(1),
	}),
	'jobs.states': z.strictObject({
		limit: z.int().min(1).optional(),
		after: z.int().min(0).optional(),
		dir: z.enum(['asc', 'desc']).optional(),
	}),
	'jobs.getStates': z.strictObject({ jobId: z.int().min(1) }),
	'scales.list': z.strictObject({ computerId: z.int().min(1) }),
	'scales.byName': z.strictObject({
		computerId: z.int().min(1),
		deviceName: z.string().min(1),
	}),
	'scales.get': z.strictObject({
		computerId: z.int().min(1),
		deviceName: z.string().min(1),
		deviceNum: z.int().min(0),
	}),
	'webhooks.list': z.strictObject({}),
	'webhooks.delete': z.strictObject({ webhookId: z.int().min(1) }),
};
export const printnodeEndpointOutputSchemas = {
	'account.me': accountMeResult,
	'computers.list': z.array(computersListResultItem),
	'computers.get': z.array(computersListResultItem),
	'computers.delete': z.array(z.int()),
	'printers.list': z.array(printersListResultItem),
	'printers.get': z.array(printersListResultItem),
	'printers.listForComputer': z.array(printersListResultItem),
	'printers.getForComputer': z.array(printersListResultItem),
	'jobs.list': z.array(jobsListResultItem),
	'jobs.create': z.int(),
	'jobs.get': z.array(jobsListResultItem),
	'jobs.cancel': z.array(z.int()),
	'jobs.listForPrinter': z.array(jobsListResultItem),
	'jobs.getForPrinter': z.array(jobsListResultItem),
	'jobs.cancelForPrinter': z.array(z.int()),
	'jobs.states': z.array(z.array(jobsStatesResultItemItem)),
	'jobs.getStates': z.array(z.array(jobsStatesResultItemItem)),
	'scales.list': z.array(scalesListResultItem),
	'scales.byName': z.array(scalesListResultItem),
	'scales.get': scalesListResultItem,
	'webhooks.list': z.array(webhooksListResultItem),
	'webhooks.delete': z.array(webhooksListResultItem),
};
