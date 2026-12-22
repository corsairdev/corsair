// https://porkbun.com/api/json/v3/spec
export const routes = {
	'account.ping': {
		method: 'GET',
		path: '/ping',
		description: "Returns the caller's public IP address.",
		riskLevel: 'read',
		empty: false,
	},
	'account.getIp': {
		method: 'GET',
		path: '/ip',
		description: "Returns the caller's public IP address.",
		riskLevel: 'read',
		empty: false,
	},
	'pricing.get': {
		method: 'GET',
		path: '/pricing/get',
		description:
			'Retrieve default domain pricing information for all supported TLDs, or only the ones you ask for.',
		riskLevel: 'read',
		empty: false,
	},
	'domain.checkBulk': {
		method: 'POST',
		path: '/domain/checkDomain',
		description:
			'Check availability and pricing for up to 25 domains in one call.',
		riskLevel: 'read',
		empty: false,
	},
	'domain.check': {
		method: 'POST',
		path: '/domain/checkDomain/{domain}',
		description:
			'Check if a domain is available for registration and retrieve current pricing.',
		riskLevel: 'read',
		empty: false,
	},
	'domain.register': {
		method: 'POST',
		path: '/domain/create/{domain}',
		description:
			'Register a domain. Paid orders use account credit by default. A card or USDC payment-required response means nothing was charged. Pay the returned link, then repeat the same order with cardPaymentId for a card or usdcCheckoutId for USDC. After one hour without confirmation, Porkbun releases the card hold or adds paid USDC to account credit.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.renew': {
		method: 'POST',
		path: '/domain/renew/{domain}',
		description:
			'Renew a domain. Paid orders use account credit by default. A card or USDC payment-required response means nothing was charged. Pay the returned link, then repeat the same order with cardPaymentId for a card or usdcCheckoutId for USDC. After one hour without confirmation, Porkbun releases the card hold or adds paid USDC to account credit.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.transfer': {
		method: 'POST',
		path: '/domain/transfer/{domain}',
		description:
			'Start an inbound domain transfer. Paid orders use account credit by default. A card or USDC payment-required response means nothing was charged. Pay the returned link, then repeat the same order with cardPaymentId for a card or usdcCheckoutId for USDC. After one hour without confirmation, Porkbun releases the card hold or adds paid USDC to account credit.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.getTransferSetup': {
		method: 'GET',
		path: '/domain/getTransferSetup/{domain}',
		description:
			'Where a pending inbound transfer is and what it is waiting on: whether it is held at `PENDINGDNS`, whether its DNS zone exists, how many records are in it, what the domain currently delegates to, and the next step to take.',
		riskLevel: 'read',
		empty: false,
	},
	'domain.prepareTransfer': {
		method: 'POST',
		path: '/domain/prepareTransfer/{domain}',
		description:
			'Create the Porkbun DNS zone for a domain whose inbound transfer is held at `PENDINGDNS`, so records can be added **before** the domain moves.',
		riskLevel: 'write',
		empty: false,
	},
	'domain.startTransfer': {
		method: 'POST',
		path: '/domain/startTransfer/{domain}',
		description:
			'Release a transfer held at `PENDINGDNS` into the registry pipeline.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.cancelTransfer': {
		method: 'POST',
		path: '/domain/cancelTransfer/{domain}',
		description: 'Cancel a pending inbound transfer and refund the order.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.updateTransferCode': {
		method: 'POST',
		path: '/domain/updateTransferAuthCode/{domain}',
		description:
			'Replace the authorization code on an inbound transfer that stalled because the code was wrong, and re-queue it \u2014 instead of cancelling, refunding and re-submitting.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.getTransfer': {
		method: 'GET',
		path: '/domain/getTransfer/{domain}',
		description:
			'Returns the most recent transfer record for the specified domain in your account.',
		riskLevel: 'read',
		empty: false,
	},
	'domain.listTransfers': {
		method: 'GET',
		path: '/domain/listTransfers',
		description:
			'Returns all active inbound domain transfers for your account (excludes completed and canceled transfers).',
		riskLevel: 'read',
		empty: false,
	},
	'domain.list': {
		method: 'GET',
		path: '/domain/listAll',
		description: 'Retrieve domains in the authenticated account.',
		riskLevel: 'read',
		empty: false,
	},
	'domain.get': {
		method: 'GET',
		path: '/domain/get/{domain}',
		description:
			'Get the metadata for a single domain in the authenticated account.',
		riskLevel: 'read',
		empty: false,
	},
	'domain.updateAutoRenew': {
		method: 'POST',
		path: '/domain/updateAutoRenew/{domain}',
		description: 'Update the auto-renew setting for one or more domains.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.getNameservers': {
		method: 'GET',
		path: '/domain/getNs/{domain}',
		description:
			'Retrieve the authoritative nameservers listed at the registry for the domain.',
		riskLevel: 'read',
		empty: false,
	},
	'domain.updateNameservers': {
		method: 'POST',
		path: '/domain/updateNs/{domain}',
		description:
			'Replace the entire nameserver set at the registry. Use dryRun to preview the change.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.getGlue': {
		method: 'GET',
		path: '/domain/getGlue/{domain}',
		description:
			'Retrieve all glue records (host objects) registered under the domain.',
		riskLevel: 'read',
		empty: false,
	},
	'domain.createGlue': {
		method: 'POST',
		path: '/domain/createGlue/{domain}/{subdomain}',
		description:
			'Create a glue record (host object) for a nameserver hostname under the domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.updateGlue': {
		method: 'POST',
		path: '/domain/updateGlue/{domain}/{subdomain}',
		description: 'Update the IP addresses of a glue record.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.deleteGlue': {
		method: 'POST',
		path: '/domain/deleteGlue/{domain}/{subdomain}',
		description: 'Delete a glue record (host object) for a subdomain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.getForwarding': {
		method: 'GET',
		path: '/domain/getUrlForwarding/{domain}',
		description: 'Retrieve all active URL forwards for a domain.',
		riskLevel: 'read',
		empty: false,
	},
	'domain.addForwarding': {
		method: 'POST',
		path: '/domain/addUrlForward/{domain}',
		description: 'Add a URL forward for a domain or subdomain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.deleteForwarding': {
		method: 'POST',
		path: '/domain/deleteUrlForward/{domain}/{id}',
		description: 'Delete a specific URL forward by ID.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.getContacts': {
		method: 'GET',
		path: '/domain/getContacts/{domain}',
		description:
			"Return the domain's four contacts (registrant, admin, tech, billing) with their current field values.",
		riskLevel: 'read',
		empty: false,
	},
	'domain.updateContacts': {
		method: 'POST',
		path: '/domain/updateContacts/{domain}',
		description: "Edit the domain's contacts.",
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.listRecords': {
		method: 'GET',
		path: '/dns/retrieve/{domain}',
		description: 'Retrieve all editable DNS records for a domain.',
		riskLevel: 'read',
		empty: false,
	},
	'dns.getRecord': {
		method: 'GET',
		path: '/dns/retrieve/{domain}/{id}',
		description: 'Retrieve a specific DNS record by its numeric ID.',
		riskLevel: 'read',
		empty: false,
	},
	'dns.listByNameType': {
		method: 'GET',
		path: '/dns/retrieveByNameType/{domain}/{type}/{subdomain}',
		description:
			'Retrieve all DNS records for a domain that match a specific subdomain and record type.',
		riskLevel: 'read',
		empty: false,
	},
	'dns.createRecord': {
		method: 'POST',
		path: '/dns/create/{domain}',
		description: 'Create a new DNS record for a domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.updateRecord': {
		method: 'POST',
		path: '/dns/edit/{domain}/{id}',
		description: 'Edit a specific DNS record by its numeric ID.',
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.updateByNameType': {
		method: 'POST',
		path: '/dns/editByNameType/{domain}/{type}/{subdomain}',
		description:
			'Replace all matching records at the specified subdomain. An explicit empty string targets the root domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.deleteRecord': {
		method: 'POST',
		path: '/dns/delete/{domain}/{id}',
		description: 'Delete a specific DNS record.',
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.deleteByNameType': {
		method: 'POST',
		path: '/dns/deleteByNameType/{domain}/{type}/{subdomain}',
		description:
			'Delete all matching records at the specified subdomain. An explicit empty string targets the root domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'closeout.search': {
		method: 'GET',
		path: '/closeout/search',
		description: 'Search the closeout inventory.',
		riskLevel: 'read',
		empty: false,
	},
	'closeout.get': {
		method: 'GET',
		path: '/closeout/get/{domain}',
		description:
			'A single closeout plus `totalPrice` \u2014 the closeout price plus the registration year that comes with it.',
		riskLevel: 'read',
		empty: false,
	},
	'closeout.buy': {
		method: 'POST',
		path: '/closeout/buy/{domain}',
		description:
			'Buy the expired domain. Paid orders use account credit by default. A card or USDC payment-required response means nothing was charged. Pay the returned link, then repeat the same order with cardPaymentId for a card or usdcCheckoutId for USDC. After one hour without confirmation, Porkbun releases the card hold or adds paid USDC to account credit.',
		riskLevel: 'destructive',
		empty: false,
	},
	'aftermarket.search': {
		method: 'GET',
		path: '/aftermarket/search',
		description:
			'Find registered domains that are for sale: the partner aftermarket (Afternic, Sedo, Atom, NameBright and DAX listings, merged to the lowest price per name), Porkbun Marketplace, and DAX auctions.',
		riskLevel: 'read',
		empty: false,
	},
	'dns.preflight': {
		method: 'GET',
		path: '/dns/preflight/{domain}',
		description: 'Check whether a change will break the domain.',
		riskLevel: 'read',
		empty: false,
	},
	'dns.getHistory': {
		method: 'GET',
		path: '/dns/history/{domain}',
		description: 'Every version of a zone we still hold, newest first.',
		riskLevel: 'read',
		empty: false,
	},
	'dns.compareSnapshots': {
		method: 'GET',
		path: '/dns/diff/{domain}/{snapshotId}',
		description:
			'What changed between a restore point and the zone as it stands now.',
		riskLevel: 'read',
		empty: false,
	},
	'dns.restore': {
		method: 'POST',
		path: '/dns/restore/{domain}',
		description: 'Put a zone back to a restore point.',
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.importRecords': {
		method: 'POST',
		path: '/dns/import/{domain}',
		description:
			'Create many records in one call, so a domain arriving from another registrar keeps resolving instead of going dark.',
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.listDnssecRecords': {
		method: 'GET',
		path: '/dns/getDnssecRecords/{domain}',
		description:
			'Retrieve DNSSEC records associated with the domain at the registry.',
		riskLevel: 'read',
		empty: false,
	},
	'dns.createDnssecRecord': {
		method: 'POST',
		path: '/dns/createDnssecRecord/{domain}',
		description: 'Create a DNSSEC DS or key record at the registry.',
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.deleteDnssecRecord': {
		method: 'POST',
		path: '/dns/deleteDnssecRecord/{domain}/{keytag}',
		description: 'Delete a DNSSEC record from the registry by key tag.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listPlans': {
		method: 'GET',
		path: '/hosting/plans',
		description: 'List the hosting plans you can buy.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.create': {
		method: 'POST',
		path: '/hosting/create/{domain}',
		description:
			'Order hosting. Paid orders use account credit by default. A card or USDC payment-required response means nothing was charged. Pay the returned link, then repeat the same order with cardPaymentId for a card or usdcCheckoutId for USDC. After one hour without confirmation, Porkbun releases the card hold or adds paid USDC to account credit.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.get': {
		method: 'GET',
		path: '/hosting/get/{domain}',
		description: 'Get the hosting on a domain.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.deploy': {
		method: 'POST',
		path: '/hosting/deploy/{domain}',
		description:
			'Publish static website files. Check deployed and skipped for per-file results.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listFiles': {
		method: 'GET',
		path: '/hosting/files/{domain}',
		description: 'List site files (static hosting only).',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.getFile': {
		method: 'POST',
		path: '/hosting/getFile/{domain}',
		description:
			'Read files from Secure Static Hosting. Each returned item contains a file or a failure for that path.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.deleteFile': {
		method: 'POST',
		path: '/hosting/deleteFile/{domain}',
		description: 'Delete a site file (static hosting only).',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.delete': {
		method: 'POST',
		path: '/hosting/delete/{domain}',
		description: 'Cancel a hosting plan.',
		riskLevel: 'destructive',
		empty: false,
	},
	'email.listForwards': {
		method: 'GET',
		path: '/email/getForwards/{domain}',
		description:
			'The email forwards on a domain: each `address` at the domain and the `forwardTo` mailbox it is delivered to (an address can forward to several).',
		riskLevel: 'read',
		empty: false,
	},
	'email.addForward': {
		method: 'POST',
		path: '/email/addForward/{domain}',
		description: 'Forward an address at the domain to another mailbox.',
		riskLevel: 'destructive',
		empty: false,
	},
	'email.deleteForward': {
		method: 'POST',
		path: '/email/deleteForward/{domain}',
		description:
			'Delete one forward, named by its `address` and `forwardTo` (an address can forward to several).',
		riskLevel: 'destructive',
		empty: false,
	},
	'email.listMailboxes': {
		method: 'GET',
		path: '/email/getMailboxes/{domain}',
		description:
			"The domain's email hosting mailboxes, including ones bought or included as a trial that are still waiting to be set up (`status: PENDINGSETUP`, `address: null`).",
		riskLevel: 'read',
		empty: false,
	},
	'email.setUpMailbox': {
		method: 'POST',
		path: '/email/setupMailbox/{domain}',
		description:
			'Give a mailbox that is already paid for, or the free trial mailbox that comes with a domain registration, its address and password.',
		riskLevel: 'destructive',
		empty: false,
	},
	'email.createMailbox': {
		method: 'POST',
		path: '/email/createMailbox/{domain}',
		description:
			'Create a mailbox for $36 a year with automatic renewal. Paid orders use account credit by default. A card or USDC payment-required response means nothing was charged. Pay the returned link, then repeat the same order with cardPaymentId for a card or usdcCheckoutId for USDC. After one hour without confirmation, Porkbun releases the card hold or adds paid USDC to account credit.',
		riskLevel: 'destructive',
		empty: false,
	},
	'email.renewMailbox': {
		method: 'POST',
		path: '/email/renewMailbox/{domain}',
		description:
			'Add a year to a mailbox for $36 or its legacy renewal price. Paid orders use account credit by default. A card or USDC payment-required response means nothing was charged. Pay the returned link, then repeat the same order with cardPaymentId for a card or usdcCheckoutId for USDC. After one hour without confirmation, Porkbun releases the card hold or adds paid USDC to account credit.',
		riskLevel: 'destructive',
		empty: false,
	},
	'email.setPassword': {
		method: 'POST',
		path: '/email/setPassword',
		description:
			'Set the password for an email hosting account associated with a domain managed by your API key.',
		riskLevel: 'destructive',
		empty: false,
	},
	'marketplace.list': {
		method: 'GET',
		path: '/marketplace/getAll',
		description: 'Retrieve domains listed on the Porkbun marketplace.',
		riskLevel: 'read',
		empty: false,
	},
	'account.getAutoTopUp': {
		method: 'GET',
		path: '/account/autoTopup',
		description:
			'What auto top-up is set to, whether a payment method is on file, and what `POST /account/topup` would charge right now (`effectiveAmount`).',
		riskLevel: 'read',
		empty: false,
	},
	'account.setAutoTopUp': {
		method: 'POST',
		path: '/account/autoTopup',
		description:
			'Configure automatic charges to your saved payment method when account credit drops below the threshold.',
		riskLevel: 'destructive',
		empty: false,
	},
	'account.topUp': {
		method: 'POST',
		path: '/account/topup',
		description:
			'Charge the saved payment method now. Omitting amount uses the configured amount or $50 by default. Use dryRun to preview first.',
		riskLevel: 'destructive',
		empty: false,
	},
	'account.sendEmailVerification': {
		method: 'POST',
		path: '/account/verifyEmail/send',
		description: "Email a verification code to the account's address.",
		riskLevel: 'destructive',
		empty: false,
	},
	'account.confirmEmailVerification': {
		method: 'POST',
		path: '/account/verifyEmail/confirm',
		description: 'Confirm the email verification code.',
		riskLevel: 'destructive',
		empty: false,
	},
	'account.sendPhoneVerification': {
		method: 'POST',
		path: '/account/verifyPhone/send',
		description: "Text a verification code to the account's phone.",
		riskLevel: 'destructive',
		empty: false,
	},
	'account.confirmPhoneVerification': {
		method: 'POST',
		path: '/account/verifyPhone/confirm',
		description: 'Confirm the phone verification code.',
		riskLevel: 'destructive',
		empty: false,
	},
	'account.getInviteStatus': {
		method: 'GET',
		path: '/account/inviteStatus',
		description:
			'Returns the current status of a registration invite created by your API key.',
		riskLevel: 'read',
		empty: false,
	},
	'account.getBalance': {
		method: 'GET',
		path: '/account/balance',
		description: 'Returns the available account credit balance.',
		riskLevel: 'read',
		empty: false,
	},
	'account.listInvoices': {
		method: 'GET',
		path: '/account/invoices',
		description:
			"The account's invoices (one per order), newest first, like the orders page on porkbun.com.",
		riskLevel: 'read',
		empty: false,
	},
	'account.getInvoice': {
		method: 'GET',
		path: '/account/invoice/{orderId}',
		description:
			'One invoice as data: bill-to details, payment method (card brand and last four only), each line with its term and resulting domain expiry, and gross, refunded and net totals.',
		riskLevel: 'read',
		empty: false,
	},
	'account.getInvoicePdf': {
		method: 'GET',
		path: '/account/invoicePdf/{orderId}',
		description: 'Download the PDF invoice for an order as a Corsair file.',
		riskLevel: 'read',
		empty: false,
	},
	'account.fundWithCrypto': {
		method: 'POST',
		path: '/account/topupCrypto',
		description:
			'Opens a Coinbase checkout to add account credit with USDC on Base, the same as Use Crypto on porkbun.com.',
		riskLevel: 'destructive',
		empty: false,
	},
	'account.getCryptoPaymentStatus': {
		method: 'GET',
		path: '/account/topupCryptoStatus/{checkoutId}',
		description:
			'Whether a checkout from `POST /account/topupCrypto` has been paid and credited.',
		riskLevel: 'read',
		empty: false,
	},
	'webhook.listEventTypes': {
		method: 'GET',
		path: '/webhook/eventTypes',
		description:
			'Return the catalog of event types a webhook endpoint can subscribe to.',
		riskLevel: 'read',
		empty: false,
	},
	'webhook.list': {
		method: 'GET',
		path: '/webhook/list',
		description:
			'List all webhook endpoints registered on the authenticated account, with delivery health.',
		riskLevel: 'read',
		empty: false,
	},
	'webhook.get': {
		method: 'GET',
		path: '/webhook/get/{id}',
		description: 'Fetch a single webhook endpoint by id, with delivery health.',
		riskLevel: 'read',
		empty: false,
	},
	'webhook.create': {
		method: 'POST',
		path: '/webhook/create',
		description: 'Register an HTTPS endpoint to receive signed event payloads.',
		riskLevel: 'destructive',
		empty: false,
	},
	'webhook.update': {
		method: 'POST',
		path: '/webhook/update',
		description:
			"Update an endpoint's URL, event subscriptions, and/or status.",
		riskLevel: 'destructive',
		empty: false,
	},
	'webhook.sendTest': {
		method: 'POST',
		path: '/webhook/test',
		description:
			'Enqueue a `webhook.test` event to the endpoint so you can confirm reachability and that your signature verification works.',
		riskLevel: 'destructive',
		empty: false,
	},
	'webhook.delete': {
		method: 'POST',
		path: '/webhook/delete',
		description: 'Delete a webhook endpoint by id.',
		riskLevel: 'destructive',
		empty: false,
	},
	'webhook.listDeliveries': {
		method: 'GET',
		path: '/webhook/deliveries',
		description:
			'List recent delivery attempts across the account (newest first), optionally filtered by endpoint or status.',
		riskLevel: 'read',
		empty: false,
	},
	'webhook.getDelivery': {
		method: 'GET',
		path: '/webhook/delivery/{id}',
		description:
			'Fetch a single delivery including the full event payload that was (or will be) sent and its delivery status.',
		riskLevel: 'read',
		empty: false,
	},
	'webhook.resend': {
		method: 'POST',
		path: '/webhook/resend',
		description: 'Re-queue a past delivery to its endpoint.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domain.getRegistrationRequirements': {
		method: 'GET',
		path: '/domain/getRegistrationRequirements/{tld}',
		description: 'Machine-readable registration requirements for a TLD.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.createDirectory': {
		method: 'POST',
		path: '/hosting/makeDir/{domain}',
		description: 'Create a directory (static hosting only).',
		riskLevel: 'write',
		empty: false,
	},
	'hosting.uploadWordPressMedia': {
		method: 'POST',
		path: '/hosting/wpUploadMedia/{domain}',
		description:
			'Upload a media file to WordPress and optionally attach it to a post.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.deleteWordPressCredentials': {
		method: 'POST',
		path: '/hosting/deleteWpCredentials/{domain}',
		description: 'Revoke WordPress application passwords (WordPress only).',
		riskLevel: 'destructive',
		empty: false,
	},
	'cloudflare.getConnection': {
		method: 'GET',
		path: '/cloudflare/getConnection',
		description:
			'Whether this account has an active Cloudflare grant, and which Cloudflare account it points at.',
		riskLevel: 'read',
		empty: false,
	},
	'cloudflare.getInventory': {
		method: 'GET',
		path: '/cloudflare/inventory',
		description:
			'Every domain in the account with a `state` (`eligible`, `warn`, `blocked`, `connected`, `inprogress`) and a human-readable `reason`.',
		riskLevel: 'read',
		empty: false,
	},
	'cloudflare.connect': {
		method: 'POST',
		path: '/cloudflare/connect',
		description: 'Queue one or many domains.',
		riskLevel: 'destructive',
		empty: false,
	},
	'cloudflare.getQueue': {
		method: 'GET',
		path: '/cloudflare/getQueue',
		description:
			'Every Cloudflare move this account has requested, with status and message.',
		riskLevel: 'read',
		empty: false,
	},
	'cloudflare.getStatus': {
		method: 'GET',
		path: '/cloudflare/get/{domain}',
		description:
			"Status of a single domain's move, including the zone id once created and the nameservers we replaced (kept so the move can be undone).",
		riskLevel: 'read',
		empty: false,
	},
	'cloudflare.retry': {
		method: 'POST',
		path: '/cloudflare/retry/{domain}',
		description: 'Put a domain that failed or was skipped back in the queue.',
		riskLevel: 'destructive',
		empty: false,
	},
	'cloudflare.rollBack': {
		method: 'POST',
		path: '/cloudflare/rollback/{domain}',
		description:
			"Point the domain's nameservers back at Porkbun, restoring the DNS we still hold.",
		riskLevel: 'destructive',
		empty: false,
	},
	'cloudflare.disconnect': {
		method: 'POST',
		path: '/cloudflare/disconnect',
		description: "Revoke and forget this account's Cloudflare grant.",
		riskLevel: 'destructive',
		empty: false,
	},
	'cloudflare.setProxy': {
		method: 'POST',
		path: '/cloudflare/setProxy/{domain}',
		description: "Set `proxied` on the domain's Cloudflare DNS records.",
		riskLevel: 'destructive',
		empty: false,
	},
	'cloudflare.listRecords': {
		method: 'GET',
		path: '/cloudflare/getRecords/{domain}',
		description:
			"The domain's DNS records **as Cloudflare currently holds them**, each with its `proxied` flag and whether it is `proxiable` at all.",
		riskLevel: 'read',
		empty: false,
	},
	'cloudflare.preview': {
		method: 'GET',
		path: '/cloudflare/preview/{domain}',
		description:
			'Which DNS records we would create in Cloudflare for this domain, and which we would drop, **without queueing anything**.',
		riskLevel: 'read',
		empty: false,
	},
	'cloudflare.getZone': {
		method: 'GET',
		path: '/cloudflare/getZone/{domain}',
		description:
			'What **Cloudflare** says about the zone right now \u2014 status, paused, its nameservers, activation date \u2014 as opposed to what our queue row remembers.',
		riskLevel: 'read',
		empty: false,
	},
	'cloudflare.getZoneSettings': {
		method: 'GET',
		path: '/cloudflare/getZoneSettings/{domain}',
		description:
			'The Cloudflare zone settings worth caring about post-migration: `ssl`, `always_use_https`, `automatic_https_rewrites`, `min_tls_version`, `development_mode`, `cache_level`.',
		riskLevel: 'read',
		empty: false,
	},
	'cloudflare.updateZoneSettings': {
		method: 'POST',
		path: '/cloudflare/setZoneSettings/{domain}',
		description: 'Set one or more of the allowlisted zone settings.',
		riskLevel: 'destructive',
		empty: false,
	},
	'cloudflare.createRecord': {
		method: 'POST',
		path: '/cloudflare/createRecord/{domain}',
		description: "Create a DNS record in the domain's Cloudflare zone.",
		riskLevel: 'destructive',
		empty: false,
	},
	'cloudflare.updateRecord': {
		method: 'POST',
		path: '/cloudflare/editRecord/{domain}/{recordId}',
		description: "Update a DNS record in the domain's Cloudflare zone.",
		riskLevel: 'destructive',
		empty: false,
	},
	'cloudflare.deleteRecord': {
		method: 'POST',
		path: '/cloudflare/deleteRecord/{domain}/{recordId}',
		description: "Delete a DNS record from the domain's Cloudflare zone.",
		riskLevel: 'destructive',
		empty: false,
	},
	'linkinbio.get': {
		method: 'GET',
		path: '/linkinbio/get/{domain}',
		description:
			'The page on a domain: its public URL, plan and what the plan allows, profile, links in display order (with ids), social icons, appearance and settings.',
		riskLevel: 'read',
		empty: false,
	},
	'linkinbio.create': {
		method: 'POST',
		path: '/linkinbio/create/{domain}',
		description:
			'Turns on a free page served on the domain itself (plan PIXIELINKS2M1: up to 50 links; no scheduling, animation, passcode protection or analytics IDs).',
		riskLevel: 'destructive',
		empty: false,
	},
	'linkinbio.updateProfile': {
		method: 'POST',
		path: '/linkinbio/updateProfile/{domain}',
		description:
			'Only the fields sent change; an empty title or bio removes it.',
		riskLevel: 'write',
		empty: false,
	},
	'linkinbio.addLink': {
		method: 'POST',
		path: '/linkinbio/addLink/{domain}',
		description: 'Add a link without setting a schedule or access gate.',
		riskLevel: 'write',
		empty: false,
	},
	'linkinbio.updateLink': {
		method: 'POST',
		path: '/linkinbio/editLink/{domain}',
		description: 'Edit a link without changing its schedule or access rules.',
		riskLevel: 'write',
		empty: false,
	},
	'linkinbio.deleteLink': {
		method: 'POST',
		path: '/linkinbio/deleteLink/{domain}',
		description: 'Deletes a link with its image, animation and protection.',
		riskLevel: 'destructive',
		empty: false,
	},
	'linkinbio.reorderLinks': {
		method: 'POST',
		path: '/linkinbio/reorderLinks/{domain}',
		description:
			'`ids` lists every link id on the page, once each, in the order to show them.',
		riskLevel: 'write',
		empty: false,
	},
	'linkinbio.updateSocials': {
		method: 'POST',
		path: '/linkinbio/updateSocials/{domain}',
		description:
			'`location` (`top` or `bottom`) and `socials`, an object of email, instagram, facebook, tiktok, youtube, twitter and linkedin: a handle or a profile URL.',
		riskLevel: 'write',
		empty: false,
	},
	'linkinbio.updateAppearance': {
		method: 'POST',
		path: '/linkinbio/updateAppearance/{domain}',
		description:
			'Only the keys sent change; null resets one to the editor default.',
		riskLevel: 'write',
		empty: false,
	},
	'linkinbio.updateSettings': {
		method: 'POST',
		path: '/linkinbio/updateSettings/{domain}',
		description:
			'Change age gates, content warnings or tracking settings for the published page.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.updateAutoRenew': {
		method: 'POST',
		path: '/hosting/updateAutoRenew/{domain}',
		description: 'Turn hosting auto-renew on or off.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.setPhpVersion': {
		method: 'POST',
		path: '/hosting/setPhpVersion/{domain}',
		description: 'Set the PHP version.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.setWordPressVersion': {
		method: 'POST',
		path: '/hosting/setWordPressVersion/{domain}',
		description: 'Set the WordPress version.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.reissueSsl': {
		method: 'POST',
		path: '/hosting/reissueSsl/{domain}',
		description: 'Restart SSL issuance.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.setSearchVisibility': {
		method: 'POST',
		path: '/hosting/setSearchVisibility/{domain}',
		description: 'Show or hide the site from search engines.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listBackups': {
		method: 'GET',
		path: '/hosting/backups/{domain}',
		description: 'List backups.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.createBackup': {
		method: 'POST',
		path: '/hosting/createBackup/{domain}',
		description: 'Take an on-demand backup.',
		riskLevel: 'write',
		empty: false,
	},
	'hosting.deleteBackup': {
		method: 'POST',
		path: '/hosting/deleteBackup/{domain}',
		description: 'Delete an on-demand backup.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.restoreBackup': {
		method: 'POST',
		path: '/hosting/restoreBackup/{domain}',
		description: 'Restore from a backup.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.getStaging': {
		method: 'GET',
		path: '/hosting/getStaging/{domain}',
		description: 'Get the staging site.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.createStaging': {
		method: 'POST',
		path: '/hosting/createStaging/{domain}',
		description: 'Create a staging site.',
		riskLevel: 'write',
		empty: false,
	},
	'hosting.resetStaging': {
		method: 'POST',
		path: '/hosting/resetStaging/{domain}',
		description: 'Rebuild the staging site.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.publishStaging': {
		method: 'POST',
		path: '/hosting/publishStaging/{domain}',
		description: 'Publish staging to the live site.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.deleteStaging': {
		method: 'POST',
		path: '/hosting/deleteStaging/{domain}',
		description: 'Delete the staging site.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.setStagingGate': {
		method: 'POST',
		path: '/hosting/setStagingGate/{domain}',
		description:
			'Change staging access. Set your own password since the response hides it. Turning the gate off exposes the staging site.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.setStagingGuard': {
		method: 'POST',
		path: '/hosting/setStagingGuard/{domain}',
		description: 'Block or allow outbound email and API calls from staging.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.setStagingEnvironment': {
		method: 'POST',
		path: '/hosting/setStagingEnvironment/{domain}',
		description: 'Set the staging environment type.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ans.register': {
		method: 'POST',
		path: '/ans/register',
		description: 'Register an AI agent.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ans.advance': {
		method: 'POST',
		path: '/ans/advance/{agentId}',
		description:
			"One validation round: publishes the DNS records the registry wants now (challenge, then discovery records: SVCB or `_ans` TXT, plus `_ans-badge`; no TLSA, which is the operator's choice under the ANS specs) and asks it to check them.",
		riskLevel: 'destructive',
		empty: false,
	},
	'ans.list': {
		method: 'GET',
		path: '/ans/listAll',
		description:
			'Every agent registered from this account, newest first: agentId, ansName, host, version, status (in each agent: `PENDING_VALIDATION`, `PENDING_DNS`, `ACTIVE`, `REVOKED`, or `LEGACY` for a retired test registry) and certificate expiry.',
		riskLevel: 'read',
		empty: false,
	},
	'ans.get': {
		method: 'GET',
		path: '/ans/get/{agentId}',
		description: 'One agent, with status refreshed from the registry.',
		riskLevel: 'read',
		empty: false,
	},
	'ans.check': {
		method: 'GET',
		path: '/ans/check/{agentId}',
		description:
			"The independent check anyone can run, from public data only: discovery records, a transparency log we trust (only logs on Porkbun's allowlist count, ANS-6 section 4.2), the entry and its Merkle inclusion proof, the log's signed checkpoint, the certificate the host serves, and DANE.",
		riskLevel: 'read',
		empty: false,
	},
	'ans.revoke': {
		method: 'POST',
		path: '/ans/revoke/{agentId}',
		description: 'Revoke an AI agent.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ans.enableDnssec': {
		method: 'POST',
		path: '/ans/enableDnssec/{agentId}',
		description:
			"Signs the agent domain's zone and publishes the DS record at the registry in one step, so callers can authenticate the agent's DNS records and the registry records that they were DNSSEC-validated.",
		riskLevel: 'destructive',
		empty: false,
	},
	'ans.search': {
		method: 'POST',
		path: '/ans/search',
		description:
			"Search every active agent registered with Porkbun's ANS registry (the same index as https://porkbun.com/agents and https://find.ans.porkbun.com).",
		riskLevel: 'read',
		empty: false,
	},
	'ans.rotateIdentity': {
		method: 'POST',
		path: '/ans/rotateIdentity/{agentId}',
		description: "Re-issue an agent's identity certificate against a new key.",
		riskLevel: 'destructive',
		empty: false,
	},
	'ans.listCertificates': {
		method: 'GET',
		path: '/ans/certificates/{agentId}',
		description:
			"Get an agent's identity certificates (including the certificate itself).",
		riskLevel: 'read',
		empty: false,
	},
	'hosting.buildManifest': {
		method: 'POST',
		path: '/hosting/manifest/{domain}',
		description:
			'Build the Agent Presence Manifest without changing or publishing site files. This read operation does not accept markArtifacts.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.publishManifest': {
		method: 'POST',
		path: '/hosting/publishManifest/{domain}',
		description: 'Publish the signed agent manifest to the site.',
		riskLevel: 'destructive',
		empty: false,
	},
	'linkinbio.addScheduledLink': {
		method: 'POST',
		path: '/linkinbio/addLink/{domain}',
		description:
			'Add a link with a schedule or access restrictions. Publishing it affects the live page.',
		riskLevel: 'destructive',
		empty: false,
	},
	'linkinbio.setLinkVisibility': {
		method: 'POST',
		path: '/linkinbio/editLink/{domain}',
		description: 'Change link visibility, dates or access restrictions.',
		riskLevel: 'destructive',
		empty: false,
	},
} as const;
