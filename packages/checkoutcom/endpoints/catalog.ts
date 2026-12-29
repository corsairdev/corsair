// One entry per operation in checkoutcom-manifest.json (Checkout.com's OpenAPI spec). Risk levels
// follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { checkoutComSchemaEntry } from './openapi-schema';
import { createCheckoutComOperation as op } from './operations';

export const checkoutComEndpointsNested = {
	bacs: {
		sendPreNotification: op('bacs.sendPreNotification'),
	},
	balances: {
		get: op('balances.get'),
		getTopUpInstructions: op('balances.getTopUpInstructions'),
	},
	cardMetadata: {
		get: op('cardMetadata.get'),
	},
	complianceRequests: {
		get: op('complianceRequests.get'),
		respond: op('complianceRequests.respond'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		update: op('customers.update'),
	},
	disputes: {
		accept: op('disputes.accept'),
		get: op('disputes.get'),
		getSchemeFiles: op('disputes.getSchemeFiles'),
		getSubmittedArbitrationEvidence: op(
			'disputes.getSubmittedArbitrationEvidence',
		),
		getSubmittedEvidence: op('disputes.getSubmittedEvidence'),
		list: op('disputes.list'),
		provideEvidence: op('disputes.provideEvidence'),
	},
	files: {
		get: op('files.get'),
	},
	financialActions: {
		list: op('financialActions.list'),
	},
	forward: {
		get: op('forward.get'),
		send: op('forward.send'),
	},
	hostedPayments: {
		create: op('hostedPayments.create'),
		get: op('hostedPayments.get'),
	},
	instruments: {
		create: op('instruments.create'),
		delete: op('instruments.delete'),
		get: op('instruments.get'),
		update: op('instruments.update'),
	},
	paymentContexts: {
		create: op('paymentContexts.create'),
		get: op('paymentContexts.get'),
	},
	paymentLinks: {
		create: op('paymentLinks.create'),
		get: op('paymentLinks.get'),
	},
	paymentMethods: {
		list: op('paymentMethods.list'),
	},
	paymentSessions: {
		create: op('paymentSessions.create'),
		createWithPayment: op('paymentSessions.createWithPayment'),
		submit: op('paymentSessions.submit'),
	},
	paymentSetups: {
		confirm: op('paymentSetups.confirm'),
		create: op('paymentSetups.create'),
		get: op('paymentSetups.get'),
		update: op('paymentSetups.update'),
	},
	payments: {
		cancelScheduledRetry: op('payments.cancelScheduledRetry'),
		capture: op('payments.capture'),
		get: op('payments.get'),
		incrementAuthorization: op('payments.incrementAuthorization'),
		list: op('payments.list'),
		listActions: op('payments.listActions'),
		refund: op('payments.refund'),
		request: op('payments.request'),
		reverse: op('payments.reverse'),
		search: op('payments.search'),
		void: op('payments.void'),
	},
	reports: {
		get: op('reports.get'),
		getFile: op('reports.getFile'),
		list: op('reports.list'),
	},
	secrets: {
		create: op('secrets.create'),
		delete: op('secrets.delete'),
		list: op('secrets.list'),
		update: op('secrets.update'),
	},
	subEntities: {
		addPaymentInstrument: op('subEntities.addPaymentInstrument'),
		addReserveRule: op('subEntities.addReserveRule'),
		createFileUpload: op('subEntities.createFileUpload'),
		getBusinessDetails: op('subEntities.getBusinessDetails'),
		getFile: op('subEntities.getFile'),
		getPaymentInstrument: op('subEntities.getPaymentInstrument'),
		getPayoutSchedule: op('subEntities.getPayoutSchedule'),
		getRepresentatives: op('subEntities.getRepresentatives'),
		getRequirement: op('subEntities.getRequirement'),
		getReserveRule: op('subEntities.getReserveRule'),
		listMembers: op('subEntities.listMembers'),
		listPaymentInstruments: op('subEntities.listPaymentInstruments'),
		listRequirements: op('subEntities.listRequirements'),
		listReserveRules: op('subEntities.listReserveRules'),
		reinviteMember: op('subEntities.reinviteMember'),
		resolveRequirement: op('subEntities.resolveRequirement'),
		updateBusinessDetails: op('subEntities.updateBusinessDetails'),
		updatePaymentInstrument: op('subEntities.updatePaymentInstrument'),
		updatePayoutSchedule: op('subEntities.updatePayoutSchedule'),
		updateRepresentatives: op('subEntities.updateRepresentatives'),
		updateReserveRule: op('subEntities.updateReserveRule'),
	},
	tokens: {
		getMetadata: op('tokens.getMetadata'),
	},
	transfers: {
		create: op('transfers.create'),
		get: op('transfers.get'),
	},
	workflowEvents: {
		get: op('workflowEvents.get'),
		listActionInvocations: op('workflowEvents.listActionInvocations'),
		listForSubject: op('workflowEvents.listForSubject'),
		reflow: op('workflowEvents.reflow'),
		reflowEvent: op('workflowEvents.reflowEvent'),
		reflowEventForWorkflow: op('workflowEvents.reflowEventForWorkflow'),
		reflowSubject: op('workflowEvents.reflowSubject'),
		reflowSubjectForWorkflow: op('workflowEvents.reflowSubjectForWorkflow'),
	},
	workflows: {
		addAction: op('workflows.addAction'),
		addCondition: op('workflows.addCondition'),
		create: op('workflows.create'),
		delete: op('workflows.delete'),
		get: op('workflows.get'),
		list: op('workflows.list'),
		listEventTypes: op('workflows.listEventTypes'),
		removeAction: op('workflows.removeAction'),
		removeCondition: op('workflows.removeCondition'),
		update: op('workflows.update'),
		updateAction: op('workflows.updateAction'),
		updateCondition: op('workflows.updateCondition'),
	},
} as const;

export const checkoutComEndpointSchemas = {
	'bacs.sendPreNotification': checkoutComSchemaEntry(
		'bacs.sendPreNotification',
	),
	'balances.get': checkoutComSchemaEntry('balances.get'),
	'balances.getTopUpInstructions': checkoutComSchemaEntry(
		'balances.getTopUpInstructions',
	),
	'cardMetadata.get': checkoutComSchemaEntry('cardMetadata.get'),
	'complianceRequests.get': checkoutComSchemaEntry('complianceRequests.get'),
	'complianceRequests.respond': checkoutComSchemaEntry(
		'complianceRequests.respond',
	),
	'customers.create': checkoutComSchemaEntry('customers.create'),
	'customers.delete': checkoutComSchemaEntry('customers.delete'),
	'customers.get': checkoutComSchemaEntry('customers.get'),
	'customers.update': checkoutComSchemaEntry('customers.update'),
	'disputes.accept': checkoutComSchemaEntry('disputes.accept'),
	'disputes.get': checkoutComSchemaEntry('disputes.get'),
	'disputes.getSchemeFiles': checkoutComSchemaEntry('disputes.getSchemeFiles'),
	'disputes.getSubmittedArbitrationEvidence': checkoutComSchemaEntry(
		'disputes.getSubmittedArbitrationEvidence',
	),
	'disputes.getSubmittedEvidence': checkoutComSchemaEntry(
		'disputes.getSubmittedEvidence',
	),
	'disputes.list': checkoutComSchemaEntry('disputes.list'),
	'disputes.provideEvidence': checkoutComSchemaEntry(
		'disputes.provideEvidence',
	),
	'files.get': checkoutComSchemaEntry('files.get'),
	'financialActions.list': checkoutComSchemaEntry('financialActions.list'),
	'forward.get': checkoutComSchemaEntry('forward.get'),
	'forward.send': checkoutComSchemaEntry('forward.send'),
	'hostedPayments.create': checkoutComSchemaEntry('hostedPayments.create'),
	'hostedPayments.get': checkoutComSchemaEntry('hostedPayments.get'),
	'instruments.create': checkoutComSchemaEntry('instruments.create'),
	'instruments.delete': checkoutComSchemaEntry('instruments.delete'),
	'instruments.get': checkoutComSchemaEntry('instruments.get'),
	'instruments.update': checkoutComSchemaEntry('instruments.update'),
	'paymentContexts.create': checkoutComSchemaEntry('paymentContexts.create'),
	'paymentContexts.get': checkoutComSchemaEntry('paymentContexts.get'),
	'paymentLinks.create': checkoutComSchemaEntry('paymentLinks.create'),
	'paymentLinks.get': checkoutComSchemaEntry('paymentLinks.get'),
	'paymentMethods.list': checkoutComSchemaEntry('paymentMethods.list'),
	'paymentSessions.create': checkoutComSchemaEntry('paymentSessions.create'),
	'paymentSessions.createWithPayment': checkoutComSchemaEntry(
		'paymentSessions.createWithPayment',
	),
	'paymentSessions.submit': checkoutComSchemaEntry('paymentSessions.submit'),
	'paymentSetups.confirm': checkoutComSchemaEntry('paymentSetups.confirm'),
	'paymentSetups.create': checkoutComSchemaEntry('paymentSetups.create'),
	'paymentSetups.get': checkoutComSchemaEntry('paymentSetups.get'),
	'paymentSetups.update': checkoutComSchemaEntry('paymentSetups.update'),
	'payments.cancelScheduledRetry': checkoutComSchemaEntry(
		'payments.cancelScheduledRetry',
	),
	'payments.capture': checkoutComSchemaEntry('payments.capture'),
	'payments.get': checkoutComSchemaEntry('payments.get'),
	'payments.incrementAuthorization': checkoutComSchemaEntry(
		'payments.incrementAuthorization',
	),
	'payments.list': checkoutComSchemaEntry('payments.list'),
	'payments.listActions': checkoutComSchemaEntry('payments.listActions'),
	'payments.refund': checkoutComSchemaEntry('payments.refund'),
	'payments.request': checkoutComSchemaEntry('payments.request'),
	'payments.reverse': checkoutComSchemaEntry('payments.reverse'),
	'payments.search': checkoutComSchemaEntry('payments.search'),
	'payments.void': checkoutComSchemaEntry('payments.void'),
	'reports.get': checkoutComSchemaEntry('reports.get'),
	'reports.getFile': checkoutComSchemaEntry('reports.getFile'),
	'reports.list': checkoutComSchemaEntry('reports.list'),
	'secrets.create': checkoutComSchemaEntry('secrets.create'),
	'secrets.delete': checkoutComSchemaEntry('secrets.delete'),
	'secrets.list': checkoutComSchemaEntry('secrets.list'),
	'secrets.update': checkoutComSchemaEntry('secrets.update'),
	'subEntities.addPaymentInstrument': checkoutComSchemaEntry(
		'subEntities.addPaymentInstrument',
	),
	'subEntities.addReserveRule': checkoutComSchemaEntry(
		'subEntities.addReserveRule',
	),
	'subEntities.createFileUpload': checkoutComSchemaEntry(
		'subEntities.createFileUpload',
	),
	'subEntities.getBusinessDetails': checkoutComSchemaEntry(
		'subEntities.getBusinessDetails',
	),
	'subEntities.getFile': checkoutComSchemaEntry('subEntities.getFile'),
	'subEntities.getPaymentInstrument': checkoutComSchemaEntry(
		'subEntities.getPaymentInstrument',
	),
	'subEntities.getPayoutSchedule': checkoutComSchemaEntry(
		'subEntities.getPayoutSchedule',
	),
	'subEntities.getRepresentatives': checkoutComSchemaEntry(
		'subEntities.getRepresentatives',
	),
	'subEntities.getRequirement': checkoutComSchemaEntry(
		'subEntities.getRequirement',
	),
	'subEntities.getReserveRule': checkoutComSchemaEntry(
		'subEntities.getReserveRule',
	),
	'subEntities.listMembers': checkoutComSchemaEntry('subEntities.listMembers'),
	'subEntities.listPaymentInstruments': checkoutComSchemaEntry(
		'subEntities.listPaymentInstruments',
	),
	'subEntities.listRequirements': checkoutComSchemaEntry(
		'subEntities.listRequirements',
	),
	'subEntities.listReserveRules': checkoutComSchemaEntry(
		'subEntities.listReserveRules',
	),
	'subEntities.reinviteMember': checkoutComSchemaEntry(
		'subEntities.reinviteMember',
	),
	'subEntities.resolveRequirement': checkoutComSchemaEntry(
		'subEntities.resolveRequirement',
	),
	'subEntities.updateBusinessDetails': checkoutComSchemaEntry(
		'subEntities.updateBusinessDetails',
	),
	'subEntities.updatePaymentInstrument': checkoutComSchemaEntry(
		'subEntities.updatePaymentInstrument',
	),
	'subEntities.updatePayoutSchedule': checkoutComSchemaEntry(
		'subEntities.updatePayoutSchedule',
	),
	'subEntities.updateRepresentatives': checkoutComSchemaEntry(
		'subEntities.updateRepresentatives',
	),
	'subEntities.updateReserveRule': checkoutComSchemaEntry(
		'subEntities.updateReserveRule',
	),
	'tokens.getMetadata': checkoutComSchemaEntry('tokens.getMetadata'),
	'transfers.create': checkoutComSchemaEntry('transfers.create'),
	'transfers.get': checkoutComSchemaEntry('transfers.get'),
	'workflowEvents.get': checkoutComSchemaEntry('workflowEvents.get'),
	'workflowEvents.listActionInvocations': checkoutComSchemaEntry(
		'workflowEvents.listActionInvocations',
	),
	'workflowEvents.listForSubject': checkoutComSchemaEntry(
		'workflowEvents.listForSubject',
	),
	'workflowEvents.reflow': checkoutComSchemaEntry('workflowEvents.reflow'),
	'workflowEvents.reflowEvent': checkoutComSchemaEntry(
		'workflowEvents.reflowEvent',
	),
	'workflowEvents.reflowEventForWorkflow': checkoutComSchemaEntry(
		'workflowEvents.reflowEventForWorkflow',
	),
	'workflowEvents.reflowSubject': checkoutComSchemaEntry(
		'workflowEvents.reflowSubject',
	),
	'workflowEvents.reflowSubjectForWorkflow': checkoutComSchemaEntry(
		'workflowEvents.reflowSubjectForWorkflow',
	),
	'workflows.addAction': checkoutComSchemaEntry('workflows.addAction'),
	'workflows.addCondition': checkoutComSchemaEntry('workflows.addCondition'),
	'workflows.create': checkoutComSchemaEntry('workflows.create'),
	'workflows.delete': checkoutComSchemaEntry('workflows.delete'),
	'workflows.get': checkoutComSchemaEntry('workflows.get'),
	'workflows.list': checkoutComSchemaEntry('workflows.list'),
	'workflows.listEventTypes': checkoutComSchemaEntry(
		'workflows.listEventTypes',
	),
	'workflows.removeAction': checkoutComSchemaEntry('workflows.removeAction'),
	'workflows.removeCondition': checkoutComSchemaEntry(
		'workflows.removeCondition',
	),
	'workflows.update': checkoutComSchemaEntry('workflows.update'),
	'workflows.updateAction': checkoutComSchemaEntry('workflows.updateAction'),
	'workflows.updateCondition': checkoutComSchemaEntry(
		'workflows.updateCondition',
	),
} satisfies RequiredPluginEndpointSchemas<typeof checkoutComEndpointsNested>;

export const checkoutComEndpointMeta = {
	'bacs.sendPreNotification': {
		riskLevel: 'destructive',
		description:
			'Send a Bacs Direct Debit pre-notification (advance notice) to a payer ahead of collecting funds from their account. Sends the Direct Debit pre-notification to the customer.',
	},
	'balances.get': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve balances for each sub-account in an entity. *Note:* The sub-account is referred to as _currency account_ in the API.',
	},
	'balances.getTopUpInstructions': {
		riskLevel: 'read',
		description:
			"Use this endpoint to retrieve the bank details required to top up a sub-account, along with the payment reference that attributes an incoming payment to that sub-account. *Note:* The sub-account is referred to as _currency account_ in the API. Returns the bank details to send funds to, which are Checkout.com's own receiving accounts.",
	},
	'cardMetadata.get': {
		riskLevel: 'read',
		description:
			"Returns a single metadata record for the card specified by the Primary Account Number (PAN), Bank Identification Number (BIN), token, or instrument supplied. Looks up a card's scheme, type, issuer and country from a token, card number or BIN; it only reads.",
	},
	'complianceRequests.get': {
		riskLevel: 'read',
		description: 'Retrieve an existing compliance request by payment ID.',
	},
	'complianceRequests.respond': {
		riskLevel: 'write',
		description: 'Submit a response to a compliance request.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			"Store a customer's details in a customer object to reuse in future payments. When creating a customer, you can link payment instruments – the customer `id` returned can be passed as a source when making a payment. NOTE: Specify a `default` instrument, otherwise the `instruments` array will not be saved on creation.",
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a customer and all of their linked payment instruments.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Returns the details of a customer and their payment instruments.',
	},
	'customers.update': {
		riskLevel: 'write',
		description:
			'Update the details of a customer and link payment instruments to them.',
	},
	'disputes.accept': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"If a dispute is legitimate, you can choose to accept it. This will close it for you and remove it from your list of open disputes. There are no further financial implications. Accepts a dispute: the disputed amount goes back to the cardholder and can't be contested again.",
	},
	'disputes.get': {
		riskLevel: 'read',
		description:
			'Returns all the details of a dispute using the dispute identifier.',
	},
	'disputes.getSchemeFiles': {
		riskLevel: 'read',
		description:
			'Returns all of the scheme files of a dispute using the dispute identifier. Currently available only for VISA disputes.',
	},
	'disputes.getSubmittedArbitrationEvidence': {
		riskLevel: 'read',
		description:
			"Retrieves the unique identifier of the PDF file containing all of the evidence submitted to escalate the dispute to arbitration. To retrieve the file's download link, call the `GET /files/{file_id}` [endpoint](https://api-reference.checkout.com/#operation/getFileInformation) with the returned file ID.",
	},
	'disputes.getSubmittedEvidence': {
		riskLevel: 'read',
		description:
			"Retrieves the unique identifier of the PDF file containing all the evidence submitted to represent the dispute case. To retrieve the file's download link, call the `GET /files/{file_id}` [endpoint](https://api-reference.checkout.com/#operation/getFileInformation) with the returned file ID. Evidence submitted before February 2024 cannot be retrieved using this endpoint.",
	},
	'disputes.list': {
		riskLevel: 'read',
		description:
			"Returns a list of all disputes against your business. The results will be returned in reverse chronological order, showing the last modified dispute (for example, where you've recently added a piece of evidence) first. You can use the optional parameters below to skip or limit results.",
	},
	'disputes.provideEvidence': {
		riskLevel: 'write',
		description:
			'Adds supporting evidence to a dispute. Before using this endpoint, you first need to upload your files using the file uploader. You will receive a file id (prefixed by `file_`) which you can then use in your request. Note that this only attaches the evidence to the dispute, it does not send it to us. Once ready, you will need to submit it. You must provide at least one evidence type in the body of your request. Saves evidence on a dispute; it is not sent to the scheme until the dispute is submitted.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			'Retrieve information about a file that was previously uploaded.',
	},
	'financialActions.list': {
		riskLevel: 'read',
		description: 'Returns the list of financial actions and their details.',
	},
	'forward.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a successfully forwarded API request. The details can be retrieved for up to 14 days after the request was initiated.',
	},
	'forward.send': {
		riskLevel: 'destructive',
		description:
			"Forwards an API request to a third-party endpoint. For example, you can forward payment credentials you've stored in our Vault to a third-party payment processor. Sends an HTTP request to a third-party endpoint with the card details Checkout.com holds put into it (PCI vault forwarding), so the call needs approval.",
	},
	'hostedPayments.create': {
		riskLevel: 'destructive',
		description:
			'Create a Hosted Payments Page session and pass through all the payment information, like the amount, currency, country and reference. To get started with our Hosted Payments Page, contact your solutions engineer or request support. Creates a hosted payment page; a customer who opens it is charged the amount, so the call needs approval.',
	},
	'hostedPayments.get': {
		riskLevel: 'read',
		description:
			'Retrieve details about a specific Hosted Payments Page using the ID returned when it was created. In the response, you will see the status of the Hosted Payments Page. For more information, see the Hosted Payments Page documentation.',
	},
	'instruments.create': {
		riskLevel: 'destructive',
		description:
			"Create a payment instrument like card, bank, ach or sepa to use for future payments and payouts. The parameters you need to provide when creating a bank account payment instrument depend on the account's country and currency. See the payout formatting documentation, or use the `GET /validation/bank-accounts/{country}/{currency}` endpoint. Stores a reusable card or bank account for a customer from a token, so the call needs approval.",
	},
	'instruments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a payment instrument.',
	},
	'instruments.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a payment instrument.',
	},
	'instruments.update': {
		riskLevel: 'write',
		description:
			'Update the details of a payment instrument. To replace the `metadata` stored with a card or bank account payment instrument, provide the full `metadata` object. You can send a request that only contains `metadata`, without changing any card or bank account details.',
	},
	'paymentContexts.create': {
		riskLevel: 'write',
		description:
			'Send a Payment Context request. Note: Successful Payment Context requests will always return a 201 response. Effective August 2026, Payment Context is no longer supported for new integrations. New integration requests return a `405 Method Not Allowed` response. For new integrations, call the `paymentSetups.create` endpoint instead.',
	},
	'paymentContexts.get': {
		riskLevel: 'read',
		description: 'Returns all the Payment Context details.',
	},
	'paymentLinks.create': {
		riskLevel: 'destructive',
		description:
			'Create a Payment Link and pass through all the payment information, like the amount, currency, country and reference. Creates a payment link; a customer who opens it is charged the amount, so the call needs approval.',
	},
	'paymentLinks.get': {
		riskLevel: 'read',
		description:
			'Retrieve details about a specific Payment Link using its ID returned when the link was created. In the response, you will see the status of the Payment Link. For more information, see the Payment Links documentation.',
	},
	'paymentMethods.list': {
		riskLevel: 'read',
		description:
			'Beta Get a list of all available payment methods for a specific Processing Channel ID.',
	},
	'paymentSessions.create': {
		riskLevel: 'write',
		description:
			'Creates a payment session. The values you provide in the request will be used to determine the payment methods available to Flow. Some payment methods may require you to provide specific values for certain fields. Refer to our documentation for more information. You must supply the unmodified response body when you initialize Flow.',
	},
	'paymentSessions.createWithPayment': {
		riskLevel: 'destructive',
		description:
			'Create a payment session and submit a payment attempt for it. The values you provide in the request will be used to determine the payment methods available to Flow. Some payment methods may require you to provide specific values for certain fields. Refer to our documentation for more information. This request works with the advanced Flow integration, where you do not need to create a payment session for initializing Flow. You must send the unmodified response body as the response of the handleSubmit callback. Creates a Flow payment session and takes the payment in one call.',
	},
	'paymentSessions.submit': {
		riskLevel: 'destructive',
		description:
			'Submit a payment attempt for a payment session. This request works with the Flow handleSubmit callback, where you can perform a customized payment submission. You must send the unmodified response body as the response of the `handleSubmit` callback. Submits a Flow payment session with the card or wallet data the customer entered; it takes the payment.',
	},
	'paymentSetups.confirm': {
		riskLevel: 'destructive',
		description:
			'Beta Confirm a Payment Setup to begin processing the payment request with your chosen payment method. Confirms a payment setup with the chosen payment method; it takes the payment.',
	},
	'paymentSetups.create': {
		riskLevel: 'write',
		description:
			"Beta Creates a Payment Setup. To maximize the information available to the payment setup, create a Payment Setup as early as possible in the customer's journey. For example, create it the first time they land on the basket page.",
	},
	'paymentSetups.get': {
		riskLevel: 'read',
		description: 'Beta Retrieves a Payment Setup by its unique identifier.',
	},
	'paymentSetups.update': {
		riskLevel: 'write',
		description:
			"Beta Updates a Payment Setup. Update the Payment Setup whenever there are significant changes in the data relevant to the customer's transaction. For example, when the customer makes a change that impacts the total payment amount.",
	},
	'payments.cancelScheduledRetry': {
		riskLevel: 'write',
		description:
			'Cancels an upcoming retry, if there is one scheduled Cancellation requests are processed asynchronously. You can use workflows to be notified if the cancellation is successful.',
	},
	'payments.capture': {
		riskLevel: 'destructive',
		description:
			"Captures a payment if supported by the payment method. For card payments, capture requests are processed asynchronously. You can use workflows to be notified if the capture is successful. Captures an authorized payment, all of it or `amount`, so the customer is charged. Amounts are in the currency's minor unit (`6540` is 65.40 USD; zero-decimal currencies such as JPY use whole units).",
	},
	'payments.get': {
		riskLevel: 'read',
		description:
			'Returns the details of the payment with the specified identifier string. If the payment method requires a redirection to a third party (e.g., 3D Secure), the redirect URL back to your site will include a `cko-session-id` query parameter containing a payment session ID that can be used to obtain the details of the payment, for example: https://example.com/success?cko-session-id=sid_ubfj2q76miwundwlk72vxt2i7q.',
	},
	'payments.incrementAuthorization': {
		riskLevel: 'destructive',
		description:
			"Request an incremental authorization to increase the authorization amount or extend the authorization's validity period. Raises an authorized amount (a hotel or car rental hold). Amounts are in the currency's minor unit (`6540` is 65.40 USD; zero-decimal currencies such as JPY use whole units).",
	},
	'payments.list': {
		riskLevel: 'read',
		description:
			"Returns a list of your business' payments that match the specified reference. Results are returned in reverse chronological order, with the most recent payments shown first. This will only return payments initiated from June 2022 onwards. Payments initiated before this date may return a `404` error code if you attempt to retrieve them.",
	},
	'payments.listActions': {
		riskLevel: 'read',
		description:
			'Returns all the actions associated with a payment ordered by processing date in descending order (latest first).',
	},
	'payments.refund': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Refunds a payment if supported by the payment method. For card payments, refund requests are processed asynchronously. You can use workflows to be notified if the refund is successful. Refunds a captured payment, all of it or `amount`; a refund can't be undone. Amounts are in the currency's minor unit (`6540` is 65.40 USD; zero-decimal currencies such as JPY use whole units).",
	},
	'payments.request': {
		riskLevel: 'destructive',
		description:
			"Send a payment or payout. Note: successful payout requests will always return a 202 response. Requests a payment (or a payout, or an unreferenced refund) for `request.amount`; with `capture` left on, the money is taken. Amounts are in the currency's minor unit (`6540` is 65.40 USD; zero-decimal currencies such as JPY use whole units). Pass `idempotency_key` so a retried request returns the first result instead of charging twice.",
	},
	'payments.reverse': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Returns funds back to the customer by automatically performing the appropriate payment action depending on the payment's status. For more information, see Reverse a payment. Reverses a payment: voids it if it is only authorized, refunds it if captured. It can't be undone.",
	},
	'payments.search': {
		riskLevel: 'read',
		description:
			"Beta Search and filter through your payment data to retrieve payments that match your query. If a search returns more results than the value specified in `limit`, additional results are returned in a new page. A link to the next page of results is returned in the response's `_links.next.href` field. For more information on search syntax, see the Search and filter payments documentation. Searches payments with a query; it only reads.",
	},
	'payments.void': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Voids a payment if supported by the payment method. For card payments, void requests are processed asynchronously. You can use workflows to be notified if the void is successful. Voids an authorized payment so it is never captured. It can't be undone.",
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve a specific report using its ID.',
	},
	'reports.getFile': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve a specific file from a given report using their respective IDs. Downloads the report file (the API redirects to its download location) and returns the file.',
	},
	'reports.list': {
		riskLevel: 'read',
		description: 'Returns the list of reports and their details.',
	},
	'secrets.create': {
		riskLevel: 'destructive',
		description:
			'Create a new secret with a plaintext value. Validation Rules: `name`: 1-64 characters, alphanumeric + underscore; `value`: max 8KB; `entity_id` (optional): when provided, secret is scoped to this entity. Response: Returns metadata. Stores a credential the Forward API can put into forwarded requests.',
	},
	'secrets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete a secret by name.',
	},
	'secrets.list': {
		riskLevel: 'read',
		description:
			'Returns metadata for secrets scoped for client_id. Lists the stored secrets by name; their values are never returned.',
	},
	'secrets.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing secret. After updating, the version is automatically incremented. Validation Rules: Only `value` and `entity_id` can be updated; `value`: max 8KB. Response: Returns updated metadata with incremented version.',
	},
	'subEntities.addPaymentInstrument': {
		riskLevel: 'destructive',
		description:
			'Create a bank account payment instrument for your sub-entity. You can use this payment instrument as a payout destination.',
	},
	'subEntities.addReserveRule': {
		riskLevel: 'destructive',
		description: 'Create a sub-entity reserve rule.',
	},
	'subEntities.createFileUpload': {
		riskLevel: 'write',
		description:
			"Our Platforms solution provides an easy way to upload documentation required for full due diligence. Use this endpoint to generate a file upload link, which you can then upload a file to using a data-binary type request. When you upload the file, set the `Content-Type` header to the file's MIME type, for example `application/pdf` or `image/png`. Checkout.com validates the file against this header. If the header is not one of the MIME types allowed for the file's `purpose`, such as a client default like `application/x-www-form-urlencoded`, the file's status becomes `invalid` with the status reason `invalid_mime_type`. See the documentation for more information. Please note that the sub-domain – https://files.checkout.com – is slightly different to Checkout.com's other endpoints. See the documentation for more information.",
	},
	'subEntities.getBusinessDetails': {
		riskLevel: 'read',
		description:
			"Retrieve the business details of one of your sub-entities, onboarded through our Platforms solution. Business details are the parts of a sub-entity's company information that can change after onboarding. If a change to them is under review, this endpoint returns the submitted values with a `pending` status by default, so you can retrieve a change you've already submitted. To retrieve the values currently in effect while a change is under review, send `GET /accounts/entities/{id}/business-details?status=active`. To retrieve only a change under review, send `GET /accounts/entities/{id}/business-details?status=pending`. The `pending` values include the documents submitted with the change.",
	},
	'subEntities.getFile': {
		riskLevel: 'read',
		description:
			"Retrieve information about a previously uploaded file. Please note that the sub-domain – https://files.checkout.com – is slightly different to Checkout.com's other endpoints. See the documentation for more information.",
	},
	'subEntities.getPaymentInstrument': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific payment instrument used for sub-entity payouts. Gets a sub-entity payment instrument, with its `etag` when Checkout.com sends one.',
	},
	'subEntities.getPayoutSchedule': {
		riskLevel: 'read',
		description:
			"You can schedule when your sub-entities receive their funds using our Platforms solution. Use this endpoint to retrieve information about a sub-entity's schedule.",
	},
	'subEntities.getRepresentatives': {
		riskLevel: 'read',
		description:
			"Retrieve the representatives of one of your sub-entities, onboarded through our Platforms solution. Representatives are the individuals disclosed against the sub-entity, such as its ultimate beneficial owners (UBOs), control person, and authorised signatories. If a change to them is under review, this endpoint returns the submitted list with a `pending` status by default, so you can retrieve a change you've already submitted. To retrieve the representatives currently in effect while a change is under review, send `GET /accounts/entities/{id}/representatives?status=active`. To retrieve only a change under review, send `GET /accounts/entities/{id}/representatives?status=pending`.",
	},
	'subEntities.getRequirement': {
		riskLevel: 'read',
		description:
			'Retrieve detailed information for a single requirement, including the JSON Schema that defines the shape of the value expected when resolving it. Once a response has been submitted for a requirement (see `PUT /accounts/entities/{id}/requirements/{requirementId}`), that requirement is no longer retrievable via this endpoint until it is re-issued or cleared.',
	},
	'subEntities.getReserveRule': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific reserve rule. Gets a reserve rule, with its `etag` to pass as `if_match` to subEntities.updateReserveRule.',
	},
	'subEntities.listMembers': {
		riskLevel: 'read',
		description:
			'Beta Retrieve information on all users of a sub-entity that has been invited through Hosted Onboarding. Only one user can be invited to onboard the sub-entity through Hosted Onboarding. To enable the Hosted Onboarding feature, contact your Account Manager.',
	},
	'subEntities.listPaymentInstruments': {
		riskLevel: 'read',
		description:
			'Fetch all of the payment instruments for a sub-entity. You can filter by `status` to identify `verified` instruments that are ready to be used for Payouts.',
	},
	'subEntities.listRequirements': {
		riskLevel: 'read',
		description:
			'Retrieve the list of pending requirements that the sub-entity must resolve. Requirements may be raised as part of onboarding, periodic AML reviews, or ongoing compliance checks. Each item in the response includes a `priority` and `deadline` to help you surface the most urgent items first.',
	},
	'subEntities.listReserveRules': {
		riskLevel: 'read',
		description: 'Fetch all of the reserve rules for a sub-entity.',
	},
	'subEntities.reinviteMember': {
		riskLevel: 'destructive',
		description:
			'Beta Resend an invitation to the user of a sub-entity. The user will receive another email to continue their Hosted Onboarding application. An invitation can only be resent to the user originally registered to the sub-entity. To enable the Hosted Onboarding feature, contact your Account Manager. Sends the sub-entity member a new invitation email.',
	},
	'subEntities.resolveRequirement': {
		riskLevel: 'write',
		description:
			"Submit a response to resolve a requirement. The shape of `value` is defined by the requirement's `_schema`, returned from `GET /accounts/entities/{id}/requirements/{requirementId}`. The response is accepted for processing and applied asynchronously. While processing, the requirement is no longer retrievable via the GET endpoints; if validation fails downstream the requirement may reappear.",
	},
	'subEntities.updateBusinessDetails': {
		riskLevel: 'write',
		description:
			"Submit a change to the business details of one of your sub-entities, onboarded through our Platforms solution. This endpoint opens a change request for review. The sub-entity keeps its current business details until the review completes, and the response returns the values you submitted with a `pending` status. You can have only one change under review at a time. Provide the complete set of business details, not only the fields you want to change. You cannot change the sub-entity's country. You cannot currently amend a change after you submit it. Until the change has been assessed, a further `PUT` request returns `409`. To retrieve the change in progress, send a `GET` request with `status=pending`. If you submitted incorrect values, wait for the assessment outcome and submit the corrected values as a new change, or resolve any requirements the assessment raises, which you can retrieve from `GET /accounts/entities/{id}/requirements`. Support for amending a change that is under review is planned. Some changes must include a supporting document. Changing `legal_name`, `trading_name`, or `additional_trading_names` requires `documents.company_verification`. Changing `principal_address` requires `documents.proof_of_principal_address`. Changing `registered_address` requires `documents.proof_of_registered_address`. The registered address and principal address require separate documents. You do not need to provide a document if you have not changed the fields it supports, or if a valid document is already on file.",
	},
	'subEntities.updatePaymentInstrument': {
		riskLevel: 'destructive',
		description:
			"Set an existing payment instrument as default. This will make it the destination instrument when a scheduled payout is made. You can also update the label of a payment instrument. Updates a sub-entity payment instrument's label or default flag; pass its ETag as `if_match`.",
	},
	'subEntities.updatePayoutSchedule': {
		riskLevel: 'destructive',
		description:
			"You can schedule when your sub-entities receive their funds using our Platforms solution. Use this endpoint to update a sub-entity's schedule.",
	},
	'subEntities.updateRepresentatives': {
		riskLevel: 'write',
		description:
			"Submit a change to the representatives of one of your sub-entities, onboarded through our Platforms solution. Use this endpoint to add, update, or remove representatives. This endpoint opens a change request for review. The sub-entity keeps its current representatives until the review completes, and the response returns the list you submitted with a `pending` status. Provide the complete list of representatives, built from a recent `GET` request. Include a representative with its `id` and all its details to keep or update it, without an `id` to add it, or leave it out to remove it. To replace a company's only authorised signatory, add the new one and remove the old one in the same request. You cannot change an existing representative's `individual.date_of_birth` or `individual.place_of_birth.country`. To correct either, remove the representative and add them again without an `id`. You can have only one change under review at a time. You cannot currently amend a change after you submit it. Until the change has been assessed, a further `PUT` request returns `409`. To retrieve the change in progress, send a `GET` request with `status=pending`. If you submitted an incorrect list, wait for the assessment outcome and submit the corrected list as a new change, or resolve any requirements the assessment raises, which you can retrieve from `GET /accounts/entities/{id}/requirements`. Support for amending a change that is under review is planned.",
	},
	'subEntities.updateReserveRule': {
		riskLevel: 'destructive',
		description:
			'Update an upcoming reserve rule. Only reserve rules that have never been active can be updated. Updates a reserve rule; pass the `etag` from subEntities.getReserveRule as `if_match`.',
	},
	'tokens.getMetadata': {
		riskLevel: 'read',
		description:
			'Returns the details for an active token without consuming it. The token remains usable after this call. Possible responses: `200` – Active and recently-used tokens (still within the 15-minute window). `410` – Expired tokens. `404` – Not found tokens, or of an unsupported type (for example, `cvv` or `pin`).',
	},
	'transfers.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Initiate a transfer of funds from source entity to destination entity. Moves funds between Checkout.com entities (commission, promotion or refund). Pass `idempotency_key` (required) so a retry never moves the money twice. Amounts are in the currency's minor unit (`6540` is 65.40 USD; zero-decimal currencies such as JPY use whole units).",
	},
	'transfers.get': {
		riskLevel: 'read',
		description: 'Retrieve transfer details using the transfer identifier.',
	},
	'workflowEvents.get': {
		riskLevel: 'read',
		description: 'Get the details of an event.',
	},
	'workflowEvents.listActionInvocations': {
		riskLevel: 'read',
		description:
			'Get the details of a workflow action executed for the specified event.',
	},
	'workflowEvents.listForSubject': {
		riskLevel: 'read',
		description: 'Get all events that relate to a specific subject.',
	},
	'workflowEvents.reflow': {
		riskLevel: 'write',
		description:
			"Reflow past events attached to multiple event IDs and workflow IDs, or to multiple subject IDs and workflow IDs. If you don't specify any workflow IDs, all matching workflows will be retriggered.",
	},
	'workflowEvents.reflowEvent': {
		riskLevel: 'write',
		description:
			'Reflows a past event denoted by the event ID and triggers the actions of any workflows with matching conditions.',
	},
	'workflowEvents.reflowEventForWorkflow': {
		riskLevel: 'write',
		description:
			'Reflows a past event by event ID and workflow ID. Triggers all the actions of a specific event and workflow combination if the event denoted by the event ID matches the workflow conditions.',
	},
	'workflowEvents.reflowSubject': {
		riskLevel: 'write',
		description:
			'Reflows the events associated with a subject ID (for example, a payment ID or a dispute ID) and triggers the actions of any workflows with matching conditions.',
	},
	'workflowEvents.reflowSubjectForWorkflow': {
		riskLevel: 'write',
		description:
			'Reflows the events associated with a subject ID (for example, a payment ID or a dispute ID) and triggers the actions of the specified workflow if the conditions match.',
	},
	'workflows.addAction': {
		riskLevel: 'destructive',
		description:
			'Adds a workflow action. Actions determine what the workflow will do when it is triggered.',
	},
	'workflows.addCondition': {
		riskLevel: 'destructive',
		description:
			'Adds a workflow condition. Conditions determine when the workflow will trigger.',
	},
	'workflows.create': {
		riskLevel: 'destructive',
		description:
			'Add a new workflow. Creates a workflow that sends payment events to the webhook URL in its actions.',
	},
	'workflows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a workflow so it is no longer being executed. Actions of already executed workflows will be still processed.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description: 'Get the details of a workflow.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description: 'Get all workflows.',
	},
	'workflows.listEventTypes': {
		riskLevel: 'read',
		description:
			'Get a list of sources and their events for building new workflows.',
	},
	'workflows.removeAction': {
		riskLevel: 'destructive',
		description:
			'Removes a workflow action. Actions determine what the workflow will do when it is triggered.',
	},
	'workflows.removeCondition': {
		riskLevel: 'destructive',
		description:
			'Removes a workflow condition. Conditions determine when the workflow will trigger.',
	},
	'workflows.update': {
		riskLevel: 'destructive',
		description: 'Update a workflow.',
	},
	'workflows.updateAction': {
		riskLevel: 'destructive',
		description: 'Update a workflow action.',
	},
	'workflows.updateCondition': {
		riskLevel: 'destructive',
		description: 'Update a workflow condition.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof checkoutComEndpointsNested
>;
