export const routes = {
	'account.balance': {
		method: 'GET',
		path: '/account/get-balance',
		riskLevel: 'read',
		description: 'Read the current balance and auto-reload setting.',
		empty: false,
	},
	'account.update': {
		method: 'POST',
		path: '/account/settings',
		riskLevel: 'destructive',
		description: 'Replace the inbound and receipt callback URLs.',
		empty: false,
	},
	'numbers.list': {
		method: 'GET',
		path: '/account/numbers',
		riskLevel: 'read',
		description: 'List numbers owned by the account.',
		empty: false,
	},
	'numbers.search': {
		method: 'GET',
		path: '/number/search',
		riskLevel: 'read',
		description: 'Find available numbers by country, type or pattern.',
		empty: false,
	},
	'numbers.buy': {
		method: 'POST',
		path: '/number/buy',
		riskLevel: 'destructive',
		description: 'Rent a number. Recurring charges apply.',
		empty: false,
	},
	'numbers.cancel': {
		method: 'POST',
		path: '/number/cancel',
		riskLevel: 'destructive',
		description: 'Release a rented number.',
		empty: false,
	},
	'numbers.update': {
		method: 'POST',
		path: '/number/update',
		riskLevel: 'destructive',
		description: 'Change inbound routing for a number.',
		empty: false,
	},
	'sms.send': {
		method: 'POST',
		path: '/sms/json',
		riskLevel: 'destructive',
		description:
			'Send a text or Unicode SMS. Inspect the status of every part.',
		empty: false,
	},
} as const;
