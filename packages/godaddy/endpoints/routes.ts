// https://developer.godaddy.com/en/docs/references/rest
export const routes = {
	'domains.suggest': {
		method: 'GET',
		path: '/v3/domains/suggestions',
		description:
			'Returns available domain name suggestions for a natural-language query.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.checkAvailability': {
		method: 'GET',
		path: '/v3/domains/check-availability',
		description:
			'Returns an indicative availability and pricing result for a single domain.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.checkBulkAvailability': {
		method: 'POST',
		path: '/v3/domains/check-availability',
		description: 'Batch availability check for 1-25 domains.',
		riskLevel: 'read',
		empty: false,
	},
	'registrations.quote': {
		method: 'POST',
		path: '/v3/domains/registration-quotes',
		description:
			'Prices the registration, resolves contact settings, and returns required legal agreements alongside a single-use quoteToken (10-minute TTL).',
		riskLevel: 'read',
		empty: false,
	},
	'registrations.create': {
		method: 'POST',
		path: '/v3/domains/registrations',
		description:
			'Buy the quoted registration and charge the account. Use the current registrations.quote token and agreements. If pending check registrations.get before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'registrations.get': {
		method: 'GET',
		path: '/v3/domains/registrations/{registrationId}',
		description:
			'Returns a single registration record by its server-assigned registrationId, including the current execution status and the domain expiry date once the registration completes.',
		riskLevel: 'read',
		empty: false,
	},
	'profileSchemas.get': {
		method: 'GET',
		path: '/v3/domains/profile-schemas/{tld}',
		description:
			'Returns the TLD-specific JSON Schema describing the fields required.',
		riskLevel: 'read',
		empty: false,
	},
	'renewals.quote': {
		method: 'POST',
		path: '/v3/domains/renewal-quotes',
		description:
			'Prices the renewal, checks domain eligibility and ownership, computes.',
		riskLevel: 'read',
		empty: false,
	},
	'renewals.create': {
		method: 'POST',
		path: '/v3/domains/renewals',
		description:
			'Charge the billing method for the quoted renewal. Read renewals.quote first. If pending check renewals.get before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'renewals.get': {
		method: 'GET',
		path: '/v3/domains/renewals/{renewalId}',
		description:
			"Returns a single renewal record by its server-assigned renewalId, including the current execution status and the domain's new expiry date once the renewal completes.",
		riskLevel: 'read',
		empty: false,
	},
	'domains.list': {
		method: 'GET',
		path: '/v3/domains/domain-names',
		description:
			'Returns a paginated collection of domain names owned by the authenticated account.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.get': {
		method: 'GET',
		path: '/v3/domains/domain-names/{domain-name}',
		description:
			'Returns the management view of a single registered domain owned by the authenticated account, including status, nameservers, privacy and auto-renew preferences, and expiry date.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.updateNameservers': {
		method: 'PUT',
		path: '/v3/domains/domain-names/{domain-name}/nameservers',
		description:
			'Replaces the authoritative nameservers for the domain with the provided list.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.setAutoRenew': {
		method: 'POST',
		path: '/v3/domains/domain-names/{domain-name}/auto-renew',
		description: 'Sets the auto-renewal preference for the domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.setTransferLock': {
		method: 'POST',
		path: '/v3/domains/domain-names/{domain-name}/transfer-lock',
		description:
			'Sets the transfer lock (also known as registrar lock) for the domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'zones.listRecords': {
		method: 'GET',
		path: '/v3/domains/zones/{zone}/dns-records',
		description: 'Returns a paginated collection of DNS records for the zone.',
		riskLevel: 'read',
		empty: false,
	},
	'zones.createRecord': {
		method: 'POST',
		path: '/v3/domains/zones/{zone}/dns-records',
		description: 'Creates a new DNS record in the GoDaddy-managed zone.',
		riskLevel: 'destructive',
		empty: false,
	},
	'zones.replaceRecord': {
		method: 'PUT',
		path: '/v3/domains/zones/{zone}/dns-records/{recordId}',
		description:
			'Fully replaces an existing DNS record identified by recordId.',
		riskLevel: 'destructive',
		empty: false,
	},
	'zones.deleteRecord': {
		method: 'DELETE',
		path: '/v3/domains/zones/{zone}/dns-records/{recordId}',
		description: 'Permanently removes a DNS record from the zone.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'operations.get': {
		method: 'GET',
		path: '/v3/domains/operations/{operationId}',
		description:
			'Universal poll endpoint for all asynchronous domain mutations.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV1.list': {
		method: 'GET',
		path: '/v1/domains',
		description:
			'Returns a paginated list of domains owned by the authenticated account.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV1.getAgreement': {
		method: 'GET',
		path: '/v1/domains/agreements',
		description:
			'Returns the TLD-specific legal agreements that must be accepted before purchase or transfer.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV1.checkAvailability': {
		method: 'GET',
		path: '/v1/domains/available',
		description:
			'Checks whether a single domain is available to register and returns the current price in currency-micro-unit format.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV1.checkBulkAvailability': {
		method: 'POST',
		path: '/v1/domains/available',
		description:
			'Checks availability for multiple domains in a single request.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV1.validateContacts': {
		method: 'POST',
		path: '/v1/domains/contacts/validate',
		description:
			'Validates contact information against the domain-level rules for each domain in the domains list.',
		riskLevel: 'read',
		empty: 200,
	},
	'domainsV1.purchase': {
		method: 'POST',
		path: '/v1/domains/purchase',
		description:
			'Register a domain and charge the account billing method. Check registrations.quote and agreements first.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domainsV1.getPurchaseSchema': {
		method: 'GET',
		path: '/v1/domains/purchase/schema/{tld}',
		description:
			'Returns the JSON schema for the domain purchase request body for the specified TLD.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV1.validatePurchase': {
		method: 'POST',
		path: '/v1/domains/purchase/validate',
		description:
			'Validates a purchase request body against the TLD schema with no side effects and no charge.',
		riskLevel: 'read',
		empty: 200,
	},
	'domainsV1.suggest': {
		method: 'GET',
		path: '/v1/domains/suggest',
		description:
			'Returns domain name suggestions based on a seed domain, keywords, or purchase history.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV1.listTlds': {
		method: 'GET',
		path: '/v1/domains/tlds',
		description:
			'Returns all TLDs currently available for registration, including pricing and any eligibility requirements.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV1.cancel': {
		method: 'DELETE',
		path: '/v1/domains/{domain}',
		description:
			'Cancels a purchased domain and initiates a refund if within the cancellation window.',
		riskLevel: 'destructive',
		empty: 200,
	},
	'domainsV1.get': {
		method: 'GET',
		path: '/v1/domains/{domain}',
		description:
			'Returns the full DomainDetail object including status, contacts, nameservers, lock state, privacy flag, and expiration timestamp.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV1.update': {
		method: 'PATCH',
		path: '/v1/domains/{domain}',
		description: 'Updates one or more fields on the domain.',
		riskLevel: 'destructive',
		empty: 200,
	},
	'domainsV1.updateContacts': {
		method: 'PATCH',
		path: '/v1/domains/{domain}/contacts',
		description: 'Updates domain settings.',
		riskLevel: 'destructive',
		empty: 200,
	},
	'domainsV1.addRecords': {
		method: 'PATCH',
		path: '/v1/domains/{domain}/records',
		description:
			"Appends DNS records to the domain's zone without removing existing records.",
		riskLevel: 'destructive',
		empty: 200,
	},
	'domainsV1.replaceRecords': {
		method: 'PUT',
		path: '/v1/domains/{domain}/records',
		description:
			'Replace the entire DNS zone. An empty array clears all records. Read zones.listRecords first because domainsV1.listRecords cannot list the entire zone.',
		riskLevel: 'destructive',
		empty: 200,
	},
	'domainsV1.listRecords': {
		method: 'GET',
		path: '/v1/domains/{domain}/records/{type}/{name}',
		description: 'Returns DNS records for the domain.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV1.replaceRecordsByName': {
		method: 'PUT',
		path: '/v1/domains/{domain}/records/{type}/{name}',
		description: 'Replaces all DNS records of the specified type and name.',
		riskLevel: 'destructive',
		empty: 200,
	},
	'domainsV1.deleteRecordsByName': {
		method: 'DELETE',
		path: '/v1/domains/{domain}/records/{type}/{name}',
		description:
			'Deletes all DNS records matching the specified type and name.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'domainsV1.replaceRecordsByType': {
		method: 'PUT',
		path: '/v1/domains/{domain}/records/{type}',
		description:
			'Replaces all DNS records of the specified type across all names.',
		riskLevel: 'destructive',
		empty: 200,
	},
	'domainsV1.renew': {
		method: 'POST',
		path: '/v1/domains/{domain}/renew',
		description:
			'Renew a domain and charge the account billing method. Check renewals.quote first.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domainsV1.transferIn': {
		method: 'POST',
		path: '/v1/domains/{domain}/transfer',
		description:
			'Transfer a domain to GoDaddy and charge the account. Confirm transfer pricing and consent before submitting.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domainsV1.verifyEmail': {
		method: 'POST',
		path: '/v1/domains/{domain}/verifyRegistrantEmail',
		description:
			"Re-sends the ICANN registrant email verification to the domain's registrant contact.",
		riskLevel: 'destructive',
		empty: 200,
	},
	'domainsV2.cancelRegistrantChange': {
		method: 'DELETE',
		path: '/v2/customers/{customerId}/domains/{domain}/changeOfRegistrant',
		description: 'Cancels a pending change of registrant.',
		riskLevel: 'destructive',
		empty: 202,
	},
	'domainsV2.getRegistrantChange': {
		method: 'GET',
		path: '/v2/customers/{customerId}/domains/{domain}/changeOfRegistrant',
		description:
			'Returns current change of registrant details including status, requested contacts, and any pending approvals.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV2.replaceNameservers': {
		method: 'PUT',
		path: '/v2/customers/{customerId}/domains/{domain}/nameServers',
		description: "Replaces the domain's authoritative nameservers.",
		riskLevel: 'destructive',
		empty: 202,
	},
	'domainsV2.requestTransfer': {
		method: 'POST',
		path: '/v2/customers/{customerId}/domains/{domain}/transfer',
		description: 'Initiates an inbound domain transfer from another registrar.',
		riskLevel: 'destructive',
		empty: 202,
	},
	'domainsV2.acceptTransferIn': {
		method: 'POST',
		path: '/v2/customers/{customerId}/domains/{domain}/transferInAccept',
		description:
			'Explicitly accepts an in-progress inbound transfer to expedite the process.',
		riskLevel: 'destructive',
		empty: 202,
	},
	'domainsV2.cancelTransferIn': {
		method: 'POST',
		path: '/v2/customers/{customerId}/domains/{domain}/transferInCancel',
		description: 'Cancels an in-progress inbound transfer.',
		riskLevel: 'destructive',
		empty: 202,
	},
	'domainsV2.restartTransferIn': {
		method: 'POST',
		path: '/v2/customers/{customerId}/domains/{domain}/transferInRestart',
		description: 'Restarts a stalled inbound transfer from the beginning.',
		riskLevel: 'destructive',
		empty: 202,
	},
	'domainsV2.retryTransferIn': {
		method: 'POST',
		path: '/v2/customers/{customerId}/domains/{domain}/transferInRetry',
		description:
			'Retries a failed inbound transfer with a new authorization code.',
		riskLevel: 'destructive',
		empty: 202,
	},
	'domainsV2.get': {
		method: 'GET',
		path: '/v2/customers/{customerId}/domains/{domain}',
		description:
			'Returns the full DomainDetailV2 object including status, contacts, nameservers, lock state, privacy flag, and expiration timestamp.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV2.getPrivacyForwarding': {
		method: 'GET',
		path: '/v2/customers/{customerId}/domains/{domain}/privacy/forwarding',
		description:
			'Returns the current privacy email forwarding configuration including target address and forwarding mode.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV2.updatePrivacyForwarding': {
		method: 'PATCH',
		path: '/v2/customers/{customerId}/domains/{domain}/privacy/forwarding',
		description: 'Updates privacy email forwarding settings.',
		riskLevel: 'destructive',
		empty: 202,
	},
	'domainsV2.transferOut': {
		method: 'POST',
		path: '/v2/customers/{customerId}/domains/{domain}/transferOut',
		description: 'Initiates an outbound transfer for .uk domains.',
		riskLevel: 'destructive',
		empty: 202,
	},
	'domainsV2.acceptTransferOut': {
		method: 'POST',
		path: '/v2/customers/{customerId}/domains/{domain}/transferOutAccept',
		description: 'Accepts a pending outbound transfer request.',
		riskLevel: 'destructive',
		empty: 202,
	},
	'domainsV2.rejectTransferOut': {
		method: 'POST',
		path: '/v2/customers/{customerId}/domains/{domain}/transferOutReject',
		description:
			'Rejects a pending outbound transfer request, keeping the domain at GoDaddy.',
		riskLevel: 'destructive',
		empty: 202,
	},
	'domainsV2.listActions': {
		method: 'GET',
		path: '/v2/customers/{customerId}/domains/{domain}/actions',
		description: 'List recent actions for this customer and domain.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV2.cancelAction': {
		method: 'DELETE',
		path: '/v2/customers/{customerId}/domains/{domain}/actions/{type}',
		description:
			'Cancels the most recent user-initiated action if it is still in a cancellable state.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'domainsV2.getAction': {
		method: 'GET',
		path: '/v2/customers/{customerId}/domains/{domain}/actions/{type}',
		description:
			'Returns the most recent action of the specified type including status, timestamps, and any error details.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV2.deleteForwarding': {
		method: 'DELETE',
		path: '/v2/customers/{customerId}/domains/forwards/{fqdn}',
		description: 'Removes the forwarding configuration for the FQDN.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'domainsV2.getForwarding': {
		method: 'GET',
		path: '/v2/customers/{customerId}/domains/forwards/{fqdn}',
		description:
			'Returns the forwarding configuration for the FQDN including destination URL and redirect type.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV2.replaceForwarding': {
		method: 'PUT',
		path: '/v2/customers/{customerId}/domains/forwards/{fqdn}',
		description: 'Updates the forwarding configuration for the FQDN.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'domainsV2.createForwarding': {
		method: 'POST',
		path: '/v2/customers/{customerId}/domains/forwards/{fqdn}',
		description:
			'Creates or replaces the forwarding configuration for the FQDN.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'domainsV2.listNotifications': {
		method: 'GET',
		path: '/v2/customers/{customerId}/domains/notifications',
		description: 'Returns the next unacknowledged domain notification.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV2.getNotificationPreferences': {
		method: 'GET',
		path: '/v2/customers/{customerId}/domains/notifications/optIn',
		description:
			'Returns the notification types the account is currently opted in to receive.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV2.setNotificationPreferences': {
		method: 'PUT',
		path: '/v2/customers/{customerId}/domains/notifications/optIn',
		description:
			'Opt in to the listed notification types. GoDaddy does not document whether this replaces existing choices. Check the current preferences before changing them.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'domainsV2.getNotificationSchema': {
		method: 'GET',
		path: '/v2/customers/{customerId}/domains/notifications/schemas/{type}',
		description:
			"Returns the JSON schema for a specific notification type's data payload.",
		riskLevel: 'read',
		empty: false,
	},
	'domainsV2.acknowledgeNotification': {
		method: 'POST',
		path: '/v2/customers/{customerId}/domains/notifications/{notificationId}/acknowledge',
		description: 'Acknowledge and remove a domain notification from the queue.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'domainsV2.register': {
		method: 'POST',
		path: '/v2/customers/{customerId}/domains/register',
		description:
			'Register the domain for the selected customer and charge the billing method. Check price and consent first. HTTP 202 means pending. Check domainsV2.listActions.',
		riskLevel: 'destructive',
		empty: 202,
	},
	'domainsV2.getRegistrationSchema': {
		method: 'GET',
		path: '/v2/customers/{customerId}/domains/register/schema/{tld}',
		description:
			'Returns the JSON schema for the registration request body for the specified TLD.',
		riskLevel: 'read',
		empty: false,
	},
	'domainsV2.validateRegistration': {
		method: 'POST',
		path: '/v2/customers/{customerId}/domains/register/validate',
		description:
			'Validates the registration request body against the TLD schema with no side effects and no charge.',
		riskLevel: 'read',
		empty: 204,
	},
	'domainsV2.getUsage': {
		method: 'GET',
		path: '/v2/domains/usage/{yyyymm}',
		description: 'Returns monthly API request counts for the account.',
		riskLevel: 'read',
		empty: false,
	},
	'channels.list': {
		method: 'GET',
		path: '/v1/commerce/channels',
		description: 'Returns all channels for a provider.',
		riskLevel: 'read',
		empty: false,
	},
	'channels.get': {
		method: 'GET',
		path: '/v1/commerce/channels/{channelId}',
		description: 'Returns a single channel by ID.',
		riskLevel: 'read',
		empty: false,
	},
	'customers.list': {
		method: 'GET',
		path: '/v1/commerce/stores/{storeId}/customers',
		description: 'Get customers.',
		riskLevel: 'read',
		empty: false,
	},
	'customers.create': {
		method: 'POST',
		path: '/v1/commerce/stores/{storeId}/customers',
		description:
			'Create a commerce customer or merge a matching customer into the existing record.',
		riskLevel: 'destructive',
		empty: false,
	},
	'customers.update': {
		method: 'PATCH',
		path: '/v1/commerce/stores/{storeId}/customers/{customerId}',
		description: 'Update customer.',
		riskLevel: 'write',
		empty: false,
	},
	'customers.get': {
		method: 'GET',
		path: '/v1/commerce/stores/{storeId}/customers/{customerId}',
		description:
			'Retrieve the information of a single customer using the store and customer IDs.',
		riskLevel: 'read',
		empty: false,
	},
	'payments.list': {
		method: 'GET',
		path: '/v1/commerce/stores/{storeId}/payment-requests',
		description:
			'Retrieve all the payment requests for a specific store using the store ID.',
		riskLevel: 'read',
		empty: false,
	},
	'payments.create': {
		method: 'POST',
		path: '/v1/commerce/stores/{storeId}/payment-requests',
		description: 'Create a new payment request for the specified store.',
		riskLevel: 'destructive',
		empty: false,
	},
	'payments.get': {
		method: 'GET',
		path: '/v1/commerce/stores/{storeId}/payment-requests/{paymentRequestId}',
		description: 'Get payment request by ID.',
		riskLevel: 'read',
		empty: false,
	},
	'orders.execute': {
		method: 'POST',
		path: '/v1/commerce/order-subgraph',
		description:
			'Run an order query or mutation. A mutation can change orders and billing.',
		riskLevel: 'destructive',
		empty: false,
	},
	'certificates.create': {
		method: 'POST',
		path: '/v1/certificates',
		description:
			'Purchase an SSL certificate and charge the account. Check the price and run certificates.validate first.',
		riskLevel: 'destructive',
		empty: false,
	},
	'certificates.validate': {
		method: 'POST',
		path: '/v1/certificates/validate',
		description: 'Validate a pending order for certificate.',
		riskLevel: 'read',
		empty: 204,
	},
	'certificates.get': {
		method: 'GET',
		path: '/v1/certificates/{certificateId}',
		description: 'Retrieve certificate details.',
		riskLevel: 'read',
		empty: false,
	},
	'certificates.listActions': {
		method: 'GET',
		path: '/v1/certificates/{certificateId}/actions',
		description: 'Retrieve all certificate actions.',
		riskLevel: 'read',
		empty: false,
	},
	'certificates.resendEmail': {
		method: 'POST',
		path: '/v1/certificates/{certificateId}/email/{emailId}/resend',
		description: 'Resend an email.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'certificates.addEmail': {
		method: 'POST',
		path: '/v1/certificates/{certificateId}/email/resend/{email}',
		description: 'Add alternate email address.',
		riskLevel: 'destructive',
		empty: false,
	},
	'certificates.resendToAddress': {
		method: 'POST',
		path: '/v1/certificates/{certificateId}/email/{emailId}/resend/{email}',
		description: 'Resend email to email address.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'certificates.getEmailHistory': {
		method: 'GET',
		path: '/v1/certificates/{certificateId}/email/history',
		description: 'Retrieve email history.',
		riskLevel: 'read',
		empty: false,
	},
	'certificates.removeCallback': {
		method: 'DELETE',
		path: '/v1/certificates/{certificateId}/callback',
		description: 'Unregister system callback.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'certificates.setCallback': {
		method: 'PUT',
		path: '/v1/certificates/{certificateId}/callback',
		description: 'Register of certificate action callback.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'certificates.cancel': {
		method: 'POST',
		path: '/v1/certificates/{certificateId}/cancel',
		description: 'Cancel a pending certificate.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'certificates.download': {
		method: 'GET',
		path: '/v1/certificates/{certificateId}/download',
		description: 'Download certificate.',
		riskLevel: 'read',
		empty: false,
	},
	'certificates.reissue': {
		method: 'POST',
		path: '/v1/certificates/{certificateId}/reissue',
		description: 'Reissue active certificate.',
		riskLevel: 'destructive',
		empty: 202,
	},
	'certificates.renew': {
		method: 'POST',
		path: '/v1/certificates/{certificateId}/renew',
		description:
			'Renew the certificate and charge the account. Confirm the renewal price first.',
		riskLevel: 'destructive',
		empty: 202,
	},
	'certificates.revoke': {
		method: 'POST',
		path: '/v1/certificates/{certificateId}/revoke',
		description: 'Revoke active certificate.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'certificates.getSiteSeal': {
		method: 'GET',
		path: '/v1/certificates/{certificateId}/siteSeal',
		description: 'Get Site seal.',
		riskLevel: 'read',
		empty: false,
	},
	'certificates.verifyDomainControl': {
		method: 'POST',
		path: '/v1/certificates/{certificateId}/verifyDomainControl',
		description: 'Check Domain Control.',
		riskLevel: 'destructive',
		empty: 204,
	},
	'shoppers.getCustomerId': {
		method: 'GET',
		path: '/v1/shoppers/{shopperId}',
		description:
			'Look up your customer UUID for domainsV2 with a personal access token or classic key pair. GoDaddy shows the default MY only for classic keys. Token users may need to pass their account number as shopperId.',
		riskLevel: 'read',
		empty: false,
	},
} as const;
