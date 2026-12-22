export const routes = {
	'subscription.getStatus': {
		method: 'GET',
		path: '/subscription/status',
		description:
			'Check the current subscription and its usage limits. Available on Core, Pro, and High RPM subscriptions.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.list': {
		method: 'GET',
		path: '/subscribeddomains',
		description:
			'List the domains monitored by this subscription. Available on Core and Pro subscriptions.',
		riskLevel: 'read',
		empty: false,
	},
	'breaches.list': {
		method: 'GET',
		path: '/breaches',
		description: 'Returns the full breach catalogue.',
		riskLevel: 'read',
		empty: false,
	},
	'breaches.get': {
		method: 'GET',
		path: '/breach/{name}',
		description:
			'Returns the full breach model for a single breach identified by its stable Name value.',
		riskLevel: 'read',
		empty: false,
	},
	'breaches.getLatest': {
		method: 'GET',
		path: '/latestbreach',
		description: 'Returns the most recently added breach based on AddedDate.',
		riskLevel: 'read',
		empty: false,
	},
	'dataClasses.list': {
		method: 'GET',
		path: '/dataclasses',
		description:
			'Returns the names of data classes seen across breaches in the system.',
		riskLevel: 'read',
		empty: false,
	},
	'dataClasses.listDescriptions': {
		method: 'GET',
		path: '/dataclasses/descriptions',
		description:
			'Returns the data classes seen across breaches in the system, including a description and two Iconify identifiers for each class.',
		riskLevel: 'read',
		empty: false,
	},
	'accounts.listBreaches': {
		method: 'GET',
		path: '/breachedaccount/{account}',
		description:
			'Find breaches affecting an email address. Available on Core, Pro and High RPM subscriptions.',
		riskLevel: 'read',
		empty: false,
	},
	'accounts.listPastes': {
		method: 'GET',
		path: '/pasteaccount/{account}',
		description:
			'List pastes containing an email address. Available on Core, Pro, and High RPM subscriptions.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.listBreaches': {
		method: 'GET',
		path: '/breacheddomain/{domain}',
		description:
			'Find breached accounts on a verified domain. Available on Core and Pro subscriptions.',
		riskLevel: 'read',
		empty: false,
	},
	'accounts.searchRange': {
		method: 'GET',
		path: '/breachedaccount/range/{prefix}',
		description:
			'Look up breaches using the first six characters of an account hash. Available on Pro and High RPM subscriptions.',
		riskLevel: 'read',
		empty: false,
	},
	'domains.verifyDns': {
		method: 'POST',
		path: '/domainverification/verifydnstoken',
		description:
			'Verify domain control using the published DNS record. Available on Pro subscriptions.',
		riskLevel: 'write',
		empty: false,
	},
	'domains.verifyMeta': {
		method: 'POST',
		path: '/domainverification/verifymetatag',
		description:
			'Checks the public HTTPS home page for a matching tag in its HTML head.',
		riskLevel: 'write',
		empty: false,
	},
	'domains.sendEmail': {
		method: 'POST',
		path: '/domainverification/sendemail',
		description:
			'Send a domain verification email to an approved mailbox. Available on Pro subscriptions.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.remove': {
		method: 'DELETE',
		path: '/subscribeddomains/{domain}',
		description: 'Stop monitoring a domain.',
		riskLevel: 'destructive',
		empty: false,
	},
	'domains.generateDnsToken': {
		method: 'POST',
		path: '/domainverification/generatednstoken',
		description: 'Generate a DNS verification token for a domain',
		riskLevel: 'read',
		empty: false,
	},
	'domains.generateMetaTag': {
		method: 'POST',
		path: '/domainverification/generatemetatag',
		description: 'Generate a home page verification meta tag',
		riskLevel: 'read',
		empty: false,
	},
	'exposures.byEmail': {
		method: 'GET',
		path: '/stealerlogsbyemail/{email}',
		description:
			'Get all stealer log domains for an email address on a verified domain with an eligible subscription.',
		riskLevel: 'read',
		empty: false,
	},
	'exposures.byEmailDomain': {
		method: 'GET',
		path: '/stealerlogsbyemaildomain/{domain}',
		description:
			'Get all stealer log email aliases for an email domain on a verified domain with an eligible subscription.',
		riskLevel: 'read',
		empty: false,
	},
	'exposures.byWebsiteDomain': {
		method: 'GET',
		path: '/stealerlogsbywebsitedomain/{domain}',
		description:
			'Get all stealer log email addresses for a website domain on a verified domain with an eligible subscription.',
		riskLevel: 'read',
		empty: false,
	},
} as const;
