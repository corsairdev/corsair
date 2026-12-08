export const jobberGraphqlOperations = {
	'/account': {
		field: 'account',
		query: 'query Account { account { id name createdAt } }',
		collection: false,
		mutation: false,
	},
	'/client': {
		field: 'client',
		query:
			'query Client($id: EncodedId!) { client(id: $id) { id name firstName lastName companyName isCompany isArchived } }',
		collection: false,
		mutation: false,
	},
	'/clients': {
		field: 'clients',
		query:
			'query Clients($searchTerm: String, $after: String, $before: String, $first: Int, $last: Int) { clients(searchTerm: $searchTerm, after: $after, before: $before, first: $first, last: $last) { nodes { id name firstName lastName companyName isCompany isArchived } pageInfo { endCursor startCursor hasNextPage hasPreviousPage } totalCount } }',
		collection: true,
		mutation: false,
	},
	'/invoice': {
		field: 'invoice',
		query:
			'query Invoice($id: EncodedId!) { invoice(id: $id) { id invoiceNumber invoiceStatus subject dueDate createdAt } }',
		collection: false,
		mutation: false,
	},
	'/invoices': {
		field: 'invoices',
		query:
			'query Invoices($searchTerm: String, $after: String, $before: String, $first: Int, $last: Int) { invoices(searchTerm: $searchTerm, after: $after, before: $before, first: $first, last: $last) { nodes { id invoiceNumber invoiceStatus subject dueDate createdAt } pageInfo { endCursor startCursor hasNextPage hasPreviousPage } totalCount } }',
		collection: true,
		mutation: false,
	},
	'/job': {
		field: 'job',
		query:
			'query Job($id: EncodedId!) { job(id: $id) { id jobNumber jobStatus title startAt endAt } }',
		collection: false,
		mutation: false,
	},
	'/jobs': {
		field: 'jobs',
		query:
			'query Jobs($searchTerm: String, $after: String, $before: String, $first: Int, $last: Int) { jobs(searchTerm: $searchTerm, after: $after, before: $before, first: $first, last: $last) { nodes { id jobNumber jobStatus title startAt endAt } pageInfo { endCursor startCursor hasNextPage hasPreviousPage } totalCount } }',
		collection: true,
		mutation: false,
	},
	'/property': {
		field: 'property',
		query:
			'query Property($id: EncodedId!) { property(id: $id) { id street city province postalCode country } }',
		collection: false,
		mutation: false,
	},
	'/properties': {
		field: 'properties',
		query:
			'query Properties($searchTerm: String, $after: String, $before: String, $first: Int, $last: Int) { properties(searchTerm: $searchTerm, after: $after, before: $before, first: $first, last: $last) { nodes { id street city province postalCode country } pageInfo { endCursor startCursor hasNextPage hasPreviousPage } totalCount } }',
		collection: true,
		mutation: false,
	},
	'/quote': {
		field: 'quote',
		query:
			'query Quote($id: EncodedId!) { quote(id: $id) { id quoteNumber quoteStatus title createdAt } }',
		collection: false,
		mutation: false,
	},
	'/quotes': {
		field: 'quotes',
		query:
			'query Quotes($searchTerm: String, $after: String, $before: String, $first: Int, $last: Int) { quotes(searchTerm: $searchTerm, after: $after, before: $before, first: $first, last: $last) { nodes { id quoteNumber quoteStatus title createdAt } pageInfo { endCursor startCursor hasNextPage hasPreviousPage } totalCount } }',
		collection: true,
		mutation: false,
	},
	'/request': {
		field: 'request',
		query:
			'query Request($id: EncodedId!) { request(id: $id) { id requestStatus title createdAt } }',
		collection: false,
		mutation: false,
	},
	'/requests': {
		field: 'requests',
		query:
			'query Requests($searchTerm: String, $after: String, $before: String, $first: Int, $last: Int) { requests(searchTerm: $searchTerm, after: $after, before: $before, first: $first, last: $last) { nodes { id requestStatus title createdAt } pageInfo { endCursor startCursor hasNextPage hasPreviousPage } totalCount } }',
		collection: true,
		mutation: false,
	},
	'/user': {
		field: 'user',
		query:
			'query User($id: EncodedId) { user(id: $id) { id name { full } status } }',
		collection: false,
		mutation: false,
	},
	'/users': {
		field: 'users',
		query:
			'query Users($after: String, $before: String, $first: Int, $last: Int) { users(after: $after, before: $before, first: $first, last: $last) { nodes { id name { full } status } pageInfo { endCursor startCursor hasNextPage hasPreviousPage } totalCount } }',
		collection: true,
		mutation: false,
	},
	'/visit': {
		field: 'visit',
		query:
			'query Visit($id: EncodedId!) { visit(id: $id) { id title startAt endAt isComplete } }',
		collection: false,
		mutation: false,
	},
	'/visits': {
		field: 'visits',
		query:
			'query Visits($after: String, $before: String, $first: Int, $last: Int) { visits(after: $after, before: $before, first: $first, last: $last) { nodes { id title startAt endAt isComplete } pageInfo { endCursor startCursor hasNextPage hasPreviousPage } totalCount } }',
		collection: true,
		mutation: false,
	},
	'/productOrService': {
		field: 'productOrService',
		query:
			'query ProductOrService($id: EncodedId!) { productOrService(id: $id) { id name description } }',
		collection: false,
		mutation: false,
	},
	'/clientArchive': {
		field: 'clientArchive',
		query:
			'mutation ClientArchive($clientId: EncodedId!) { clientArchive(clientId: $clientId) { client { id name firstName lastName companyName isCompany isArchived } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/clientCreate': {
		field: 'clientCreate',
		query:
			'mutation ClientCreate($input: ClientCreateInput!) { clientCreate(input: $input) { client { id name firstName lastName companyName isCompany isArchived } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/clientEdit': {
		field: 'clientEdit',
		query:
			'mutation ClientEdit($clientId: EncodedId!, $input: ClientEditInput!) { clientEdit(clientId: $clientId, input: $input) { client { id name firstName lastName companyName isCompany isArchived } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/invoiceCreate': {
		field: 'invoiceCreate',
		query:
			'mutation InvoiceCreate($input: InvoiceCreateInput!) { invoiceCreate(input: $input) { invoice { id invoiceNumber invoiceStatus subject dueDate createdAt } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/invoiceDelete': {
		field: 'invoiceDelete',
		query:
			'mutation InvoiceDelete($invoiceId: EncodedId!) { invoiceDelete(invoiceId: $invoiceId) { deletedInvoice { id invoiceNumber invoiceStatus subject dueDate createdAt } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/invoiceEdit': {
		field: 'invoiceEdit',
		query:
			'mutation InvoiceEdit($invoiceId: EncodedId!, $input: InvoiceEditInput!) { invoiceEdit(invoiceId: $invoiceId, input: $input) { invoice { id invoiceNumber invoiceStatus subject dueDate createdAt } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/jobCreate': {
		field: 'jobCreate',
		query:
			'mutation JobCreate($input: JobCreateAttributes!) { jobCreate(input: $input) { job { id jobNumber jobStatus title startAt endAt } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/jobDelete': {
		field: 'jobDelete',
		query:
			'mutation JobDelete($jobIds: [EncodedId!]!) { jobDelete(jobIds: $jobIds) { deletedJobs { id jobNumber jobStatus title startAt endAt } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/jobEdit': {
		field: 'jobEdit',
		query:
			'mutation JobEdit($jobId: EncodedId!, $input: JobEditInput!) { jobEdit(jobId: $jobId, input: $input) { job { id jobNumber jobStatus title startAt endAt } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/propertyCreate': {
		field: 'propertyCreate',
		query:
			'mutation PropertyCreate($clientId: EncodedId!, $input: PropertyCreateInput!) { propertyCreate(clientId: $clientId, input: $input) { properties { id street city province postalCode country } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/propertyDelete': {
		field: 'propertyDelete',
		query:
			'mutation PropertyDelete($propertyId: EncodedId!) { propertyDelete(propertyId: $propertyId) { deletedProperty { id street city province postalCode country } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/propertyEdit': {
		field: 'propertyEdit',
		query:
			'mutation PropertyEdit($propertyId: EncodedId!, $input: PropertyEditInput!) { propertyEdit(propertyId: $propertyId, input: $input) { property { id street city province postalCode country } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/quoteArchive': {
		field: 'quoteArchive',
		query:
			'mutation QuoteArchive($id: EncodedId!) { quoteArchive(id: $id) { quote { id quoteNumber quoteStatus title createdAt } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/quoteCreate': {
		field: 'quoteCreate',
		query:
			'mutation QuoteCreate($attributes: QuoteCreateAttributes!) { quoteCreate(attributes: $attributes) { quote { id quoteNumber quoteStatus title createdAt } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/quoteDelete': {
		field: 'quoteDelete',
		query:
			'mutation QuoteDelete($quoteId: EncodedId!) { quoteDelete(quoteId: $quoteId) { deletedQuote { id quoteNumber quoteStatus title createdAt } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/quoteEdit': {
		field: 'quoteEdit',
		query:
			'mutation QuoteEdit($quoteId: EncodedId!, $attributes: QuoteEditAttributes!) { quoteEdit(quoteId: $quoteId, attributes: $attributes) { quote { id quoteNumber quoteStatus title createdAt } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/requestCreate': {
		field: 'requestCreate',
		query:
			'mutation RequestCreate($input: RequestCreateInput!) { requestCreate(input: $input) { request { id requestStatus title createdAt } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/requestDelete': {
		field: 'requestDelete',
		query:
			'mutation RequestDelete($requestId: EncodedId!) { requestDelete(requestId: $requestId) { deletedRequest { id requestStatus title createdAt } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
	'/requestEdit': {
		field: 'requestEdit',
		query:
			'mutation RequestEdit($requestId: EncodedId!, $input: RequestEditInput!) { requestEdit(requestId: $requestId, input: $input) { request { id requestStatus title createdAt } userErrors { message path } } }',
		collection: false,
		mutation: true,
	},
} as const;
