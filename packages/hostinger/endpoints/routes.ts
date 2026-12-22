// https://github.com/hostinger/api/blob/main/openapi.json
export const routes = {
	'billing.listCatalogItems': {
		method: 'GET',
		path: '/api/billing/v1/catalog',
		description: 'Retrieve catalog items available for order.',
		riskLevel: 'read',
		empty: false,
	},
	'billing.createPurchaseOrder': {
		method: 'POST',
		path: '/api/billing/v1/orders',
		description:
			'Buy catalog items. Hostinger automatically charges the default payment method unless you choose another. HTTP 202 means payment is processing. Check billing.listSubscriptions before ordering again.',
		riskLevel: 'destructive',
		empty: false,
	},
	'billing.claimPromotion': {
		method: 'POST',
		path: '/api/billing/v1/promotions/{promotionCode}/claim',
		description:
			'Claims a promotion for the current account and creates a trial subscription.',
		riskLevel: 'destructive',
		empty: false,
	},
	'billing.listPromotions': {
		method: 'GET',
		path: '/api/billing/v1/promotions',
		description:
			'Returns trial promotions the current account can claim right now.',
		riskLevel: 'read',
		empty: false,
	},
	'billing.listSubscriptions': {
		method: 'GET',
		path: '/api/billing/v1/subscriptions',
		description:
			'Retrieve a list of all subscriptions associated with your account.',
		riskLevel: 'read',
		empty: false,
	},
	'billing.disableAutoRenewal': {
		method: 'DELETE',
		path: '/api/billing/v1/subscriptions/{subscriptionId}/auto-renewal/disable',
		description: 'Disable auto-renewal for a subscription.',
		riskLevel: 'destructive',
		empty: false,
	},
	'billing.enableAutoRenewal': {
		method: 'PATCH',
		path: '/api/billing/v1/subscriptions/{subscriptionId}/auto-renewal/enable',
		description: 'Enable auto-renewal for a subscription.',
		riskLevel: 'destructive',
		empty: false,
	},
	'billing.renewSubscription': {
		method: 'POST',
		path: '/api/billing/v1/subscriptions/{subscriptionId}/renew',
		description:
			'Renew and charge the selected or default payment method automatically. HTTP 202 means payment is processing. Check billing.listSubscriptions before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'billing.estimateUpgrade': {
		method: 'POST',
		path: '/api/billing/v1/subscriptions/{subscriptionId}/upgrade/estimate',
		description:
			'Estimate the price of upgrading a subscription to another plan.',
		riskLevel: 'read',
		empty: false,
	},
	'billing.upgradeSubscription': {
		method: 'POST',
		path: '/api/billing/v1/subscriptions/{subscriptionId}/upgrade',
		description:
			'Charge the price difference for a subscription upgrade using the selected or default payment method. HTTP 202 means pending payment. Check billing.listSubscriptions.',
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.checkPropagation': {
		method: 'GET',
		path: '/api/dns/v1/propagation/{domain}/{type}',
		description:
			'Check whether a DNS record of a domain or host name has propagated to public resolvers around the world.',
		riskLevel: 'read',
		empty: false,
	},
	'dns.getSnapshot': {
		method: 'GET',
		path: '/api/dns/v1/snapshots/{domain}/{snapshotId}',
		description:
			'Retrieve particular DNS snapshot with contents of DNS zone records.',
		riskLevel: 'read',
		empty: false,
	},
	'dns.listSnapshots': {
		method: 'GET',
		path: '/api/dns/v1/snapshots/{domain}',
		description: 'Retrieve DNS snapshots for a domain.',
		riskLevel: 'read',
		empty: false,
	},
	'dns.restoreSnapshot': {
		method: 'POST',
		path: '/api/dns/v1/snapshots/{domain}/{snapshotId}/restore',
		description:
			'Overwrite the current DNS zone with the selected snapshot. Newer records will be lost.',
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.listRecords': {
		method: 'GET',
		path: '/api/dns/v1/zones/{domain}',
		description: 'Retrieve DNS zone records for a specific domain.',
		riskLevel: 'read',
		empty: false,
	},
	'dns.deleteRecords': {
		method: 'DELETE',
		path: '/api/dns/v1/zones/{domain}',
		description:
			'Delete matching records. Without content this removes every record of that name and type, including SPF entries in TXT records.',
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.addRecord': {
		method: 'POST',
		path: '/api/dns/v1/zones/{domain}/records',
		description: 'Add one DNS record to the selected domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.updateRecord': {
		method: 'PATCH',
		path: '/api/dns/v1/zones/{domain}/records',
		description:
			'Replace the value of exactly one DNS record of the selected domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.resetRecords': {
		method: 'POST',
		path: '/api/dns/v1/zones/{domain}/reset',
		description:
			'Restore DNS defaults. Mail records are reset too unless explicitly preserved.',
		riskLevel: 'destructive',
		empty: false,
	},
	'dns.validateRecords': {
		method: 'POST',
		path: '/api/dns/v1/zones/{domain}/validate',
		description:
			'Validate DNS records prior to update for the selected domain.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.suggestNamesFromDescription': {
		method: 'POST',
		path: '/api/domains/v1/availability/alternatives-from-description',
		description:
			'Suggest available domain names based on a free-text description of your project.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.suggestNamesFromDomain': {
		method: 'POST',
		path: '/api/domains/v1/availability/alternatives-from-domain',
		description:
			'Suggest available domain names based on a domain name you already have in mind.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.checkAvailability': {
		method: 'POST',
		path: '/api/domains/v1/availability',
		description: 'Check availability of domain names across multiple TLDs.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.deleteFolder': {
		method: 'DELETE',
		path: '/api/domains/v1/folders/{folderId}',
		description:
			'Delete the folder and remove its domain assignments. Domains remain registered.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.updateFolder': {
		method: 'PATCH',
		path: '/api/domains/v1/folders/{folderId}',
		description:
			'Rename a domain folder or change its position in the folder list.',
		riskLevel: 'write',
		empty: false,
	},
	'domains.addToFolder': {
		method: 'POST',
		path: '/api/domains/v1/folders/{folderId}/domains',
		description: 'Add domains to a domain folder.',
		riskLevel: 'write',
		empty: false,
	},
	'domains.removeFromFolder': {
		method: 'DELETE',
		path: '/api/domains/v1/folders/{folderId}/domains',
		description: 'Remove domains from a domain folder.',
		riskLevel: 'write',
		empty: false,
	},
	'domains.listFolders': {
		method: 'GET',
		path: '/api/domains/v1/folders',
		description: 'Retrieve the domain folders of your account.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.createFolder': {
		method: 'POST',
		path: '/api/domains/v1/folders',
		description: 'Create a domain folder.',
		riskLevel: 'write',
		empty: false,
	},
	'domains.getForwarding': {
		method: 'GET',
		path: '/api/domains/v1/forwarding/{domain}',
		description: 'Retrieve domain forwarding data.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.updateForwarding': {
		method: 'PUT',
		path: '/api/domains/v1/forwarding/{domain}',
		description:
			'Edit forwarding. This changes the domain nameservers and replaces root A and AAAA records.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.deleteForwarding': {
		method: 'DELETE',
		path: '/api/domains/v1/forwarding/{domain}',
		description: 'Delete domain forwarding data.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.createForwarding': {
		method: 'POST',
		path: '/api/domains/v1/forwarding',
		description:
			'Configure forwarding. This changes the domain nameservers and replaces root A and AAAA records.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.getPendingVerification': {
		method: 'GET',
		path: '/api/domains/v1/irtp/{domain}',
		description: 'Retrieve a pending IRTP verification for a domain.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.cancelVerification': {
		method: 'DELETE',
		path: '/api/domains/v1/irtp/{domain}',
		description: 'Cancel a pending IRTP verification.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.getIncomingMove': {
		method: 'GET',
		path: '/api/domains/v1/move/incoming/{domain}',
		description: 'Retrieve the incoming move for a specified domain.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.acceptMove': {
		method: 'PUT',
		path: '/api/domains/v1/move/incoming/{domain}',
		description: 'Accept an incoming move for a specified domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.rejectMove': {
		method: 'DELETE',
		path: '/api/domains/v1/move/incoming/{domain}',
		description: 'Reject an incoming move for a specified domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.listIncomingMoves': {
		method: 'GET',
		path: '/api/domains/v1/move/incoming',
		description:
			'Retrieve all domains other Hostinger accounts are moving to your account.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.getOutgoingMove': {
		method: 'GET',
		path: '/api/domains/v1/move/outgoing/{domain}',
		description: 'Retrieve the outgoing move for a specified domain.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.startMove': {
		method: 'POST',
		path: '/api/domains/v1/move/outgoing/{domain}',
		description:
			'Initiate a move of a specified domain to another Hostinger account.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.cancelMove': {
		method: 'DELETE',
		path: '/api/domains/v1/move/outgoing/{domain}',
		description: 'Cancel an outgoing move for a specified domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.listOutgoingMoves': {
		method: 'GET',
		path: '/api/domains/v1/move/outgoing',
		description:
			'Retrieve all domains you are moving to other Hostinger accounts.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.claimFreeDomain': {
		method: 'POST',
		path: '/api/domains/v1/portfolio/claim',
		description:
			'Claim a free domain available on your account and register it.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.enableLock': {
		method: 'PUT',
		path: '/api/domains/v1/portfolio/{domain}/domain-lock',
		description: 'Enable domain lock for the domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.disableLock': {
		method: 'DELETE',
		path: '/api/domains/v1/portfolio/{domain}/domain-lock',
		description: 'Disable domain lock for the domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.get': {
		method: 'GET',
		path: '/api/domains/v1/portfolio/{domain}',
		description: 'Retrieve detailed information for specified domain.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.list': {
		method: 'GET',
		path: '/api/domains/v1/portfolio',
		description: 'Retrieve all domains associated with your account.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.purchase': {
		method: 'POST',
		path: '/api/domains/v1/portfolio',
		description:
			'Buy a domain. Hostinger automatically charges the selected or default payment method. HTTP 202 means payment is pending and registration has not started. After payment use domains.completeSetup instead of purchasing again.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.enablePrivacy': {
		method: 'PUT',
		path: '/api/domains/v1/portfolio/{domain}/privacy-protection',
		description: 'Enable privacy protection for the domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.disablePrivacy': {
		method: 'DELETE',
		path: '/api/domains/v1/portfolio/{domain}/privacy-protection',
		description: 'Disable privacy protection for the domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.getRenewalInfo': {
		method: 'GET',
		path: '/api/domains/v1/portfolio/{domain}/renewal',
		description:
			'Retrieve renewal information for a specified domain, including its status, current expiration date, whether it can be renewed, whether it is in its grace or redemption period, and when each of those periods ends.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.completeSetup': {
		method: 'POST',
		path: '/api/domains/v1/portfolio/{domain}/setup',
		description:
			'Register a domain you have already paid for but which has not been set up yet.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.updateNameservers': {
		method: 'PUT',
		path: '/api/domains/v1/portfolio/{domain}/nameservers',
		description:
			'Replace every nameserver. A change can interrupt DNS and email.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.claimFreeTransfer': {
		method: 'POST',
		path: '/api/domains/v1/transfers/claim',
		description:
			'Claim a free domain transfer available on your account and start the transfer.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.getTransfer': {
		method: 'GET',
		path: '/api/domains/v1/transfers/{domain}',
		description: 'Retrieve the transfer for a specified domain.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.listTransfers': {
		method: 'GET',
		path: '/api/domains/v1/transfers',
		description: 'Retrieve all domain transfers in your portfolio.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.startTransfer': {
		method: 'POST',
		path: '/api/domains/v1/transfers',
		description:
			'Start an inbound transfer using an already purchased transfer service. Unlock the domain and obtain its authorization code first. Check domains.listTransfers for completion.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.changeWhoisProfile': {
		method: 'PUT',
		path: '/api/domains/v1/whois/change',
		description: 'Change WHOIS contact profile for a domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.setDefaultWhoisProfile': {
		method: 'PUT',
		path: '/api/domains/v1/whois/default/{whoisId}',
		description: 'Set WHOIS contact profile as default.',
		riskLevel: 'write',
		empty: false,
	},
	'domains.clearDefaultWhoisProfile': {
		method: 'DELETE',
		path: '/api/domains/v1/whois/default/{whoisId}',
		description: 'Unset WHOIS contact profile as default.',
		riskLevel: 'write',
		empty: false,
	},
	'domains.getWhoisProfile': {
		method: 'GET',
		path: '/api/domains/v1/whois/{whoisId}',
		description: 'Retrieve a WHOIS contact profile.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.deleteWhoisProfile': {
		method: 'DELETE',
		path: '/api/domains/v1/whois/{whoisId}',
		description: 'Delete WHOIS contact profile.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.listWhoisProfiles': {
		method: 'GET',
		path: '/api/domains/v1/whois',
		description: 'Retrieve WHOIS contact profiles.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.createWhoisProfile': {
		method: 'POST',
		path: '/api/domains/v1/whois',
		description: 'Create WHOIS contact profile.',
		riskLevel: 'write',
		empty: false,
	},
	'domains.getWhoisProfileUsage': {
		method: 'GET',
		path: '/api/domains/v1/whois/{whoisId}/usage',
		description:
			'Retrieve domain list where provided WHOIS contact profile is used.',
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.listDiscounts': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/discounts',
		description: "List a store's discounts.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.createDiscount': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/discounts',
		description:
			'Create a discount that can change checkout prices at the specified start time.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.emailInvoiceArchive': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/invoices/exports',
		description:
			'Email only the store owner a 48-hour download link for the invoice ZIP and CSV register, including cancellation documents. Limit the range to 366 days and 10,000 invoices. HTTP 202 means accepted, not complete. Check ecommerce.listOrderInvoices before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.getStorefrontInstructions': {
		method: 'GET',
		path: '/api/ecommerce/v1/miscellaneous/custom-storefront-instructions',
		description:
			'Retrieve step-by-step setup instructions, formatted as Markdown, for connecting a custom sales channel to your store and keeping your catalog, orders, shipping and payments in sync through the Ecommerce API.',
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.cancelOrder': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/cancel',
		description: 'Cancel the order and optionally email the customer.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.fulfillOrder': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/fulfill',
		description:
			'Create a fulfilment for the order and attach tracking in one call.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.listOrderInvoices': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/invoices',
		description:
			"List the invoices issued for an order, oldest first, with each one's number, type, issue date and cancellation date.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.listOrders': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/orders',
		description: "List a store's orders newest first as summaries.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.markOrderRefunded': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/mark-refunded',
		description:
			'Record a refund the store owner already made outside the store.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.resendOrderEmail': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/digital-email/resend',
		description:
			'Email the customer of one paid order the download links of its digital products again, with fresh links, to the address on the order and in the language they checked out in.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.getOrder': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/orders/{order_id}',
		description:
			'Retrieve one order in full: line items (each with the id the fulfil endpoint needs), addresses, the totals breakdown and fulfilments with tracking.',
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.updateOrderTracking': {
		method: 'PUT',
		path: '/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/tracking',
		description:
			'Replace the entire tracking list for a fulfillment. Include all numbers to keep. Setting notify_customer sends an email.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.removePaymentMethod': {
		method: 'DELETE',
		path: '/api/ecommerce/v1/stores/{store_id}/payment-providers/{store_payment_provider_id}',
		description:
			"Remove one of the store's payment methods so shoppers can no longer pay with it.",
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.updatePaymentMethod': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/payment-providers/{store_payment_provider_id}',
		description: "Change settings on one of the store's payment methods.",
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.listPaymentProviders': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/payment-providers',
		description:
			"List a store's payment providers, split into providers already connected to the store and gateways available to install.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.getPrintfulConnection': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/integrations/printful/connection',
		description:
			'Report whether the store is connected to Printful (print on demand) and the product sync status of each connection.',
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.disconnectPrintful': {
		method: 'DELETE',
		path: '/api/ecommerce/v1/stores/{store_id}/integrations/printful/connection',
		description:
			"Disconnect Printful from the store and permanently delete the store's Printful products, so shoppers can no longer buy them.",
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.listPrintfulSuggestions': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/integrations/printful/product-suggestions',
		description:
			"List up to three of Printful's bestselling catalog products, one per category, with their image, colors and sizes.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.syncPrintfulProducts': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/integrations/printful/sync',
		description:
			'Synchronize listed Printful products. Removed variants are deleted. A product loses its listing if no variants remain. HTTP 202 means accepted, not complete. Check ecommerce.listProducts before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.changeProductType': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/products/change-type',
		description:
			'Change existing products between physical, service and digital, keeping their ID, name, description, media, prices and links.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.deleteProduct': {
		method: 'DELETE',
		path: '/api/ecommerce/v1/stores/{store_id}/products/{product_id}',
		description: 'Delete a product and its variants from the store.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.updateProduct': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/products/{product_id}',
		description:
			'Edit catalogue text and collections without changing publication state.',
		riskLevel: 'write',
		empty: false,
	},
	'ecommerce.createDigitalProduct': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/products/digital',
		description:
			'Publish a digital product with one priced variant and an optional file link.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.listProducts': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/products',
		description:
			"List a store's products newest first as lean summaries (name, status, thumbnail, variant count and price range).",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.createPhysicalProduct': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/products/physical',
		description:
			'Publish a physical product with one priced variant in the store.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.previewProductTypeChange': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/products/change-type/preview',
		description:
			'Show, without changing anything, what changing products between physical, service and digital would do: which are blocked and why, which become Inactive, which sales channels they leave and which data stays stored but unused.',
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.sortProducts': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/products/orders/batch',
		description:
			"Set how the store's All products list (the whole catalogue, not one category) is ordered: `sort` picks a sort (title, price, inventory, date added or bestsellers) or `custom` for the hand-arranged order, and `moves` place products right after another one.",
		riskLevel: 'write',
		empty: false,
	},
	'ecommerce.attachProductImage': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/products/{product_id}/images',
		description:
			'Fetch a raster image (JPEG, PNG, GIF or WebP, max 15MB) from a URL and attach it to a product in a single call.',
		riskLevel: 'write',
		empty: false,
	},
	'ecommerce.listSalesChannels': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/sales-channels',
		description:
			"List a store's active sales channels with their full metadata.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.createSalesChannel': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/sales-channels',
		description: 'Create a sales channel for a store.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.updateSalesChannel': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/sales-channels/{sales_channel_id}',
		description: 'Edit the merchant-facing channel name.',
		riskLevel: 'write',
		empty: false,
	},
	'ecommerce.listShippingProviders': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/shipping/providers',
		description:
			"List who can deliver a shipping rate of this store: `manual` (the store's own rate) and the carriers available for the store's country, e.g.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.deleteShippingRate': {
		method: 'DELETE',
		path: '/api/ecommerce/v1/stores/{store_id}/shipping/zones/{zone_id}/rates/{rate_id}',
		description:
			'Remove a rate from a shipping zone so shoppers can no longer pick it at checkout; placed orders keep their shipping.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.updateShippingRate': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/shipping/zones/{zone_id}/rates/{rate_id}',
		description: 'Change a rate of a shipping zone.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.createShippingRate': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/shipping/zones/{zone_id}/rates',
		description: 'Add a flat shipping rate to a shipping zone.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.setShipping': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/shipping',
		description:
			'Set the flat-rate shipping price for a store, creating the shipping zone if it does not exist yet.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.deleteShippingZone': {
		method: 'DELETE',
		path: '/api/ecommerce/v1/stores/{store_id}/shipping/zones/{zone_id}',
		description:
			'Delete a shipping zone together with all of its rates; they cannot be restored.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.updateShippingZone': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/shipping/zones/{zone_id}',
		description:
			'Rename a shipping zone, replace its countries, or both; its rates stay unchanged.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.listShippingZones': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/shipping/zones',
		description:
			"List the store's shipping zones, oldest first: the countries each ships to and its rates with price, subtotal and weight conditions and default selection.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.createShippingZone': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/shipping/zones',
		description:
			"Create a shipping zone for countries or provinces no zone of the store covers yet, with one flat rate at `price` charged in the store's default currency.",
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.deleteStore': {
		method: 'DELETE',
		path: '/api/ecommerce/v1/stores/{store_id}',
		description: 'Soft-delete a store owned by your account.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.renameStore': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}',
		description: 'Update store.',
		riskLevel: 'write',
		empty: false,
	},
	'ecommerce.updateStoreSettings': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/details',
		description:
			'Change company details, language, invoice branding or units without rerouting order notifications.',
		riskLevel: 'write',
		empty: false,
	},
	'ecommerce.setOrderNotificationEmail': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/details',
		description:
			'Change the email address that receives order notifications and is displayed to customers.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.listStores': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores',
		description: 'Retrieve the stores associated with your account.',
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.createStore': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores',
		description: 'Create a new store for your account.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.getStoreMetadata': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/metadata',
		description:
			"Get a store's readiness metadata: whether payment methods and shipping are configured, plus its default currency.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.getSocialProfiles': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/quick-link/social-profiles',
		description:
			"Get the public Facebook, Instagram and TikTok profile URLs shown on the store's Quick Link page.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.updateSocialProfiles': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/quick-link/social-profiles',
		description:
			"Add, change or clear the Facebook, Instagram and TikTok links on the store's Quick Link page.",
		riskLevel: 'write',
		empty: false,
	},
	'ecommerce.setTaxModel': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/tax-model',
		description:
			'Set how the store collects tax: `included_in_product_price` (the shopper pays the product price and the tax is part of it) or `calculated_on_top` (tax is added as a separate line at checkout).',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.listTaxRegionCountries': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/tax-regions/countries',
		description:
			'List the countries a tax region can contain, each with the province codes to send for it.',
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.deleteTaxRegion': {
		method: 'DELETE',
		path: '/api/ecommerce/v1/stores/{store_id}/tax-regions/{tax_region_id}',
		description: 'Delete a tax region and its rate; it cannot be restored.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.updateTaxRegion': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/tax-regions/{tax_region_id}',
		description: 'Rename a tax region and replace its countries.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.listTaxRegions': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/tax-regions',
		description: "List all of the store's tax regions.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.createTaxRegion': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/tax-regions',
		description:
			'Create a tax region for countries no other region of the store covers, with codes from the tax region countries list.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.setTaxRate': {
		method: 'PUT',
		path: '/api/ecommerce/v1/stores/{store_id}/tax-regions/{tax_region_id}/tax-rate',
		description: 'Set the rate shoppers from a tax region pay.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.updateVariants': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/products/{product_id}/variants/batch',
		description:
			'Update titles or SKUs of existing variants without replacing prices.',
		riskLevel: 'write',
		empty: false,
	},
	'ecommerce.deleteVariant': {
		method: 'DELETE',
		path: '/api/ecommerce/v1/stores/{store_id}/products/{product_id}/variants/{variant_id}',
		description: 'Delete a single variant from the product.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.listVariants': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/products/{product_id}/variants',
		description:
			"List a product's variants, ordered by rank, with their options, prices and inventory.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.createVariant': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/products/{product_id}/variants',
		description:
			'Add a variant to a product along one or more option dimensions (e.g.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.getWebhook': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/webhooks/{endpoint_id}',
		description:
			'Get a subscription owned by your store, without signing secrets.',
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.deleteWebhook': {
		method: 'DELETE',
		path: '/api/ecommerce/v1/stores/{store_id}/webhooks/{endpoint_id}',
		description:
			'Delete a subscription owned by your store, retaining delivery audit records.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.updateWebhook': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/webhooks/{endpoint_id}',
		description:
			'Change the receiver, events, channel filter or enabled state.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.listWebhooks': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/webhooks',
		description:
			"List your store's subscriptions for external automation systems, without signing secrets.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.createWebhook': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/webhooks',
		description:
			'Create an enabled subscription for your store to receive ecommerce events in external automation systems.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.listWebhookSamples': {
		method: 'GET',
		path: '/api/ecommerce/v1/stores/{store_id}/webhooks/samples',
		description:
			"Build example events of one type from the store's newest matching orders, fulfillments or products, shaped exactly like real deliveries, for setting up an integration.",
		riskLevel: 'read',
		empty: false,
	},
	'ecommerce.sendWebhookTest': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/webhooks/{endpoint_id}/test',
		description:
			"Send one signed test event with static example content to the endpoint's saved URL and return the receiver's answer with the exact payload sent.",
		riskLevel: 'destructive',
		empty: false,
	},
	'gpu.getInstance': {
		method: 'GET',
		path: '/api/gpu/v1/instances/{instanceId}',
		description:
			'Retrieve detailed information about a specified GPU instance, including its SSH keys.',
		riskLevel: 'read',
		empty: false,
	},
	'gpu.deleteInstance': {
		method: 'DELETE',
		path: '/api/gpu/v1/instances/{instanceId}',
		description: 'Delete a specified GPU instance.',
		riskLevel: 'destructive',
		empty: false,
	},
	'gpu.deleteExposedService': {
		method: 'DELETE',
		path: '/api/gpu/v1/instances/{instanceId}/exposed-services/{exposedServiceId}',
		description: 'Delete a specified exposed service of a GPU instance.',
		riskLevel: 'destructive',
		empty: false,
	},
	'gpu.listExposedServices': {
		method: 'GET',
		path: '/api/gpu/v1/instances/{instanceId}/exposed-services',
		description: 'Retrieve the services exposed on a specified GPU instance.',
		riskLevel: 'read',
		empty: false,
	},
	'gpu.exposeService': {
		method: 'POST',
		path: '/api/gpu/v1/instances/{instanceId}/exposed-services',
		description:
			'Expose a service running on a specified GPU instance to the internet.',
		riskLevel: 'destructive',
		empty: false,
	},
	'gpu.listInstances': {
		method: 'GET',
		path: '/api/gpu/v1/instances',
		description: 'Retrieve all GPU instances of your account.',
		riskLevel: 'read',
		empty: false,
	},
	'gpu.createInstance': {
		method: 'POST',
		path: '/api/gpu/v1/instances',
		description:
			'Start a billable GPU instance. Check gpu.getInstance before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'gpu.getMetrics': {
		method: 'GET',
		path: '/api/gpu/v1/instances/{instanceId}/metrics',
		description:
			'Retrieve utilisation metrics of a specified GPU instance for the last hour.',
		riskLevel: 'read',
		empty: false,
	},
	'gpu.listInstanceTypes': {
		method: 'GET',
		path: '/api/gpu/v1/pools/{poolId}/instances',
		description:
			'Retrieve the instance types offered by a specified GPU pool, ordered by CPU core count.',
		riskLevel: 'read',
		empty: false,
	},
	'gpu.listOsTemplates': {
		method: 'GET',
		path: '/api/gpu/v1/pools/{poolId}/instances/{poolInstanceId}/os-templates',
		description:
			'Retrieve the OS templates that can be installed on a specified GPU pool instance type.',
		riskLevel: 'read',
		empty: false,
	},
	'gpu.listPools': {
		method: 'GET',
		path: '/api/gpu/v1/pools',
		description: 'Retrieve all available GPU pools, ordered by name.',
		riskLevel: 'read',
		empty: false,
	},
	'horizons.cloneWebsite': {
		method: 'POST',
		path: '/api/horizons/v1/websites/{websiteId}/clone',
		description: 'Clone a Hostinger AI Builder website into a new website.',
		riskLevel: 'destructive',
		empty: false,
	},
	'horizons.listWebsites': {
		method: 'GET',
		path: '/api/horizons/v1/websites',
		description: 'List the Hostinger AI Builder websites the user owns.',
		riskLevel: 'read',
		empty: false,
	},
	'horizons.createWebsite': {
		method: 'POST',
		path: '/api/horizons/v1/websites',
		description:
			'Start an AI Builder site from a prompt and return its build task.',
		riskLevel: 'destructive',
		empty: false,
	},
	'horizons.editWebsite': {
		method: 'POST',
		path: '/api/horizons/v1/websites/{websiteId}/messages',
		description:
			'Queue a change to an existing AI Builder site and return its build task.',
		riskLevel: 'destructive',
		empty: false,
	},
	'horizons.listBackups': {
		method: 'GET',
		path: '/api/horizons/v1/websites/{websiteId}/backups',
		description:
			'List daily AI Builder backup metadata, newest first. This call does not download the project.',
		riskLevel: 'read',
		empty: false,
	},
	'horizons.publishWebsite': {
		method: 'POST',
		path: '/api/horizons/v1/websites/{websiteId}/publish',
		description: 'Publish the latest AI Builder changes to the live website.',
		riskLevel: 'destructive',
		empty: false,
	},
	'horizons.getWebsite': {
		method: 'GET',
		path: '/api/horizons/v1/websites/{websiteId}',
		description:
			'Get the link for the user to open their website in Hostinger AI Builder interface.',
		riskLevel: 'read',
		empty: false,
	},
	'horizons.getBuildTask': {
		method: 'GET',
		path: '/api/horizons/v1/websites/{websiteId}/tasks/{taskId}',
		description:
			'Look up the status of a website creation or edit using its task ID.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.createBackup': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/backups',
		description:
			'Request a full account backup of files and databases. A manual backup cannot be requested within 24 hours of the previous one. HTTP 202 means accepted, not complete. Check hosting.listBackupRequests before retrying.',
		riskLevel: 'write',
		empty: false,
	},
	'hosting.listBackupRequests': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/backups/requests',
		description:
			'Returns the recent backup requests of the hosting account, newest first.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.listRestores': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/backups/restores',
		description:
			'Returns the 10 most recent backup restores of the hosting account, newest first, in any status.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.listBackupSnapshots': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/backups/snapshots',
		description:
			"Returns the snapshots of the hosting account's backups from the last 49 days, newest first.",
		riskLevel: 'read',
		empty: false,
	},
	'hosting.restoreDatabase': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/backups/restores/databases',
		description:
			'Overwrite the current database with the backup. Later changes will be lost. HTTP 202 means accepted, not complete. Check hosting.listRestores before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.restoreFiles': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/backups/restores/files',
		description:
			'Overwrite website files with the backup. Local changes may be lost. HTTP 202 means accepted, not complete. Check hosting.listRestores before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.clearCache': {
		method: 'DELETE',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/cache/clear',
		description:
			'Permanently clears all server-side cache for the website at once.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.getCacheStatus': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/cache/status',
		description:
			'Returns the caching state of the website: whether server-side caching is enabled and whether development (cacheless) mode is on.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.toggleCachelessMode': {
		method: 'PATCH',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/cacheless-mode/toggle',
		description:
			'Turns development (cacheless) mode on or off, based on the enabled flag.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.toggleCache': {
		method: 'PATCH',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/cache/toggle',
		description:
			'Turns server-side caching for the website on or off, based on the enabled flag.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.disableCdn': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/cdn/disable',
		description: 'Turns off the Hostinger CDN for the website domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.enableCdn': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/cdn/enable',
		description:
			'Turns on the Hostinger CDN for the website domain, which speeds up page loads and reduces the load on the server.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.purgeCdnCache': {
		method: 'DELETE',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/cdn/purge',
		description:
			"Purges the website's content from the Hostinger CDN edge cache only.",
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.getCdnStatus': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/cdn/status',
		description:
			'Returns whether the Hostinger CDN is enabled for the website domain.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.generateWebsiteImages': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/content/images/generate',
		description:
			'Start an image generation job that can consume paid credits. HTTP 202 means accepted, not complete. Check hosting.getWebsiteImages before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.getWebsiteImages': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/content/generations/{generation_id}',
		description:
			'Retrieve image generation status and download completed images as Corsair files before the links expire.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.listCronJobs': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/cron-jobs',
		description:
			'Returns the list of cron jobs configured for the specified account, including their schedule and command.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.createCronJob': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/cron-jobs',
		description:
			'Creates a cron job for the specified account from a schedule expression and a command.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.deleteCronJob': {
		method: 'DELETE',
		path: '/api/hosting/v1/accounts/{username}/cron-jobs/{uid}',
		description: 'Permanently deletes the cron job identified by its uid.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.getCronJobOutput': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/cron-jobs/{uid}/output',
		description:
			'Returns the output captured from the last execution of the cron job identified by its uid.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.listDatabases': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/databases',
		description:
			'Returns a paginated list of databases for the specified account.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.createDatabase': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/databases',
		description:
			'Creates a database with a database user and password for the specified account.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.deleteDatabase': {
		method: 'DELETE',
		path: '/api/hosting/v1/accounts/{username}/databases/{name}',
		description:
			'Permanently delete the database, its contents and its remote connections.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.createRemoteConnection': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/databases/{name}/remote-connections',
		description: 'Allows a remote host to connect to the specified database.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.deleteRemoteConnection': {
		method: 'DELETE',
		path: '/api/hosting/v1/accounts/{username}/databases/{name}/remote-connections',
		description:
			"Permanently removes a remote-access rule, revoking the given host's remote access to the database.",
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listRemoteConnections': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/databases/remote-connections',
		description:
			'Returns the remote-access rules for the specified account: the remote hosts (IPv4/IPv6 addresses, or "%" for any host) allowed to connect to the account databases.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.repairDatabase': {
		method: 'PATCH',
		path: '/api/hosting/v1/accounts/{username}/databases/{name}/repair',
		description: 'Repairs corrupted database tables asynchronously.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.setUpDatabase': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/databases/setup',
		description:
			"Creates a new MySQL database for the website and writes its connection details into the website's environment variables, then restarts the application.",
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listDataCenters': {
		method: 'GET',
		path: '/api/hosting/v1/datacenters',
		description:
			'Retrieve a list of datacenters available for setting up hosting plans based on available datacenter capacity and hosting plan of your order.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.generateFreeSubdomain': {
		method: 'POST',
		path: '/api/hosting/v1/domains/free-subdomains',
		description:
			'Generate a unique free subdomain that can be used for hosting services without purchasing custom domains.',
		riskLevel: 'write',
		empty: false,
	},
	'hosting.listParkedDomains': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/parked-domains',
		description:
			'Retrieve all parked or alias domains created under the selected website.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.parkDomain': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/parked-domains',
		description: 'Create a parked or alias domain for the selected website.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.removeParkedDomain': {
		method: 'DELETE',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/parked-domains/{parkedDomain}',
		description:
			'Delete an existing parked or alias domain from the selected website.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listSubdomains': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/subdomains',
		description: 'Retrieve all subdomains created under the selected website.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.createSubdomain': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/subdomains',
		description: 'Create a new subdomain for the selected website.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.verifyDomainOwnership': {
		method: 'POST',
		path: '/api/hosting/v1/domains/verify-ownership',
		description:
			'Verify ownership of a single domain and return the verification status.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.listFiles': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/domains/{domain}/files',
		description: "List files and directories under a website's document root.",
		riskLevel: 'read',
		empty: false,
	},
	'hosting.getFileContent': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/domains/{domain}/files/content',
		description:
			'Read text from the website as a Corsair file. Hostinger refuses symlinks and sensitive files.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.listGitDeployments': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/git/auto-deployments',
		description: 'Lists the Git auto-deployments of the website, newest first.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.getGitDeploymentSettings': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/git/auto-deployments/settings',
		description:
			'Returns the Git auto-deployment settings of the website: which repository and branch deploy into which directory, and whether pushes trigger a deployment.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.updateGitDeploymentSettings': {
		method: 'PUT',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/git/auto-deployments/settings',
		description:
			'Creates or replaces the Git auto-deployment settings of the website: repository, branch, the directory under the document root to deploy into, and `is_enabled`.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.deleteGitDeploymentSettings': {
		method: 'DELETE',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/git/auto-deployments/settings',
		description: 'Removes the Git auto-deployment settings of the website.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.getGitDeploymentLogs': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/git/auto-deployments/{uuid}/logs',
		description:
			'Returns the log of a Git auto-deployment from `List Git auto-deployments`.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.listGitInstallations': {
		method: 'GET',
		path: '/api/hosting/v1/git/installations',
		description: 'Lists the Git provider accounts the customer has connected.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.listInstallationRepositories': {
		method: 'GET',
		path: '/api/hosting/v1/git/installations/{uuid}/repositories',
		description:
			'Lists the repositories the Git installation can access, read live from the provider.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.deployGitRepository': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/git/repositories/deploy',
		description:
			'Clones a Git repository into a directory of the website, or pulls it again.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listGitRepositories': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/git/repositories',
		description:
			'Lists the Git repositories linked to directories of the website, with `Deploy website Git repository` or in the Git section of hPanel: clone URL, branch and directory of each one.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.getGitPublicKey': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/git/ssh-key',
		description: 'Returns the public SSH key of the hosting account.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.generateGitKey': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/git/ssh-key',
		description:
			'Creates the SSH key pair of the hosting account and returns the public key.',
		riskLevel: 'destructive',
		empty: false,
	},

	'hosting.getJob': {
		method: 'GET',
		path: '/api/hosting/v1/jobs/{job_id}',
		description: 'Get the status of a queued operation by its `job_id`.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.listNodeBuilds': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/builds',
		description:
			'Retrieve a paginated list of Node.js build processes for a specific website.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.startNodeBuild': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/builds',
		description:
			'Start a Node.js build. A successful build permanently overwrites the website. Check hosting.getNodeBuild for completion.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.getNodeBuildSettings': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/builds/settings',
		description:
			'Returns the build settings stored for the website: framework (`app_type`), Node.js version, root and output directory, build script, entry file and package manager.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.replaceNodeBuildSettings': {
		method: 'PUT',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/builds/settings',
		description:
			'Replace the full Node.js build settings. Read hosting.getNodeBuildSettings first.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.getArchiveBuildSettings': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/builds/settings/from-archive',
		description:
			'Auto-detect Node.js build settings from a package.json inside an archive already on the server.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.getRepositoryBuildSettings': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/builds/settings/from-repository',
		description:
			'Determine the build settings for a Node.js application from the package.json file of a branch in a Git repository.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.analyzeBuildFailure': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/builds/{uuid}/analysis',
		description:
			'Returns an AI analysis of why a build failed and how to fix it, based on the build logs, the project file list and package.json.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.getNodeBuild': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/builds/{uuid}',
		description:
			'Returns one build by UUID: its state (`pending`, `running`, `completed`, `failed`), the options it ran with and timestamps.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.getNodeBuildLogs': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/builds/{uuid}/logs',
		description: 'Retrieve logs from a specific Node.js build process.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.getNodeRuntimeLogs': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/runtime-logs',
		description:
			"Returns the Node.js application's runtime console log entries, oldest first, each with timestamp, level and message.",
		riskLevel: 'read',
		empty: false,
	},
	'hosting.clearRuntimeLogs': {
		method: 'DELETE',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/runtime-logs',
		description: "Empties the Node.js application's runtime log file.",
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.restartNodeApp': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/server/restart',
		description: 'Restarts the Node.js server process for the website.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listNodeVulnerabilities': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/vulnerabilities',
		description:
			'Lists known npm package vulnerabilities detected on a Node.js website, enriched with advisory metadata (severity, CVSS score, CVE, advisory URL).',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.patchNodeVulnerabilities': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/vulnerabilities/patch',
		description:
			'Patches the selected Node.js vulnerabilities by updating the affected package versions in `package.json` and opening a GitHub pull request in the connected repository.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listWebsiteSetups': {
		method: 'GET',
		path: '/api/hosting/v1/onboardings',
		description:
			'Returns the website setups started in the last 24 hours for the hosting accounts accessible to the authenticated client, newest first.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.startWebsiteSetup': {
		method: 'POST',
		path: '/api/hosting/v1/orders/{order_id}/onboardings',
		description:
			'Starts a website setup on a Web or Cloud hosting order and returns the created setup right away; the website itself is provisioned asynchronously.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listOrders': {
		method: 'GET',
		path: '/api/hosting/v1/orders',
		description:
			'Retrieve a paginated list of orders accessible to the authenticated client.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.resetPhpExtensions': {
		method: 'PATCH',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/php/extensions/reset',
		description:
			'Resets all PHP extensions of the website to their default state.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.getPhpDetails': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/php/details',
		description:
			'Returns the full PHP configuration for the website: current version, available versions (supported and unsupported), enabled/disabled extensions, options with their current value, default, type and the plan limit (`max`), and conflicting extension groups.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.updatePhpExtensions': {
		method: 'PATCH',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/php/extensions',
		description:
			'Enables or disables PHP extensions (modules) for the website.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.updatePhpOptions': {
		method: 'PATCH',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/php/options',
		description: 'Updates PHP options for the website (e.g.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.getPocketBase': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/pocketbase',
		description:
			'Returns the PocketBase backend of a website: its REST API and dashboard URLs, live state and version.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.createPocketBase': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/pocketbase',
		description:
			"Creates a PocketBase backend for a website: a database, authentication, file storage and a realtime REST API, served from the website's own domain.",
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.deletePocketBase': {
		method: 'DELETE',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/pocketbase',
		description:
			'Permanently deletes the PocketBase backend of a website with all its data (collections, records, users and uploaded files) and gives the `/api` and `/_` paths back to the website; a `headless_pocketbase` website becomes `headless_empty`.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listPocketBaseBackends': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/pocketbase',
		description:
			'Lists the PocketBase backends of all websites of a hosting account with their URLs, live state, version and disk usage.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.setPocketBaseSuperuser': {
		method: 'PUT',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/pocketbase/superuser',
		description:
			"Sets the password of a superuser of the website's PocketBase backend, and creates that superuser when there is none with the given email.",
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listRedirects': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/redirects',
		description:
			'Returns a paginated list of redirects configured for the selected website.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.createRedirect': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/redirects',
		description:
			'Creates a redirect from a URL on the selected website to another URL or IP address.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.deleteRedirect': {
		method: 'DELETE',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/redirects',
		description:
			'Permanently deletes the redirect identified by its source URL.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listNotices': {
		method: 'GET',
		path: '/api/hosting/v1/service-notices',
		description:
			'Returns the restrictions and suspensions on the Web and Cloud hosting plans the authenticated client owns or has full access to.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.disableSsh': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/ssh/disable',
		description: 'Turns off SSH access for the hosting account.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.enableSsh': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/ssh/enable',
		description: 'Turns on SSH access for the hosting account.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listSshKeys': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/ssh/keys',
		description:
			'Lists the SSH public keys that can log in to the hosting account over SSH and SFTP, with the name each key is deleted by.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.addSshKey': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/ssh/keys',
		description:
			'Authorizes an SSH public key to log in to the hosting account over SSH and SFTP without a password, and returns the stored key.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.deleteSshKey': {
		method: 'DELETE',
		path: '/api/hosting/v1/accounts/{username}/ssh/keys',
		description:
			'Removes an SSH public key from the hosting account, so it can no longer log in over SSH and SFTP.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.getSshStatus': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/ssh/status',
		description:
			'Returns whether SSH access is turned on for the hosting account.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.installSsl': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/ssl/setup',
		description: 'Requests a lifetime SSL certificate for the website.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.getSslStatus': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/ssl/status',
		description:
			'Returns the SSL state of the website: the certificate `status` and `provider`, whether the certificate is a lifetime one managed by the platform, whether HTTP requests are redirected to HTTPS, when the certificate stops being valid and the last installation error.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.toggleHttpsRedirect': {
		method: 'PATCH',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/ssl/https-redirect/toggle',
		description:
			'Turns the HTTP to HTTPS redirect of the website on or off, based on `is_enabled`.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.uninstallSsl': {
		method: 'DELETE',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/ssl',
		description:
			'Removes the SSL certificate assigned to the website, turns the HTTPS redirect off and cancels a pending installation retry.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.listWebsites': {
		method: 'GET',
		path: '/api/hosting/v1/websites',
		description:
			'Retrieve a paginated list of websites (CloudLinux, Builder, and Horizons) accessible to the authenticated client.',
		riskLevel: 'read',
		empty: false,
	},
	'hosting.deleteWebsite': {
		method: 'DELETE',
		path: '/api/hosting/v1/websites/{domain}',
		description:
			'Permanently delete the website and its files. For an application with multiple domains this removes the entire application with all its domains.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.getErrorLogs': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/error-logs',
		description:
			"Returns the most recent lines of the website's web server error log, such as PHP errors and failed requests, most recent last.",
		riskLevel: 'read',
		empty: false,
	},
	'hosting.deleteSubdomain': {
		method: 'DELETE',
		path: '/api/hosting/v2/accounts/{username}/websites/{domain}/subdomains/{subdomain}',
		description:
			'Delete website subdomain. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.updatePhpVersion': {
		method: 'PATCH',
		path: '/api/hosting/v2/accounts/{username}/websites/{domain}/php/version',
		description:
			"Change the site's PHP version. Find supported versions with hosting.getPhpDetails. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.",
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.deployStaticArchive': {
		method: 'POST',
		path: '/api/hosting/v2/accounts/{username}/websites/{domain}/deploy',
		description:
			'Deploy an archive and permanently overwrite the website. This cannot be undone. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.getAction': {
		method: 'GET',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/actions/{actionId}',
		description:
			'Retrieve one action run on a Managed apps virtual machine, with its state.',
		riskLevel: 'read',
		empty: false,
	},
	'managedApps.listActions': {
		method: 'GET',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/actions',
		description:
			'Retrieve the actions run on a Managed apps virtual machine, such as setup, start, restart, app deploys and changes, newest first, 50 per page, each with its state.',
		riskLevel: 'read',
		empty: false,
	},

	'managedApps.delete': {
		method: 'DELETE',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}',
		description:
			'Permanently delete the installed app, containers, data volumes and project files including .env. None of this data can be restored. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.deploy': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/catalog/{catalogApplicationId}/deploy',
		description:
			'Install a catalog app on an empty VM or redeploy the installed app with a new .env. Send the full current .env on redeploy because omitted generated settings get new values. The compose file is retained. Check managedApps.getCatalogItem for required settings. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.list': {
		method: 'GET',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications',
		description:
			'Retrieve the complete list of apps installed on a Managed apps virtual machine, with their Docker Compose project name, state and catalog app.',
		riskLevel: 'read',
		empty: false,
	},
	'managedApps.getLogs': {
		method: 'GET',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}/logs',
		description:
			'Read the last 300 log lines of every container of an installed app, grouped by container and oldest first.',
		riskLevel: 'read',
		empty: false,
	},
	'managedApps.restart': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}/restart',
		description:
			'Restart the installed app containers on a running VM. The app will be temporarily unavailable. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},

	'managedApps.start': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}/start',
		description:
			'Start the stopped app containers on a running VM. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.stop': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}/stop',
		description:
			'Stop the app containers on a running VM. Files and volumes remain. Restarting the VM does not restart a stopped app. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.update': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}/update',
		description:
			'Pull the latest images and recreate the app containers on a running VM. This interrupts the app. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.listBackups': {
		method: 'GET',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/backups',
		description:
			'Retrieve the backups of a Managed apps virtual machine, newest first: queued, running and completed ones, and failed or cancelled ones for two days.',
		riskLevel: 'read',
		empty: false,
	},
	'managedApps.restoreBackup': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/backups/{backupId}/restore',
		description:
			'Restore a completed backup, overwriting all later changes and deleting the current snapshot. The VM restarts. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},

	'managedApps.listCatalogItems': {
		method: 'GET',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/catalog',
		description:
			'Retrieve the complete list of Managed apps catalog apps, ordered by name; the list is the same for every virtual machine.',
		riskLevel: 'read',
		empty: false,
	},
	'managedApps.listDataCenters': {
		method: 'GET',
		path: '/api/managed-apps/v1/data-centers',
		description:
			'Retrieve the complete list of data centers a Managed apps virtual machine can be set up in or moved to, ordered by name.',
		riskLevel: 'read',
		empty: false,
	},

	'managedApps.removeFirewall': {
		method: 'DELETE',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/{firewallId}',
		description:
			'Permanently delete this firewall and all its rules. The remaining firewalls take effect. With none enabled, all inbound traffic is allowed. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.deactivateFirewall': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/{firewallId}/disable',
		description:
			'Disable the firewall without deleting its rules. Disabling the last enabled firewall allows all inbound traffic. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.activateFirewall': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/{firewallId}/enable',
		description:
			'Enable this firewall on a running or stopped VM. Unmatched inbound traffic will be blocked. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.listFirewalls': {
		method: 'GET',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls',
		description:
			'Retrieve the firewalls of a Managed apps virtual machine with their rules.',
		riskLevel: 'read',
		empty: false,
	},
	'managedApps.createFirewall': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls',
		description: 'Create a firewall on a Managed apps virtual machine.',
		riskLevel: 'write',
		empty: false,
	},
	'managedApps.editFirewallRule': {
		method: 'PUT',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/{firewallId}/rules/{ruleId}',
		description:
			'Replace a rule of a firewall of a Managed apps virtual machine.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.removeFirewallRule': {
		method: 'DELETE',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/{firewallId}/rules/{ruleId}',
		description:
			'Delete a rule of a firewall of a Managed apps virtual machine.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.addFirewallRule': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/{firewallId}/rules',
		description:
			'Add an allow rule to a firewall of a Managed apps virtual machine, up to 100 rules.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.syncFirewalls': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/sync',
		description:
			'Apply the rules of every enabled firewall to the VM. This can interrupt access. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.getSnapshot': {
		method: 'GET',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/snapshot',
		description: 'Retrieve the snapshot of a Managed apps virtual machine.',
		riskLevel: 'read',
		empty: false,
	},
	'managedApps.takeSnapshot': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/snapshot',
		description:
			'Replace the current snapshot permanently. The new snapshot is kept for one day. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.deleteSnapshot': {
		method: 'DELETE',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/snapshot',
		description:
			'Delete the VM snapshot permanently. It cannot be restored. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.restoreSnapshot': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/snapshot/restore',
		description:
			'Overwrite the disk and lose every change since the snapshot. The VM restarts and the snapshot is retained. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.getVirtualMachine': {
		method: 'GET',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}',
		description:
			'Retrieve a Managed apps virtual machine with its domains, IP addresses and installed apps.',
		riskLevel: 'read',
		empty: false,
	},
	'managedApps.listVirtualMachines': {
		method: 'GET',
		path: '/api/managed-apps/v1/virtual-machines',
		description:
			'Retrieve the complete list of your Managed apps virtual machines, newest first, with their domains, IP addresses and installed apps.',
		riskLevel: 'read',
		empty: false,
	},

	'managedApps.recreateWithApp': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/recreate',
		description:
			'Permanently erase the VM files, apps and snapshot and reinstall the catalog app. Check managedApps.getCatalogItem for settings and managedApps.listActions for the subsequent deployment. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.moveToDataCenter': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/move',
		description:
			'Recreate the VM with new IPs, permanently losing disk data, SSH keys, root password and snapshot. A stopped or unreachable VM also loses its app. Old backups cannot be restored and expire after nine days. Only one successful move per 30 days. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},

	'managedApps.setUpVirtualMachine': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/setup',
		description:
			'Initialize a VM waiting for setup in the chosen data center. If installing an app, also follow its separate deploy action with managedApps.listActions. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'managedApps.powerOn': {
		method: 'POST',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/start',
		description:
			'Start a stopped VM. HTTP 202 means accepted, not complete. Check managedApps.getAction before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.listDataCenters': {
		method: 'GET',
		path: '/api/vps/v1/data-centers',
		description: 'Retrieve all available data centers.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.activateFirewall': {
		method: 'POST',
		path: '/api/vps/v1/firewall/{firewallId}/activate/{virtualMachineId}',
		description: 'Activate a firewall for a specified virtual machine.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.deactivateFirewall': {
		method: 'POST',
		path: '/api/vps/v1/firewall/{firewallId}/deactivate/{virtualMachineId}',
		description: 'Deactivate a firewall for a specified virtual machine.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.getFirewall': {
		method: 'GET',
		path: '/api/vps/v1/firewall/{firewallId}',
		description: 'Retrieve firewall by its ID and rules associated with it.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.deleteFirewall': {
		method: 'DELETE',
		path: '/api/vps/v1/firewall/{firewallId}',
		description: 'Delete a specified firewall.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.listFirewalls': {
		method: 'GET',
		path: '/api/vps/v1/firewall',
		description: 'Retrieve all available firewalls.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.createFirewall': {
		method: 'POST',
		path: '/api/vps/v1/firewall',
		description: 'Create a new firewall.',
		riskLevel: 'write',
		empty: false,
	},
	'vps.updateFirewallRule': {
		method: 'PUT',
		path: '/api/vps/v1/firewall/{firewallId}/rules/{ruleId}',
		description: 'Update a specific firewall rule from a specified firewall.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.deleteFirewallRule': {
		method: 'DELETE',
		path: '/api/vps/v1/firewall/{firewallId}/rules/{ruleId}',
		description: 'Delete a specific firewall rule from a specified firewall.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.replaceFirewallRules': {
		method: 'PUT',
		path: '/api/vps/v1/firewall/{firewallId}/rules',
		description:
			'Replace every rule in the firewall group atomically. Include all rules to retain. Sync affected VMs with sync or vps.syncFirewall.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.createFirewallRule': {
		method: 'POST',
		path: '/api/vps/v1/firewall/{firewallId}/rules',
		description: 'Create new firewall rule for a specified firewall.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.syncFirewall': {
		method: 'POST',
		path: '/api/vps/v1/firewall/{firewallId}/sync',
		description:
			"Sync a firewall's rules to every virtual machine it's assigned to.",
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.getTemplate': {
		method: 'GET',
		path: '/api/vps/v1/templates/{templateId}',
		description:
			'Retrieve detailed information about a specific OS template for virtual machines.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.listTemplates': {
		method: 'GET',
		path: '/api/vps/v1/templates',
		description: 'Retrieve available OS templates for virtual machines.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.getAction': {
		method: 'GET',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/actions/{actionId}',
		description:
			'Retrieve detailed information about a specific action performed on a specified virtual machine.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.listActions': {
		method: 'GET',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/actions',
		description: 'Retrieve actions performed on a specified virtual machine.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.getOngoingAction': {
		method: 'GET',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/ongoing-action',
		description:
			'Retrieve the action currently running on a specified virtual machine and whether new actions are locked.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.deleteBackup': {
		method: 'DELETE',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/backups/{backupId}',
		description: 'Permanently delete a backup of a specified virtual machine.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.listBackups': {
		method: 'GET',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/backups',
		description: 'Retrieve backups for a specified virtual machine.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.restoreBackup': {
		method: 'POST',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/backups/{backupId}/restore',
		description:
			'Replace all VPS data with the backup. Current data will be lost.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.removeCpuLimit': {
		method: 'DELETE',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/cpu-limit',
		description:
			'Remove the CPU limit (throttling) applied to a specified virtual machine after sustained high CPU usage.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.listCpuSnapshots': {
		method: 'GET',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/cpu-usage-processes',
		description:
			'Retrieve the processes recorded when a specified virtual machine reached high CPU usage.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.setHostname': {
		method: 'PUT',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/hostname',
		description: 'Set hostname for a specified virtual machine.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.resetHostname': {
		method: 'DELETE',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/hostname',
		description:
			'Reset hostname and PTR record of a specified virtual machine to default value.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.get': {
		method: 'GET',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}',
		description:
			'Retrieve detailed information about a specified virtual machine.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.list': {
		method: 'GET',
		path: '/api/vps/v1/virtual-machines',
		description: 'Retrieve all available virtual machines.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.purchase': {
		method: 'POST',
		path: '/api/vps/v1/virtual-machines',
		description:
			'Buy a VPS and automatically charge the selected or default payment method. Supply a password or SSH key because generated passwords are not shown. HTTP 202 means payment is pending and setup has not started. After payment use vps.list and vps.setUp.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.getScanMetrics': {
		method: 'GET',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/monarx',
		description: 'Retrieve scan metrics for the Monarx malware scanner.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.installMonarx': {
		method: 'POST',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/monarx',
		description:
			'Install the Monarx malware scanner on a specified virtual machine.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.uninstallMonarx': {
		method: 'DELETE',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/monarx',
		description:
			'Uninstall the Monarx malware scanner on a specified virtual machine.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.setNameservers': {
		method: 'PUT',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/nameservers',
		description: 'Replace the complete nameserver list for the VPS.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.createPtrRecord': {
		method: 'POST',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/ptr/{ipAddressId}',
		description:
			'Create or update a PTR (Pointer) record for a specified virtual machine.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.deletePtrRecord': {
		method: 'DELETE',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/ptr/{ipAddressId}',
		description:
			'Delete a PTR (Pointer) record for a specified virtual machine.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.recreate': {
		method: 'POST',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/recreate',
		description:
			'Erase the VPS disk and all snapshots, then reinstall the operating system.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.restart': {
		method: 'POST',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/restart',
		description:
			'Restart a specified virtual machine by fully stopping and starting it.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.setUp': {
		method: 'POST',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/setup',
		description:
			'Set up a purchased VPS in its initial state. Supply a password or SSH key because generated passwords are not shown.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.getSnapshot': {
		method: 'GET',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/snapshot',
		description: 'Retrieve snapshot for a specified virtual machine.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.createSnapshot': {
		method: 'POST',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/snapshot',
		description:
			'Overwrite the existing VPS snapshot. The previous snapshot cannot be recovered.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.deleteSnapshot': {
		method: 'DELETE',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/snapshot',
		description: 'Delete a snapshot of a specified virtual machine.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.restoreSnapshot': {
		method: 'POST',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/snapshot/restore',
		description:
			'Overwrite the VPS disk with the snapshot. All later changes will be lost.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.start': {
		method: 'POST',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/start',
		description: 'Start a specified virtual machine.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.stop': {
		method: 'POST',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/stop',
		description: 'Stop a specified virtual machine.',
		riskLevel: 'destructive',
		empty: false,
	},
	'vps.getMetrics': {
		method: 'GET',
		path: '/api/vps/v2/virtual-machines/{virtualMachineId}/metrics',
		description:
			'Retrieve time-series usage metrics for a specified virtual machine for the requested trailing period.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.generateImages': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/content/images/generate',
		description:
			'Start an image generation job that can consume paid credits. HTTP 202 means accepted, not complete. Check wordpress.getGenerationResult before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.getGenerationResult': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/content/generations/{generation_id}',
		description:
			'Get the generated post, website document or completed image files for a WordPress generation job.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.getAiStatus': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/hostinger-plugins/ai-option/status',
		description:
			'Show the current AI option status for the Hostinger Tools plugin on the specified WordPress installation.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.setAiStatus': {
		method: 'PATCH',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/hostinger-plugins/ai-option/status',
		description:
			'Enable or disable an AI option for the Hostinger Tools plugin on the specified WordPress installation.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.validateInstallations': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/wordpress/installations/check-is-valid',
		description: 'Check whether one or more WordPress installations are valid.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.detectInstallations': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/wordpress/installations/detect',
		description:
			'Queue WordPress installation detection. Check wordpress.listInstallations after the scan.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.importWebsite': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/websites/{domain}/wordpress/import',
		description: 'Import WordPress website to the specified domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.install': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/wordpress/installations',
		description: 'Install WordPress on an existing website.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.listInstallations': {
		method: 'GET',
		path: '/api/hosting/v1/wordpress/installations',
		description:
			'List WordPress installations on shared and cloud web hosting accounts (the `/api/hosting/v1` family, identified by `username`) accessible to the authenticated client.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.listCoreUpdates': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/updates',
		description:
			'List available WordPress core updates for the specified installation.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.resetSiteUrl': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/site-url/reset',
		description:
			'Resets the site URL of the WordPress installation: `site_url` and `home` are set to the domain and directory the installation is registered on.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.getSiteUrl': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/site-url',
		description:
			'Returns the addresses the WordPress installation is set to use: `site_url` and `home`.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.getCoreVersion': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/version',
		description:
			'Show the WordPress core version for the specified installation, along with known vulnerabilities affecting it.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.updateCore': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/update',
		description:
			'Install a minor update or selected WordPress core version. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.purgeLiteSpeedCache': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/litespeed-cache/purge',
		description:
			'Purge the LiteSpeed Cache for the specified WordPress installation.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.getLiteSpeedStatus': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/litespeed-cache/status',
		description:
			'Show the LiteSpeed Cache status for the specified WordPress installation.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.getMaintenanceStatus': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/maintenance/status',
		description:
			'Show the maintenance mode status for the specified WordPress installation.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.toggleMaintenance': {
		method: 'PATCH',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/maintenance/toggle',
		description:
			'Enable or disable maintenance mode for the installation. Enabling it interrupts normal visitor access. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.getMemcachedStatus': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/memcached/status',
		description:
			'Show the Memcached object cache status for the specified WordPress installation.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.deactivatePlugin': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/plugins/deactivate',
		description: 'Deactivate an installed plugin on a WordPress installation.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.listAvailablePlugins': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/plugins/available',
		description:
			'List plugins recommended for installation on a WordPress installation that are not yet installed.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.listInstalledPlugins': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/plugins',
		description:
			'List plugins installed on a WordPress installation, including their status, available updates and known vulnerabilities.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.searchPlugins': {
		method: 'GET',
		path: '/api/hosting/v1/wordpress/plugins',
		description:
			'Search the WordPress.org plugin directory for plugins available to install.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.listSuggestedPlugins': {
		method: 'GET',
		path: '/api/hosting/v1/wordpress/plugins/suggested',
		description: 'List curated plugin suggestions grouped by website type.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.checkWooCommerce': {
		method: 'GET',
		path: '/api/hosting/v1/wordpress/plugins/is-woocommerce-installed',
		description:
			'Check whether WooCommerce is installed on any of your WordPress installations, or only on the one at the given domain.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.updatePlugins': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/plugins/update',
		description:
			'Update one or more installed plugins to their latest version on a WordPress installation.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.activateTheme': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/themes/activate',
		description: 'Activate an installed theme on a WordPress installation.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.installTheme': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/themes/install',
		description: 'Install a theme on an existing WordPress installation.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.listInstalledThemes': {
		method: 'GET',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/themes',
		description:
			'List themes installed on a WordPress installation, including their status, available updates and known vulnerabilities.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.listThemes': {
		method: 'GET',
		path: '/api/hosting/v1/wordpress/themes',
		description: 'List WordPress themes available to install.',
		riskLevel: 'read',
		empty: false,
	},
	'wordpress.updateThemes': {
		method: 'POST',
		path: '/api/hosting/v1/accounts/{username}/wordpress/{software}/themes/update',
		description:
			'Update one or more installed themes to their latest version on a WordPress installation.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.deleteInstallation': {
		method: 'DELETE',
		path: '/api/hosting/v2/accounts/{username}/wordpress/{software}',
		description:
			'Delete this WordPress installation. Optional removal of its files and database destroys their contents. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.toggleMemcached': {
		method: 'PATCH',
		path: '/api/hosting/v2/accounts/{username}/wordpress/{software}/memcached/toggle',
		description:
			'Enable or disable the Memcached object cache for this WordPress installation. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.activatePlugin': {
		method: 'POST',
		path: '/api/hosting/v2/accounts/{username}/wordpress/{software}/plugins/activate',
		description:
			'Activate WordPress plugin. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.deployPlugin': {
		method: 'POST',
		path: '/api/hosting/v2/accounts/{username}/websites/{domain}/wordpress/plugins/deploy',
		description:
			'Deploy a plugin from an uploaded directory on the selected WordPress installation. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.installPlugins': {
		method: 'POST',
		path: '/api/hosting/v2/accounts/{username}/wordpress/{software}/plugins/install',
		description:
			'Install WordPress plugins. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.uninstallPlugins': {
		method: 'POST',
		path: '/api/hosting/v2/accounts/{username}/wordpress/{software}/plugins/uninstall',
		description:
			'Uninstall WordPress plugins. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.updateHostingerPlugin': {
		method: 'POST',
		path: '/api/hosting/v2/accounts/{username}/wordpress/{software}/plugins/hostinger/update',
		description:
			'Update Hostinger WordPress plugin. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.deployTheme': {
		method: 'POST',
		path: '/api/hosting/v2/accounts/{username}/websites/{domain}/wordpress/themes/deploy',
		description:
			'Deploy a theme from an uploaded directory on the selected WordPress installation. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'wordpress.uninstallThemes': {
		method: 'POST',
		path: '/api/hosting/v2/accounts/{username}/wordpress/{software}/themes/uninstall',
		description:
			'Uninstall WordPress themes. HTTP 202 means accepted, not complete. Check hosting.getJob before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.setProductStatus': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/products/{product_id}',
		description:
			'Publish, hide or archive a product, changing whether it is available for purchase.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.setChannelUrl': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/sales-channels/{sales_channel_id}',
		description: 'Change the public address of a sales channel.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.replaceVariantPrices': {
		method: 'PATCH',
		path: '/api/ecommerce/v1/stores/{store_id}/products/{product_id}/variants/batch',
		description:
			'Replace each supplied variant price list in full. Inventory changes affect availability.',
		riskLevel: 'destructive',
		empty: false,
	},
	'hosting.uploadFile': {
		method: 'POST',
		path: '/api/hosting/v1/files/upload-urls',
		description:
			'Upload a file of up to 32 MiB to public_html. This overwrites any existing file at that path.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ecommerce.uploadProductImage': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/products/{product_id}/images/upload-url',
		description:
			'Upload an image of up to 15 MB to staging and return its object name for attachment to a product.',
		riskLevel: 'write',
		empty: false,
	},
	'ecommerce.exportProducts': {
		method: 'POST',
		path: '/api/ecommerce/v1/stores/{store_id}/products/export-url',
		description:
			'Download the store catalogue as a CSV without returning the temporary download URL.',
		riskLevel: 'read',
		empty: false,
	},
	'reach.listProfiles': {
		method: 'GET',
		path: '/api/reach/v1/profiles',
		description: 'Find the Reach profile UUID for your mailing audience.',
		riskLevel: 'read',
		empty: false,
	},
	'reach.listTemplates': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/templates',
		description: 'Find email template UUIDs for campaign drafts.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.list': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/contacts',
		description:
			'List contacts in a Reach profile by subscription status, tag or search text.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.get': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/contacts/{contactUuid}',
		description: 'Read a contact and its subscription details.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.create': {
		method: 'POST',
		path: '/api/reach/v1/profiles/{profileUuid}/contacts',
		description:
			'Add a contact to the mailing audience. Existing contacts keep populated fields. Double opt-in sends the new contact a confirmation email and leaves them pending.',
		riskLevel: 'destructive',
		empty: false,
	},
	'contacts.createBulk': {
		method: 'POST',
		path: '/api/reach/v1/profiles/{profileUuid}/contacts/bulk',
		description:
			'Start a background contact import. Success means queued. Existing contacts keep populated fields. Double opt-in sends new contacts a confirmation email. Check contacts.list before retrying.',
		riskLevel: 'destructive',
		empty: false,
	},
	'contacts.update': {
		method: 'PATCH',
		path: '/api/reach/v1/profiles/{profileUuid}/contacts/{contactUuid}',
		description:
			'Edit the address or subscription status of a contact. Changing the subscription affects future deliveries.',
		riskLevel: 'destructive',
		empty: false,
	},
	'contacts.delete': {
		method: 'DELETE',
		path: '/api/reach/v1/profiles/{profileUuid}/contacts/{contactUuid}',
		description: 'Delete a contact from this Reach profile.',
		riskLevel: 'destructive',
		empty: false,
	},
	'contacts.listFields': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/contacts/fields',
		description:
			'Find the field and choice UUIDs needed to set custom contact fields.',
		riskLevel: 'read',
		empty: false,
	},
	'segments.list': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/segmentation/segments',
		description: 'List saved campaign audiences.',
		riskLevel: 'read',
		empty: false,
	},
	'segments.get': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/segmentation/segments/{segmentUuid}',
		description: 'Read a segment and its conditions.',
		riskLevel: 'read',
		empty: false,
	},
	'segments.create': {
		method: 'POST',
		path: '/api/reach/v1/profiles/{profileUuid}/segmentation/segments',
		description:
			'Save a new segment using conditions from segments.listAttributes.',
		riskLevel: 'write',
		empty: false,
	},
	'segments.update': {
		method: 'PUT',
		path: '/api/reach/v1/profiles/{profileUuid}/segmentation/segments/{segmentUuid}',
		description:
			'Replace the segment definition. Changes affect the audience of campaigns using it.',
		riskLevel: 'destructive',
		empty: false,
	},
	'segments.delete': {
		method: 'DELETE',
		path: '/api/reach/v1/profiles/{profileUuid}/segmentation/segments/{segmentUuid}',
		description: 'Delete this segment from the profile.',
		riskLevel: 'destructive',
		empty: false,
	},
	'segments.listContacts': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/segmentation/segments/{segmentUuid}/contacts',
		description: 'List contacts matching the saved segment.',
		riskLevel: 'read',
		empty: false,
	},
	'segments.count': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/segmentation/segments/{segmentUuid}/count',
		description: 'Count the contacts matching this audience before sending.',
		riskLevel: 'read',
		empty: false,
	},
	'segments.listAttributes': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/segmentation/filters/attributes',
		description: 'List available segment attributes and supported comparisons.',
		riskLevel: 'read',
		empty: false,
	},
	'tags.list': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/tags',
		description: 'List profile tags and their UUIDs.',
		riskLevel: 'read',
		empty: false,
	},
	'tags.create': {
		method: 'POST',
		path: '/api/reach/v1/profiles/{profileUuid}/tags',
		description: 'Create tags or find existing tags by name.',
		riskLevel: 'write',
		empty: false,
	},
	'tags.update': {
		method: 'PATCH',
		path: '/api/reach/v1/profiles/{profileUuid}/tags/{tagUuid}',
		description: 'Rename a custom contact tag.',
		riskLevel: 'write',
		empty: false,
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/api/reach/v1/profiles/{profileUuid}/tags/{tagUuid}',
		description: 'Remove a tag from the profile and all associated contacts.',
		riskLevel: 'destructive',
		empty: false,
	},
	'tags.assign': {
		method: 'POST',
		path: '/api/reach/v1/profiles/{profileUuid}/tags/{tagUuid}/contacts/{contactUuid}',
		description:
			'Assign a contact to a tag. This can change the audience of a mailing.',
		riskLevel: 'destructive',
		empty: false,
	},
	'tags.remove': {
		method: 'DELETE',
		path: '/api/reach/v1/profiles/{profileUuid}/tags/{tagUuid}/contacts/{contactUuid}',
		description: 'Remove a contact from a tag without deleting the contact.',
		riskLevel: 'destructive',
		empty: false,
	},
	'campaigns.list': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/campaigns',
		description: 'List campaigns by status or type.',
		riskLevel: 'read',
		empty: false,
	},
	'campaigns.get': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/campaigns/{campaignUuid}',
		description:
			'Check the saved audience, subject and delivery status of a campaign.',
		riskLevel: 'read',
		empty: false,
	},
	'campaigns.create': {
		method: 'POST',
		path: '/api/reach/v1/profiles/{profileUuid}/campaigns',
		description:
			'Create an unsent draft with a verified sender. Check reach.getSenderDomain and choose a template from reach.listTemplates or reach.createTemplate.',
		riskLevel: 'write',
		empty: false,
	},
	'campaigns.update': {
		method: 'PATCH',
		path: '/api/reach/v1/profiles/{profileUuid}/campaigns/{campaignUuid}',
		description:
			'Edit a draft, scheduled or failed campaign. Editing a failed campaign returns it to draft. Supply all_contacts with either segment list. Segment lists replace the current audience. Omit all audience fields to preserve it.',
		riskLevel: 'destructive',
		empty: false,
	},
	'campaigns.send': {
		method: 'POST',
		path: '/api/reach/v1/profiles/{profileUuid}/campaigns/{campaignUuid}/send',
		description:
			'Irreversibly email the stored audience. Check the subject, verified sender, template and recipients first. Success means queued. Poll campaigns.get for publish or failed before considering a retry.',
		riskLevel: 'destructive',
		empty: false,
	},
	'billing.listPaymentMethods': {
		method: 'GET',
		path: '/api/billing/v1/payment-methods',
		description:
			'Find a payment method ID and check which method is the default before approving a charge.',
		riskLevel: 'read',
		empty: false,
	},
	'vps.setRootPassword': {
		method: 'PUT',
		path: '/api/vps/v1/virtual-machines/{virtualMachineId}/root-password',
		description:
			'Replace the VPS root password. Use 12 to 50 characters including upper and lower case, a digit and a supported symbol. Check vps.getAction.',
		riskLevel: 'destructive',
		empty: false,
	},
	'reach.createTemplate': {
		method: 'POST',
		path: '/api/reach/v1/profiles/{profileUuid}/templates',
		description:
			'Save a reusable HTML email template. The service sanitizes HTML. Use the returned uuid as template_uuid in campaigns.create or campaigns.update.',
		riskLevel: 'write',
		empty: false,
	},
	'reach.getTemplate': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/templates/{templateUuid}',
		description:
			'Read template HTML and unrendered personalization tags. Use the template_uuid from campaigns.get or reach.listTemplates.',
		riskLevel: 'read',
		empty: false,
	},
	'reach.listDomainVerifications': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/domains/verifications',
		description:
			'List pending and verified sender domains. Ownership verification alone does not connect a domain. Check reach.getSenderDomain before sending.',
		riskLevel: 'read',
		empty: false,
	},
	'reach.getSenderDomain': {
		method: 'GET',
		path: '/api/reach/v1/profiles/{profileUuid}/domains',
		description:
			'Check the connected sending domain and any suspended senders. A profile needs an active domain before campaigns.send. Null fields mean no domain is connected.',
		riskLevel: 'read',
		empty: false,
	},
	'managedApps.getCatalogItem': {
		method: 'GET',
		path: '/api/managed-apps/v1/virtual-machines/{virtualMachineId}/catalog/{catalogApplicationId}',
		description:
			'Inspect an app and required .env settings before deploying or recreating it. Generated defaults can contain credentials and are omitted. Find IDs with managedApps.listVirtualMachines and managedApps.listCatalogItems.',
		riskLevel: 'read',
		empty: false,
	},
} as const;
