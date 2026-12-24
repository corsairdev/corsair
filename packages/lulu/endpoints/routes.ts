// Lulu Print API v1, https://api.lulu.com/api-docs/openapi-specs/openapi_public.yml
const listFilters = {
	page: 'page',
	page_size: 'page_size',
	created_after: 'created_after',
	created_before: 'created_before',
	modified_after: 'modified_after',
	modified_before: 'modified_before',
	status: 'status',
	id: 'id',
	ordering: 'ordering',
} as const;

export const routes = {
	'printJobs.list': {
		method: 'GET',
		path: '/print-jobs/',
		params: {
			...listFilters,
			order_id: 'order_id',
			exclude_line_items: 'exclude_line_items',
			search: 'search',
		},
		riskLevel: 'read',
		description:
			'List print jobs. Filter by status, date or order, or search IDs, titles, tracking IDs and shipping addresses.',
	},
	'printJobs.get': {
		method: 'GET',
		path: '/print-jobs/{id}/',
		params: { id: 'id' },
		riskLevel: 'read',
		description:
			'Get a print job with its books, costs, estimated dates, shipping address, status and tracking links.',
	},
	'printJobs.getStatus': {
		method: 'GET',
		path: '/print-jobs/{id}/status/',
		params: { id: 'id' },
		riskLevel: 'read',
		description:
			'Get the current status of a print job: why it was rejected, or the tracking links once it ships.',
	},
	'printJobs.getCosts': {
		method: 'GET',
		path: '/print-jobs/{id}/costs/',
		params: { id: 'id' },
		riskLevel: 'read',
		description:
			'Get the costs of a print job: books, discounts, shipping, fees and tax.',
	},
	'printJobs.getStatistics': {
		method: 'GET',
		path: '/print-jobs/statistics/',
		params: listFilters,
		riskLevel: 'read',
		description: 'Count print jobs in each status.',
	},
	'printJobs.calculateCost': {
		method: 'POST',
		path: '/print-job-cost-calculations/',
		params: {},
		riskLevel: 'read',
		description:
			'Price books, shipping, fees and tax for an address without creating a print job.',
	},
	'printJobs.create': {
		method: 'POST',
		path: '/print-jobs/',
		params: {},
		riskLevel: 'destructive',
		description:
			'Order printed books and ship them to an address. If the Lulu account has a card on file, Lulu charges it and starts printing after production_delay (60 minutes unless set). Without a card, the job waits as UNPAID until someone pays in the Lulu developer portal. Lulu checks the files and shipping level after it accepts the call, so read printJobs.getStatus a few seconds later: REJECTED comes with the reason. To reorder a book, pass the printable_id of an earlier line item instead of files.',
	},
	'printJobs.cancel': {
		method: 'PUT',
		path: '/print-jobs/{id}/status/',
		params: { id: 'id' },
		body: { name: 'CANCELED' },
		riskLevel: 'destructive',
		description:
			'Cancel a print job for good. It works while the job is unpaid or still in its production delay, not once production has started.',
	},
	'shipping.listOptions': {
		method: 'POST',
		path: '/shipping-options/',
		params: {},
		riskLevel: 'read',
		description:
			'List the shipping levels available for a basket and an address, with cost and estimated delivery dates.',
	},
	'files.validateInterior': {
		method: 'POST',
		path: '/validate-interior/',
		params: {},
		riskLevel: 'read',
		description:
			'Start checking an interior PDF without ordering anything. The check runs in the background: read the result with files.getInteriorValidation. Lulu allows 3 of these a minute.',
	},
	'files.getInteriorValidation': {
		method: 'GET',
		path: '/validate-interior/{id}/',
		params: { id: 'id' },
		riskLevel: 'read',
		description:
			'Get the result of an interior check: page count, errors and the book formats the file fits. VALIDATED, NORMALIZED and ERROR are final.',
	},
	'files.calculateCoverDimensions': {
		method: 'POST',
		path: '/cover-dimensions/',
		params: {},
		riskLevel: 'read',
		description:
			'Calculate the full cover size (back, spine and front) for a book format and page count.',
	},
	'files.validateCover': {
		method: 'POST',
		path: '/validate-cover/',
		params: {},
		riskLevel: 'read',
		description:
			'Start checking a cover PDF against a book format and page count without ordering anything. The check runs in the background: read the result with files.getCoverValidation. Lulu allows 6 of these a minute.',
	},
	'files.getCoverValidation': {
		method: 'GET',
		path: '/validate-cover/{id}/',
		params: { id: 'id' },
		riskLevel: 'read',
		description:
			'Get the result of a cover check and any errors. NORMALIZED and ERROR are final.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/webhooks/',
		params: { page: 'page', page_size: 'page_size' },
		riskLevel: 'read',
		description: 'List the webhooks of the Lulu account.',
	},
	'webhooks.get': {
		method: 'GET',
		path: '/webhooks/{id}/',
		params: { id: 'id' },
		riskLevel: 'read',
		description:
			'Get a webhook, including whether Lulu has switched it off after failed deliveries.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/webhooks/',
		params: {},
		riskLevel: 'destructive',
		description:
			'Send print job updates to a URL. Each update carries the whole print job, including the shipping address.',
	},
	'webhooks.update': {
		method: 'PATCH',
		path: '/webhooks/{id}/',
		params: { id: 'id' },
		riskLevel: 'destructive',
		description:
			'Change the URL or topics of a webhook, or switch it on or off.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/webhooks/{id}/',
		params: { id: 'id' },
		riskLevel: 'destructive',
		description: 'Delete a webhook for good.',
	},
	'webhooks.sendTest': {
		method: 'POST',
		path: '/webhooks/{id}/test-submission/{topic}/',
		params: { id: 'id', topic: 'topic' },
		riskLevel: 'destructive',
		description: 'Send a made-up print job update to the URL of a webhook.',
	},
	'webhooks.listSubmissions': {
		method: 'GET',
		path: '/webhook-submissions/',
		params: {
			page: 'page',
			page_size: 'page_size',
			created_after: 'created_after',
			created_before: 'created_before',
			is_success: 'is_success',
			response_code: 'response_code',
			webhook_id: 'webhook_id',
		},
		riskLevel: 'read',
		description:
			'List webhook deliveries of the last 30 days with their payload, response code and number of attempts.',
	},
} as const satisfies Record<
	string,
	{
		method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
		path: string;
		params: Record<string, string>;
		body?: Record<string, string>;
		riskLevel: 'read' | 'write' | 'destructive';
		description: string;
	}
>;

export type RouteId = keyof typeof routes;
