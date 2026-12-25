import type { Route } from '../transport';

// https://api.gandi.net/docs/
export const routes = {
	'acme.getPrices': {
		method: 'GET',
		path: '/acme/catalog',
		query: [
			'country',
			'currency',
			'duration',
			'grid',
			'process',
			'provider',
			'sharing_id',
			'validation_type',
		],
		riskLevel: 'read',
		description: 'See what a certificate subscription costs per domain.',
	},
	'acme.quote': {
		method: 'POST',
		path: '/acme/quote',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'read',
		description:
			'Get the price of a certificate subscription for a list of domains. This only asks for a price.',
	},
	'acme.listSubscriptions': {
		method: 'GET',
		path: '/acme/subscriptions',
		query: [
			'created_at',
			'ends_at',
			'name',
			'provider',
			'sharing_id',
			'status',
			'validation_type',
			'years',
		],
		counted: true,
		riskLevel: 'read',
		description:
			'List the ACME certificate subscriptions of an organization. total says how many there are.',
	},
	'acme.createSubscription': {
		method: 'POST',
		path: '/acme/subscriptions',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Order an ACME certificate subscription. It is not free. It starts when its bill is paid.',
	},
	'acme.getSubscription': {
		method: 'GET',
		path: '/acme/subscriptions/{subscription_id}',
		query: ['sharing_id'],
		riskLevel: 'read',
		description:
			'Get one ACME subscription. The key that an ACME client signs in with (eab_hmac) shows as [set]: look at the subscription in the Gandi API itself for it.',
	},
	'acme.renameSubscription': {
		method: 'PATCH',
		path: '/acme/subscriptions/{subscription_id}',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'write',
		description: 'Change the name of an ACME subscription.',
	},
	'acme.deleteSubscription': {
		method: 'DELETE',
		path: '/acme/subscriptions/{subscription_id}',
		query: ['sharing_id'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an ACME subscription.',
	},
	'acme.listAccounts': {
		method: 'GET',
		path: '/acme/subscriptions/{subscription_id}/accounts',
		query: ['sharing_id'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the ACME accounts of a subscription. total says how many there are.',
	},
	'acme.getAccount': {
		method: 'GET',
		path: '/acme/subscriptions/{subscription_id}/accounts/{account_id}',
		query: ['sharing_id'],
		riskLevel: 'read',
		description: 'Get one ACME account of a subscription.',
	},
	'acme.listDomains': {
		method: 'GET',
		path: '/acme/subscriptions/{subscription_id}/domains',
		query: ['domain', 'sharing_id'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the domains of an ACME subscription. total says how many there are.',
	},
	'acme.updateDomains': {
		method: 'PATCH',
		path: '/acme/subscriptions/{subscription_id}/domains',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add domains to an ACME subscription or take them off. Added domains can cost money.',
	},
	'acme.getDomain': {
		method: 'GET',
		path: '/acme/subscriptions/{subscription_id}/domains/{domain_id}',
		query: ['sharing_id'],
		riskLevel: 'read',
		description: 'Get one domain of an ACME subscription.',
	},
	'billing.get': {
		method: 'GET',
		path: '/billing/info',
		riskLevel: 'read',
		description: 'See the prepaid balance and what is still to be paid.',
	},
	'billing.getForOrganization': {
		method: 'GET',
		path: '/billing/info/{sharing_id}',
		riskLevel: 'read',
		description: 'See the prepaid balance of one organization.',
	},
	'billing.getPrices': {
		method: 'GET',
		path: '/billing/price/{type}',
		query: [
			'active_phase',
			'country',
			'currency',
			'discounts',
			'duration_unit',
			'extension',
			'features',
			'grid',
			'lang',
			'max_duration',
			'name',
			'prices_at',
			'processes',
			'sharing_id',
			'page',
			'per_page',
		],
		counted: true,
		riskLevel: 'read',
		description:
			'Look up prices of domains, certificates, mailboxes, hosting and other products. This is one page: total says how many there are, and page gets the next ones.',
	},
	'certificates.previewValidation': {
		method: 'POST',
		path: '/certificate/dcv_params',
		body: 'json',
		riskLevel: 'read',
		description:
			'See which DNS record, file or email proves that you own a domain, before you order a certificate. It does not change your certificates.',
	},
	'certificates.list': {
		method: 'GET',
		path: '/certificate/issued-certs',
		query: [
			'cn',
			'cn__eq',
			'covered_cn',
			'package',
			'sort_by',
			'status',
			'page',
			'per_page',
			'sharing_id',
		],
		counted: true,
		riskLevel: 'read',
		description:
			'List certificates with status and end date. This is one page: total says how many there are, and page gets the next ones.',
	},
	'certificates.create': {
		method: 'POST',
		path: '/certificate/issued-certs',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Order a certificate. It is not always free. Give cn or csr. Every certificate is valid for one year, whatever duration says.',
	},
	'certificates.get': {
		method: 'GET',
		path: '/certificate/issued-certs/{id}',
		riskLevel: 'read',
		description: 'Get one certificate.',
	},
	'certificates.renew': {
		method: 'POST',
		path: '/certificate/issued-certs/{id}',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		description: 'Renew a certificate. This costs money for a paid package.',
	},
	'certificates.update': {
		method: 'PATCH',
		path: '/certificate/issued-certs/{id}',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		description: 'Issue a certificate again with another CSR or other names.',
	},
	'certificates.revoke': {
		method: 'DELETE',
		path: '/certificate/issued-certs/{id}',
		query: ['sharing_id'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke a certificate. Browsers stop trusting it, so sites that use it show a warning.',
	},
	'certificates.listTags': {
		method: 'GET',
		path: '/certificate/issued-certs/{id}/tags',
		riskLevel: 'read',
		description: 'List the tags of a certificate.',
	},
	'certificates.addTag': {
		method: 'POST',
		path: '/certificate/issued-certs/{id}/tags',
		body: 'json',
		riskLevel: 'write',
		description: 'Put a tag on a certificate.',
	},
	'certificates.replaceTags': {
		method: 'PUT',
		path: '/certificate/issued-certs/{id}/tags',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace all tags of a certificate. Tags you leave out are removed.',
	},
	'certificates.updateTags': {
		method: 'PATCH',
		path: '/certificate/issued-certs/{id}/tags',
		body: 'json',
		riskLevel: 'write',
		description: 'Add and remove tags of a certificate.',
	},
	'certificates.removeTags': {
		method: 'DELETE',
		path: '/certificate/issued-certs/{id}/tags',
		riskLevel: 'destructive',
		description: 'Remove all tags of a certificate.',
	},
	'certificates.getText': {
		method: 'GET',
		path: '/certificate/issued-certs/{id}/crt',
		reply: 'text',
		accept: 'text/plain',
		riskLevel: 'read',
		description:
			'Get the certificate itself as PEM text. The private key is not in it.',
	},
	'certificates.resendValidation': {
		method: 'PUT',
		path: '/certificate/issued-certs/{id}/dcv',
		query: ['sharing_id'],
		riskLevel: 'destructive',
		description:
			'Send the validation email of a certificate again. This works only when the validation method is email.',
	},
	'certificates.setValidationMethod': {
		method: 'PATCH',
		path: '/certificate/issued-certs/{id}/dcv',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change how the ownership of the domain is checked for a pending certificate.',
	},
	'certificates.getValidation': {
		method: 'POST',
		path: '/certificate/issued-certs/{id}/dcv_params',
		body: 'json',
		riskLevel: 'read',
		description:
			'See which DNS record, file or email proves the ownership for one certificate. It does not change your certificates.',
	},
	'certificatePackages.list': {
		method: 'GET',
		path: '/certificate/packages',
		query: [
			'category',
			'max_domains',
			'min_domains',
			'trustlogo',
			'warranty',
			'wildcard',
			'page',
			'per_page',
		],
		counted: true,
		riskLevel: 'read',
		description:
			'List the certificate products you can order. This is one page: total says how many there are, and page gets the next ones.',
	},
	'certificatePackages.get': {
		method: 'GET',
		path: '/certificate/packages/{name}',
		riskLevel: 'read',
		description: 'Get one certificate product.',
	},
	'certificatePackages.getIntermediate': {
		method: 'GET',
		path: '/certificate/pem/{type}',
		query: ['provider'],
		reply: 'text',
		accept: 'text/plain',
		riskLevel: 'read',
		description:
			'Get the intermediate certificate for standard or pro certificates, as PEM text. A server needs it beside your own certificate.',
	},
	'certificatePackages.getIntermediateFile': {
		method: 'GET',
		path: '/certificate/pem/-/{filename}',
		reply: 'text',
		accept: 'text/plain',
		riskLevel: 'read',
		description:
			'Get an intermediate certificate by its file name, as PEM text.',
	},
	'comments.get': {
		method: 'GET',
		path: '/comment/comments/{id}',
		riskLevel: 'read',
		description: 'Read your note on a Gandi product.',
	},
	'comments.set': {
		method: 'POST',
		path: '/comment/comments/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Write the note on a Gandi product. It takes the place of the note that is there.',
	},
	'comments.delete': {
		method: 'DELETE',
		path: '/comment/comments/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the note on a Gandi product.',
	},
	'domains.list': {
		method: 'GET',
		path: '/domain/domains',
		query: [
			'fqdn',
			'sort_by',
			'tld',
			'resellee_id',
			'nameserver',
			'page',
			'per_page',
			'sharing_id',
		],
		counted: true,
		riskLevel: 'read',
		description:
			'List your domains with their end dates and nameservers. This is one page: total says how many there are, and page gets the next ones.',
	},
	'domains.register': {
		method: 'POST',
		path: '/domain/domains',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Buy a domain name. This is not free: Gandi charges the prepaid account. Set dry_run to true first to only check the order. A premium name costs more: read the price in domains.checkAvailability before. mailbox_optin adds two mailboxes, free for the first year only.',
	},
	'domains.get': {
		method: 'GET',
		path: '/domain/domains/{domain}',
		riskLevel: 'read',
		description:
			'Get one domain: dates, status, nameservers, contacts and services. The transfer code stays out.',
	},
	'domains.delete': {
		method: 'DELETE',
		path: '/domain/domains/{domain}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a domain name. You lose the name, its site and its email. Gandi allows this only for some domains.',
	},
	'domains.resetTransferCode': {
		method: 'PUT',
		path: '/domain/domains/{domain}/authinfo',
		riskLevel: 'destructive',
		description:
			'Make a new transfer code for a domain. The old code stops working. Some registries refuse this. This plugin does not show the new code: find it in the Gandi admin.',
	},
	'domains.setAutorenew': {
		method: 'PATCH',
		path: '/domain/domains/{domain}/autorenew',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switch automatic renewal on or off. On, Gandi charges for each renewal. Off, the domain expires at its end date.',
	},
	'domains.getClaims': {
		method: 'GET',
		path: '/domain/domains/{domain}/claims',
		riskLevel: 'read',
		description: 'See trademark claims on a domain name.',
	},
	'domains.acceptClaims': {
		method: 'POST',
		path: '/domain/domains/{domain}/claims',
		riskLevel: 'destructive',
		description:
			'Accept the trademark notice of an ordered domain. The buyer must have read domains.getClaims, because this is a legal statement.',
	},
	'domainContacts.get': {
		method: 'GET',
		path: '/domain/domains/{domain}/contacts',
		riskLevel: 'read',
		description:
			'Get the owner, admin, technical and billing contact of a domain.',
	},
	'domainContacts.update': {
		method: 'PATCH',
		path: '/domain/domains/{domain}/contacts',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the admin, technical or billing contact of a domain. Give the whole contact.',
	},
	'domainContacts.updateOwner': {
		method: 'PUT',
		path: '/domain/domains/{domain}/contacts/owner',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Change the address, phone or email of the owner of a domain. Names can't be changed here: use domainOwner.change.",
	},
	'domains.getOrderStatus': {
		method: 'GET',
		path: '/domain/domains/{domain}/createstatus',
		moved: { step: 'DONE' },
		riskLevel: 'read',
		description:
			'See how far the order of a new domain is. step is DONE when the domain is registered.',
	},
	'dnssecKeys.list': {
		method: 'GET',
		path: '/domain/domains/{domain}/dnskeys',
		query: ['page', 'per_page'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the DNSSEC keys that the registry has for a domain. This is one page: total says how many there are, and page gets the next ones.',
	},
	'dnssecKeys.create': {
		method: 'POST',
		path: '/domain/domains/{domain}/dnskeys',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a DNSSEC key at the registry. A key that does not match the zone makes the domain unreachable.',
	},
	'dnssecKeys.replaceAll': {
		method: 'PUT',
		path: '/domain/domains/{domain}/dnskeys',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace all DNSSEC keys at the registry. Keys you leave out are removed, and a wrong key makes the domain unreachable.',
	},
	'dnssecKeys.delete': {
		method: 'DELETE',
		path: '/domain/domains/{domain}/dnskeys/{id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove one DNSSEC key at the registry.',
	},
	'glueRecords.list': {
		method: 'GET',
		path: '/domain/domains/{domain}/hosts',
		query: ['page', 'per_page'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the glue records of a domain: nameservers under the domain itself with their IP addresses. This is one page: total says how many there are, and page gets the next ones.',
	},
	'glueRecords.create': {
		method: 'POST',
		path: '/domain/domains/{domain}/hosts',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Create a glue record, so a nameserver under this domain can be found.',
	},
	'glueRecords.get': {
		method: 'GET',
		path: '/domain/domains/{domain}/hosts/{name}',
		riskLevel: 'read',
		description: 'Get one glue record.',
	},
	'glueRecords.update': {
		method: 'PUT',
		path: '/domain/domains/{domain}/hosts/{name}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the IP addresses of a glue record. The new list replaces the old one.',
	},
	'glueRecords.delete': {
		method: 'DELETE',
		path: '/domain/domains/{domain}/hosts/{name}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a glue record. Domains that use this nameserver can stop working.',
	},
	'nameservers.getLivednsStatus': {
		method: 'GET',
		path: '/domain/domains/{domain}/livedns',
		riskLevel: 'read',
		description: "See whether a domain uses Gandi's LiveDNS.",
	},
	'nameservers.useLivedns': {
		method: 'POST',
		path: '/domain/domains/{domain}/livedns',
		riskLevel: 'destructive',
		description:
			"Move a domain to Gandi's LiveDNS nameservers. Records at another DNS provider no longer count. From classic Gandi DNS the records are copied. Remove old DNSSEC keys at the registry first (dnssecKeys.list), or the domain stops working.",
	},
	'livednsDnssec.getStatus': {
		method: 'GET',
		path: '/domain/domains/{domain}/livedns/dnssec',
		mixed: true,
		riskLevel: 'read',
		description: 'See whether DNSSEC is on for a domain at LiveDNS.',
	},
	'livednsDnssec.enable': {
		method: 'POST',
		path: '/domain/domains/{domain}/livedns/dnssec',
		query: ['sharing_id'],
		riskLevel: 'destructive',
		description: 'Switch DNSSEC on for a domain at LiveDNS.',
	},
	'livednsDnssec.disable': {
		method: 'DELETE',
		path: '/domain/domains/{domain}/livedns/dnssec',
		query: ['sharing_id'],
		riskLevel: 'destructive',
		description: 'Switch DNSSEC off for a domain at LiveDNS.',
	},
	'nameservers.get': {
		method: 'GET',
		path: '/domain/domains/{domain}/nameservers',
		riskLevel: 'read',
		description: 'Get the nameservers of a domain.',
	},
	'nameservers.replace': {
		method: 'PUT',
		path: '/domain/domains/{domain}/nameservers',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Change the nameservers of a domain. The list replaces the old one. The site and email of the domain stop if the new servers don't have its records. Remove old DNSSEC keys at the registry first (dnssecKeys.list): with a key that does not fit the new servers the domain stops working.",
	},
	'domains.getRenewal': {
		method: 'GET',
		path: '/domain/domains/{domain}/renew',
		riskLevel: 'read',
		description: 'See whether and for how long a domain can be renewed.',
	},
	'domains.renew': {
		method: 'POST',
		path: '/domain/domains/{domain}/renew',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Renew a domain. This is not free: Gandi charges the prepaid account. Set dry_run to true first to only check the order.',
	},
	'domains.getRestore': {
		method: 'GET',
		path: '/domain/domains/{domain}/restore',
		riskLevel: 'read',
		description: 'See whether an expired domain can be restored.',
	},
	'domains.restore': {
		method: 'POST',
		path: '/domain/domains/{domain}/restore',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Buy back an expired domain. This is not free, and it often costs more than a renewal.',
	},
	'domains.listTags': {
		method: 'GET',
		path: '/domain/domains/{domain}/tags',
		riskLevel: 'read',
		description: 'List the tags of a domain.',
	},
	'domains.addTag': {
		method: 'POST',
		path: '/domain/domains/{domain}/tags',
		body: 'json',
		riskLevel: 'write',
		description: 'Put a tag on a domain.',
	},
	'domains.replaceTags': {
		method: 'PUT',
		path: '/domain/domains/{domain}/tags',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace all tags of a domain. Tags you leave out are removed.',
	},
	'domains.updateTags': {
		method: 'PATCH',
		path: '/domain/domains/{domain}/tags',
		body: 'json',
		riskLevel: 'write',
		description: 'Add and remove tags of a domain.',
	},
	'domains.removeTags': {
		method: 'DELETE',
		path: '/domain/domains/{domain}/tags',
		riskLevel: 'destructive',
		description: 'Remove all tags of a domain.',
	},
	'domains.setTransferLock': {
		method: 'PATCH',
		path: '/domain/domains/{domain}/status',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Lock or unlock a domain against transfers. An unlocked domain can be moved away from Gandi with its transfer code.',
	},
	'webRedirects.list': {
		method: 'GET',
		path: '/domain/domains/{domain}/webredirs',
		query: ['page', 'per_page'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the web redirects of a domain. This is one page: total says how many there are, and page gets the next ones.',
	},
	'webRedirects.create': {
		method: 'POST',
		path: '/domain/domains/{domain}/webredirs',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Send visitors of an address to another page. This also makes a DNS record. With override it replaces the record that is there.',
	},
	'webRedirects.get': {
		method: 'GET',
		path: '/domain/domains/{domain}/webredirs/{host}',
		riskLevel: 'read',
		description: 'Get one web redirect.',
	},
	'webRedirects.update': {
		method: 'PATCH',
		path: '/domain/domains/{domain}/webredirs/{host}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change where a web redirect goes.',
	},
	'webRedirects.delete': {
		method: 'DELETE',
		path: '/domain/domains/{domain}/webredirs/{host}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a web redirect. Visitors of that address no longer get to the target.',
	},
	'domains.resendReachabilityEmail': {
		method: 'PATCH',
		path: '/domain/domains/{domain}/reachability',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Send the email again that proves the owner of a domain can be reached.',
	},
	'domainTransfers.answerOutgoing': {
		method: 'POST',
		path: '/domain/domains/{domain}/transferout',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Accept or decline that a domain moves to another registrar. Accepted, the domain leaves Gandi and the mailboxes that came with it are lost.',
	},
	'domains.checkAvailability': {
		method: 'GET',
		path: '/domain/check',
		query: [
			'lang',
			'grid',
			'currency',
			'max_duration',
			'duration_unit',
			'country',
			'sharing_id',
			'extension',
			'name',
			'processes',
			'period',
		],
		riskLevel: 'read',
		description: 'See whether a domain name is free and what it costs.',
	},
	'tlds.list': {
		method: 'GET',
		path: '/domain/tlds',
		query: ['category', 'page', 'per_page'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the domain endings Gandi sells. This is one page: total says how many there are, and page gets the next ones.',
	},
	'tlds.get': {
		method: 'GET',
		path: '/domain/tlds/{name}',
		riskLevel: 'read',
		description:
			'Get the rules of one domain ending, such as what a transfer needs.',
	},
	'domainTransfers.start': {
		method: 'POST',
		path: '/domain/transferin',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Move a domain to Gandi. This is not free: Gandi charges the prepaid account. Set dry_run to true first to only check the order. mailbox_optin adds two mailboxes, free for the first year only.',
	},
	'domainTransfers.get': {
		method: 'GET',
		path: '/domain/transferin/{domain}',
		riskLevel: 'read',
		description: 'See how far a transfer to Gandi is. step is done at the end.',
	},
	'domainTransfers.restart': {
		method: 'PUT',
		path: '/domain/transferin/{domain}',
		riskLevel: 'destructive',
		description: 'Start a failed transfer to Gandi again.',
	},
	'domainTransfers.check': {
		method: 'POST',
		path: '/domain/transferin/{domain}/available',
		body: 'json',
		riskLevel: 'read',
		description: 'See whether a domain can be moved to Gandi.',
	},
	'domainTransfers.resendApproval': {
		method: 'POST',
		path: '/domain/transferin/{domain}/foa',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send the approval email of a transfer to the current owner again.',
	},
	'domainTransfers.setCode': {
		method: 'PUT',
		path: '/domain/transferin/{domain}/authinfo',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Give the transfer code of a waiting transfer. The transfer goes on with it.',
	},
	'domainOwner.getChange': {
		method: 'GET',
		path: '/domain/changeowner/{domain}',
		query: ['sharing_id'],
		riskLevel: 'read',
		description: 'See how far an ownership change is.',
	},
	'domainOwner.change': {
		method: 'POST',
		path: '/domain/changeowner/{domain}',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Start to give a domain to another owner. This is not always free, and both owners get emails. A domain of a Website Pack leaves that pack. In the first two months the pack is split and the domain is made unavailable.',
	},
	'domainOwner.resendApproval': {
		method: 'POST',
		path: '/domain/changeowner/{domain}/foa',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send the approval email of an ownership change to the current owner again.',
	},
	'linkedZones.listDomains': {
		method: 'GET',
		path: '/linkedzone/domains',
		query: ['sharing_id', 'page', 'per_page', 'name', 'zone_id'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the domains that share a linked zone. This is one page: total says how many there are, and page gets the next ones.',
	},
	'linkedZones.getDomain': {
		method: 'GET',
		path: '/linkedzone/domains/{domain}',
		riskLevel: 'read',
		description: 'See which linked zone a domain uses.',
	},
	'linkedZones.unlinkDomains': {
		method: 'PATCH',
		path: '/linkedzone/unlink/domains',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Take domains out of their linked zone. The answer lists what worked and what did not.',
	},
	'linkedZones.listTasks': {
		method: 'GET',
		path: '/linkedzone/tasks',
		query: ['page', 'per_page'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the jobs that put linked zones live or take them down. This is one page: total says how many there are, and page gets the next ones.',
	},
	'linkedZones.getTask': {
		method: 'GET',
		path: '/linkedzone/tasks/{task_id}',
		riskLevel: 'read',
		description: 'Get one job of a linked zone.',
	},
	'linkedZones.list': {
		method: 'GET',
		path: '/linkedzone/zones',
		query: ['sharing_id', 'page', 'per_page'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the linked zones: one set of DNS records for many domains. This is one page: total says how many there are, and page gets the next ones.',
	},
	'linkedZones.create': {
		method: 'POST',
		path: '/linkedzone/zones',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a linked zone. It has no effect until domains are linked and it is deployed.',
	},
	'linkedZones.get': {
		method: 'GET',
		path: '/linkedzone/zones/{zone_id}',
		query: ['sharing_id'],
		riskLevel: 'read',
		description: 'Get one linked zone with its records.',
	},
	'linkedZones.deploy': {
		method: 'POST',
		path: '/linkedzone/zones/{zone_id}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Put a linked zone live on all its domains, or take it down.',
	},
	'linkedZones.update': {
		method: 'PATCH',
		path: '/linkedzone/zones/{zone_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a linked zone. This changes the DNS records of all its domains. A record list replaces the old one.',
	},
	'linkedZones.delete': {
		method: 'DELETE',
		path: '/linkedzone/zones/{zone_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a linked zone.',
	},
	'linkedZones.linkDomains': {
		method: 'PATCH',
		path: '/linkedzone/zones/{zone_id}/link/domains',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make domains use the records of a linked zone. The answer lists what worked and what did not.',
	},
	'dnsZones.list': {
		method: 'GET',
		path: '/livedns/domains',
		query: ['page', 'per_page', 'sharing_id'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the domains with a zone at LiveDNS. Without sharing_id only those of your own organization come back. This is one page: total says how many there are, and page gets the next ones.',
	},
	'dnsZones.create': {
		method: 'POST',
		path: '/livedns/domains',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		description: 'Add a domain to LiveDNS, with records if you give them.',
	},
	'dnsZones.get': {
		method: 'GET',
		path: '/livedns/domains/{fqdn}',
		riskLevel: 'read',
		description: 'Get the settings of a zone at LiveDNS.',
	},
	'dnsZones.setAutomaticSnapshots': {
		method: 'PATCH',
		path: '/livedns/domains/{fqdn}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Choose whether LiveDNS saves a snapshot each time records change. Off, there is nothing to go back to after a mistake.',
	},
	'dnsRecords.list': {
		method: 'GET',
		path: '/livedns/domains/{fqdn}/records',
		query: ['page', 'per_page', 'rrset_type', 'sort_by'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the DNS records of a domain. This is one page: total says how many there are, and page gets the next ones.',
	},
	'dnsRecords.create': {
		method: 'POST',
		path: '/livedns/domains/{fqdn}/records',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a DNS record. Gandi refuses it when a record with this name and type is there.',
	},
	'dnsRecords.replaceAll': {
		method: 'PUT',
		path: '/livedns/domains/{fqdn}/records',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace every DNS record of a domain. Records you leave out are gone, and with them the site or email that used them. Read every page of dnsRecords.list first: a record you have not seen is a record you delete.',
	},
	'dnsRecords.deleteAll': {
		method: 'DELETE',
		path: '/livedns/domains/{fqdn}/records',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete every DNS record of a domain. The site and email of the domain stop.',
	},
	'dnsRecords.listByName': {
		method: 'GET',
		path: '/livedns/domains/{fqdn}/records/{rrset_name}',
		riskLevel: 'read',
		description: 'List the DNS records with one name, such as www.',
	},
	'dnsRecords.createForName': {
		method: 'POST',
		path: '/livedns/domains/{fqdn}/records/{rrset_name}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a DNS record under a name. Gandi refuses it when a record with this name and type is there.',
	},
	'dnsRecords.replaceByName': {
		method: 'PUT',
		path: '/livedns/domains/{fqdn}/records/{rrset_name}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace all DNS records with one name. Types you leave out are gone.',
	},
	'dnsRecords.deleteByName': {
		method: 'DELETE',
		path: '/livedns/domains/{fqdn}/records/{rrset_name}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete all DNS records with one name, of every type.',
	},
	'dnsRecords.get': {
		method: 'GET',
		path: '/livedns/domains/{fqdn}/records/{rrset_name}/{rrset_type}',
		riskLevel: 'read',
		description: 'Get the DNS record with one name and type.',
	},
	'dnsRecords.createForType': {
		method: 'POST',
		path: '/livedns/domains/{fqdn}/records/{rrset_name}/{rrset_type}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a DNS record with this name and type. Gandi refuses it when it is there.',
	},
	'dnsRecords.replace': {
		method: 'PUT',
		path: '/livedns/domains/{fqdn}/records/{rrset_name}/{rrset_type}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Set all values of one DNS record. The old values are gone.',
	},
	'dnsRecords.changeValues': {
		method: 'PATCH',
		path: '/livedns/domains/{fqdn}/records/{rrset_name}/{rrset_type}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Add values to a DNS record or take some out. The other values stay. When none is left, the record is gone.',
	},
	'dnsRecords.delete': {
		method: 'DELETE',
		path: '/livedns/domains/{fqdn}/records/{rrset_name}/{rrset_type}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the DNS record with one name and type.',
	},
	'dnsZones.getNameservers': {
		method: 'GET',
		path: '/livedns/domains/{fqdn}/nameservers',
		riskLevel: 'read',
		description: 'Get the nameservers that the zone at LiveDNS names.',
	},
	'zoneKeys.list': {
		method: 'GET',
		path: '/livedns/domains/{fqdn}/keys',
		riskLevel: 'read',
		description: 'List the DNSSEC keys LiveDNS signs a zone with.',
	},
	'zoneKeys.create': {
		method: 'POST',
		path: '/livedns/domains/{fqdn}/keys',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a DNSSEC key for a zone. LiveDNS handles the key itself.',
	},
	'zoneKeys.get': {
		method: 'GET',
		path: '/livedns/domains/{fqdn}/keys/{id}',
		riskLevel: 'read',
		description: 'Get one DNSSEC key of a zone.',
	},
	'zoneKeys.restore': {
		method: 'PATCH',
		path: '/livedns/domains/{fqdn}/keys/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Bring back a deleted DNSSEC key of a zone.',
	},
	'zoneKeys.delete': {
		method: 'DELETE',
		path: '/livedns/domains/{fqdn}/keys/{id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Delete a DNSSEC key of a zone. If the registry still has it, the domain becomes unreachable. zoneKeys.restore brings it back.',
	},
	'secondaryServers.list': {
		method: 'GET',
		path: '/livedns/domains/{fqdn}/axfr/slaves',
		riskLevel: 'read',
		description:
			'List the IP addresses of the secondary DNS servers of a zone.',
	},
	'secondaryServers.add': {
		method: 'PUT',
		path: '/livedns/domains/{fqdn}/axfr/slaves/{ip}',
		riskLevel: 'destructive',
		description: 'Let a server at this IP address copy the whole zone.',
	},
	'secondaryServers.remove': {
		method: 'DELETE',
		path: '/livedns/domains/{fqdn}/axfr/slaves/{ip}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Stop a server from copying the zone. Its copy gets old.',
	},
	'tsigKeys.listForDomain': {
		method: 'GET',
		path: '/livedns/domains/{fqdn}/axfr/tsig',
		riskLevel: 'read',
		description: 'List the TSIG keys a zone uses.',
	},
	'tsigKeys.attach': {
		method: 'PUT',
		path: '/livedns/domains/{fqdn}/axfr/tsig/{id}',
		query: ['sharing_id'],
		riskLevel: 'destructive',
		description:
			'Let a TSIG key copy a zone. Who has the secret can read all its records.',
	},
	'tsigKeys.detach': {
		method: 'DELETE',
		path: '/livedns/domains/{fqdn}/axfr/tsig/{id}',
		query: ['sharing_id'],
		empty: true,
		riskLevel: 'destructive',
		description:
			'Take a TSIG key off a zone. Servers that sign with it no longer get the zone.',
	},
	'dnsSnapshots.list': {
		method: 'GET',
		path: '/livedns/domains/{fqdn}/snapshots',
		query: ['page', 'per_page', 'automatic', 'sort_by'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the saved copies of a zone. This is one page: total says how many there are, and page gets the next ones.',
	},
	'dnsSnapshots.create': {
		method: 'POST',
		path: '/livedns/domains/{fqdn}/snapshots',
		body: 'json',
		riskLevel: 'write',
		description:
			'Save a copy of a zone as it is now. Do this before a big change.',
	},
	'dnsSnapshots.get': {
		method: 'GET',
		path: '/livedns/domains/{fqdn}/snapshots/{id}',
		riskLevel: 'read',
		description: 'Get a saved copy of a zone with its records.',
	},
	'dnsSnapshots.rename': {
		method: 'PATCH',
		path: '/livedns/domains/{fqdn}/snapshots/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the name of a saved copy.',
	},
	'dnsSnapshots.delete': {
		method: 'DELETE',
		path: '/livedns/domains/{fqdn}/snapshots/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a saved copy of a zone.',
	},
	'dnsRecords.addVerification': {
		method: 'POST',
		path: '/livedns/domains/{fqdn}/verification/{rrset_name}/{rrset_type}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add values to a TXT or CNAME record to prove to another service that you own the domain.',
	},
	'tsigKeys.list': {
		method: 'GET',
		path: '/livedns/axfr/tsig',
		query: ['sharing_id'],
		riskLevel: 'read',
		description:
			'List the TSIG keys for zone copies. Their secrets show as [set].',
	},
	'tsigKeys.create': {
		method: 'POST',
		path: '/livedns/axfr/tsig',
		query: ['sharing_id'],
		riskLevel: 'write',
		description:
			'Create a TSIG key that a secondary DNS server signs with. Gandi makes the secret. The reply hides the secret. GET /livedns/axfr/tsig/{id} of the Gandi API itself has it.',
	},
	'tsigKeys.get': {
		method: 'GET',
		path: '/livedns/axfr/tsig/{id}',
		query: ['sharing_id'],
		riskLevel: 'read',
		description: 'Get one TSIG key. Its secret shows as [set].',
	},
	'dnsZones.getDefaultNameservers': {
		method: 'GET',
		path: '/livedns/nameservers/{fqdn}',
		riskLevel: 'read',
		description:
			'Get the LiveDNS nameservers that Gandi gives to a domain name.',
	},
	'dnsRecords.listTypes': {
		method: 'GET',
		path: '/livedns/dns/rrtypes',
		riskLevel: 'read',
		description: 'List the DNS record types LiveDNS knows.',
	},
	'mailDomains.list': {
		method: 'GET',
		path: '/mailbox/domains',
		query: ['page', 'per_page'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the domains you can use for mailboxes. This is one page: total says how many there are, and page gets the next ones.',
	},
	'mailDomains.get': {
		method: 'GET',
		path: '/mailbox/domains/{domain}',
		riskLevel: 'read',
		description:
			'See which DNS records a domain needs for email and which of them are right.',
	},
	'mailDomains.validate': {
		method: 'POST',
		path: '/mailbox/domains/{domain}/validate',
		body: 'json',
		riskLevel: 'write',
		description:
			'Ask Gandi to look at the DNS records for email. Mailboxes of the domain work after this check passes.',
	},
	'mailForwards.list': {
		method: 'GET',
		path: '/mailbox/forwards',
		query: ['search', 'sort_by', 'sharing_id', 'page', 'per_page'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the forwarding addresses. This is one page: total says how many there are, and page gets the next ones.',
	},
	'mailForwards.create': {
		method: 'POST',
		path: '/mailbox/forwards',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Forward email of an address to other addresses. The domain needs a mailbox first.',
	},
	'mailForwards.update': {
		method: 'PUT',
		path: '/mailbox/forwards/{source}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change where an address forwards to. The list replaces the old one.',
	},
	'mailForwards.delete': {
		method: 'DELETE',
		path: '/mailbox/forwards/{source}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a forwarding address. Email to it no longer arrives.',
	},
	'mailboxes.list': {
		method: 'GET',
		path: '/mailbox/mailboxes',
		query: [
			'search',
			'domain_part',
			'local_part',
			'address',
			'sort_by',
			'sharing_id',
			'page',
			'per_page',
		],
		counted: true,
		riskLevel: 'read',
		description:
			'List the mailboxes with size used and end date. This is one page: total says how many there are, and page gets the next ones.',
	},
	'mailboxes.create': {
		method: 'POST',
		path: '/mailbox/mailboxes',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a mailbox. It needs a free slot: see mailSlots.getUsage. The person needs the password you set here. For a domain on LiveDNS Gandi adds its mail records to the live zone by itself, MX records too, so email that another provider receives now can go to Gandi. See mailDomains.get first. The alias * catches every address of the domain that nobody else has.',
	},
	'mailboxes.get': {
		method: 'GET',
		path: '/mailbox/mailboxes/{email}',
		query: ['sharing_id'],
		riskLevel: 'read',
		description: 'Get one mailbox: size, aliases, auto-reply and end date.',
	},
	'mailboxes.update': {
		method: 'PATCH',
		path: '/mailbox/mailboxes/{email}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Change a mailbox: size, password, aliases, spam filter, automatic renewal or auto-reply. An auto-reply answers everybody who writes. The alias * catches every address of the domain that nobody else has.',
	},
	'mailboxes.delete': {
		method: 'DELETE',
		path: '/mailbox/mailboxes/{email}',
		query: ['sharing_id'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a mailbox with all its email for good. Its slot becomes free again.',
	},
	'mailboxes.renew': {
		method: 'POST',
		path: '/mailbox/mailboxes/{email}/renew',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Renew a mailbox. This is not free. Set dry_run to true first to only check the order.',
	},
	'mailSlots.listProducts': {
		method: 'GET',
		path: '/mailbox/products',
		query: ['sharing_id'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the mailbox products you can buy. total says how many there are.',
	},
	'mailSlots.buy': {
		method: 'POST',
		path: '/mailbox/products',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Buy slots for new mailboxes. This is not free.',
	},
	'mailSlots.getUsage': {
		method: 'GET',
		path: '/mailbox/quotas',
		query: ['sharing_id'],
		riskLevel: 'read',
		description: 'See how many mailboxes you have used and how many are left.',
	},
	'mailSlots.list': {
		method: 'GET',
		path: '/mailbox/slots',
		query: [
			'webhosting_pack',
			'refundable',
			'config_name',
			'last_paid_duration',
			'expires_at_gte',
			'expires_at_lte',
			'sort_by',
			'sharing_id',
			'page',
			'per_page',
		],
		counted: true,
		riskLevel: 'read',
		description:
			'List the mailbox slots you have bought. This is one page: total says how many there are, and page gets the next ones.',
	},
	'mailSlots.get': {
		method: 'GET',
		path: '/mailbox/slots/{slot_id}',
		riskLevel: 'read',
		description: 'Get one mailbox slot.',
	},
	'organizations.getUser': {
		method: 'GET',
		path: '/organization/user-info',
		riskLevel: 'read',
		description: 'Get the user that the access token belongs to.',
	},
	'organizations.list': {
		method: 'GET',
		path: '/organization/organizations',
		query: ['permission', 'name', 'type', 'sort_by'],
		riskLevel: 'read',
		description:
			'List the organizations you can use. Their id is what sharing_id takes.',
	},
	'organizations.create': {
		method: 'POST',
		path: '/organization/organizations',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create an organization, such as a company, that can own and pay for products.',
	},
	'organizations.get': {
		method: 'GET',
		path: '/organization/organizations/{org_id}',
		riskLevel: 'read',
		description: 'Get one organization.',
	},
	'organizations.update': {
		method: 'PATCH',
		path: '/organization/organizations/{org_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Change the name, address or tax details of an organization. They show on its invoices. reseller can't be switched off again.",
	},
	'organizations.delete': {
		method: 'DELETE',
		path: '/organization/organizations/{org_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an organization. Gandi refuses this when it owns a product or has a balance.',
	},
	'customers.list': {
		method: 'GET',
		path: '/organization/organizations/{org_id}/customers',
		query: ['permission', 'name', 'sort_by', 'page', 'per_page'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the customers of a reseller organization. This is one page: total says how many there are, and page gets the next ones.',
	},
	'customers.create': {
		method: 'POST',
		path: '/organization/organizations/{org_id}/customers',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a customer to a reseller organization.',
	},
	'customers.get': {
		method: 'GET',
		path: '/organization/organizations/{org_id}/customers/{id}',
		riskLevel: 'read',
		description: 'Get one customer.',
	},
	'customers.update': {
		method: 'PATCH',
		path: '/organization/organizations/{org_id}/customers/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Change the details of a customer. With sync_contact_email the new email can also become the owner email of the customer's domains.",
	},
	'customers.delete': {
		method: 'DELETE',
		path: '/organization/organizations/{org_id}/customers/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a customer. Gandi refuses this when the customer owns a product.',
	},
	'customers.release': {
		method: 'POST',
		path: '/organization/organizations/{org_id}/action',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Release a customer from your reseller organization. You no longer manage that customer.',
	},
	'hostingApps.list': {
		method: 'GET',
		path: '/simplehosting/applications',
		query: [
			'database',
			'language',
			'name',
			'sort_by',
			'sharing_id',
			'page',
			'per_page',
		],
		counted: true,
		riskLevel: 'read',
		description:
			'List the applications you can install on web hosting, such as WordPress. This is one page: total says how many there are, and page gets the next ones.',
	},
	'hostingApps.get': {
		method: 'GET',
		path: '/simplehosting/applications/{application_name}',
		riskLevel: 'read',
		description: 'Get one application with the settings it needs.',
	},
	'hosting.list': {
		method: 'GET',
		path: '/simplehosting/instances',
		query: [
			'fqdn',
			'name',
			'size',
			'sort_by',
			'status',
			'sharing_id',
			'page',
			'per_page',
		],
		counted: true,
		riskLevel: 'read',
		description:
			'List the web hosting instances. This is one page: total says how many there are, and page gets the next ones.',
	},
	'hosting.create': {
		method: 'POST',
		path: '/simplehosting/instances',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Buy a web hosting instance. This is not free. Set dry_run to true first to only check the order.',
	},
	'hosting.get': {
		method: 'GET',
		path: '/simplehosting/instances/{instance_id}',
		riskLevel: 'read',
		description: 'Get one web hosting instance.',
	},
	'hosting.update': {
		method: 'PATCH',
		path: '/simplehosting/instances/{instance_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a web hosting instance. Another size, a booster or more storage costs money, and storage can only grow.',
	},
	'hosting.delete': {
		method: 'DELETE',
		path: '/simplehosting/instances/{instance_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a web hosting instance with its sites, files and databases.',
	},
	'hosting.runAction': {
		method: 'POST',
		path: '/simplehosting/instances/{instance_id}/action',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Restart an instance, open its emergency console or reset the database password. Sites that use the old database password stop.',
	},
	'hosting.getUsage': {
		method: 'GET',
		path: '/simplehosting/instances/{instance_id}/usage',
		riskLevel: 'read',
		description:
			'See how much disk space an instance has and how much it uses.',
	},
	'hostingSites.list': {
		method: 'GET',
		path: '/simplehosting/instances/{instance_id}/vhosts',
		query: ['fqdn', 'sort_by', 'status', 'page', 'per_page'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the sites of a web hosting instance. This is one page: total says how many there are, and page gets the next ones.',
	},
	'hostingSites.create': {
		method: 'POST',
		path: '/simplehosting/instances/{instance_id}/vhosts',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a site to a web hosting instance. It can change the DNS records of the domain and install an application.',
	},
	'hostingSites.get': {
		method: 'GET',
		path: '/simplehosting/instances/{instance_id}/vhosts/{vhost_fqdn}',
		riskLevel: 'read',
		description: 'Get one site of an instance.',
	},
	'hostingSites.update': {
		method: 'PATCH',
		path: '/simplehosting/instances/{instance_id}/vhosts/{vhost_fqdn}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change a site: application, HTTPS or DNS records.',
	},
	'hostingSites.delete': {
		method: 'DELETE',
		path: '/simplehosting/instances/{instance_id}/vhosts/{vhost_fqdn}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a site of an instance.',
	},
	'hostingSites.clearCache': {
		method: 'DELETE',
		path: '/simplehosting/instances/{instance_id}/vhosts/{vhost_fqdn}/cache',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Empty the cache of a site. Pages load slower until it fills again.',
	},
	'domainTemplates.list': {
		method: 'GET',
		path: '/template/templates',
		query: ['page', 'per_page'],
		counted: true,
		riskLevel: 'read',
		description:
			'List the templates: sets of DNS records, nameservers, mailboxes and redirects for a domain. This is one page: total says how many there are, and page gets the next ones.',
	},
	'domainTemplates.create': {
		method: 'POST',
		path: '/template/templates',
		query: ['sharing_id'],
		body: 'json',
		riskLevel: 'write',
		description: 'Create a template. It has no effect until you apply it.',
	},
	'domainTemplates.get': {
		method: 'GET',
		path: '/template/templates/{id}',
		riskLevel: 'read',
		description: 'Get one template.',
	},
	'domainTemplates.apply': {
		method: 'POST',
		path: '/template/templates/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Apply a template to a domain. It can replace the DNS records, nameservers and redirects of the domain. object_id is the id of the domain from domains.list, not its name.',
	},
	'domainTemplates.update': {
		method: 'PATCH',
		path: '/template/templates/{id}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description: 'Change a template. payload replaces the whole old payload.',
	},
	'domainTemplates.delete': {
		method: 'DELETE',
		path: '/template/templates/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a template.',
	},
	'domainTemplates.getRun': {
		method: 'GET',
		path: '/template/dispatch/{id}',
		riskLevel: 'read',
		description:
			'See how far a template is on a domain. A state of 20 or more is the end: 20 is done, 30 is an error.',
	},
} as const satisfies Record<string, Route>;
