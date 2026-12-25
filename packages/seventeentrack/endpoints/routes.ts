export const routes = {
	'account.getQuota': {
		path: '/track/v2.4/getquota',
		riskLevel: 'read',
		description:
			'Check remaining credits, daily usage and free email allowance.',
	},
	'tracking.register': {
		path: '/track/v2.4/register',
		riskLevel: 'destructive',
		description:
			'Start tracking up to 40 parcels. Each registration costs one credit, optional translation can cost one more and email can notify the recipient.',
	},
	'tracking.get': {
		path: '/track/v2.4/gettrackinfo',
		riskLevel: 'read',
		description:
			'Get stored carrier history and status for up to 40 registered parcels.',
	},
	'tracking.getRealTime': {
		path: '/track/v2.4/getRealTimeTrackInfo',
		riskLevel: 'destructive',
		description:
			'Query one parcel. Standard costs one credit, instant costs ten and starts a carrier fetch. Changes can trigger webhooks.',
	},
	'tracking.list': {
		path: '/track/v2.4/gettracklist',
		riskLevel: 'read',
		description:
			'List registered parcels in pages of 40. Filter by up to 200 comma-separated numbers, status or UTC dates.',
	},
	'tracking.push': {
		path: '/track/v2.4/push',
		riskLevel: 'destructive',
		description:
			'Send tracking updates to the configured webhook. Without a carrier, the change applies to every matching registration.',
	},
	'tracking.changeCarrier': {
		path: '/track/v2.4/changecarrier',
		riskLevel: 'destructive',
		description:
			'Reassign a carrier. Each successful change costs one credit. A number permits five changes.',
	},
	'tracking.edit': {
		path: '/track/v2.4/changeinfo',
		riskLevel: 'write',
		description:
			'Edit supplementary fields, tags and remarks without changing translation settings.',
	},
	'tracking.updateTranslation': {
		path: '/track/v2.4/changeinfo',
		riskLevel: 'destructive',
		description:
			'Change language or translation settings. Third-party translation can consume an extra credit per number and language.',
	},
	'tracking.stop': {
		path: '/track/v2.4/stoptrack',
		riskLevel: 'destructive',
		description:
			'Stop automated tracking. Restart is limited to once per number. Without a carrier, the change applies to every matching registration.',
	},
	'tracking.restart': {
		path: '/track/v2.4/retrack',
		riskLevel: 'destructive',
		description:
			'Restart stopped tracking using the single permitted restart. Without a carrier, the change applies to every matching registration.',
	},
	'tracking.delete': {
		path: '/track/v2.4/deletetrack',
		riskLevel: 'destructive',
		description:
			'Delete parcel records. Registering again costs another credit. Without a carrier, the change applies to every matching registration.',
	},
	'airCargo.register': {
		path: '/awb/v2/register',
		riskLevel: 'destructive',
		description:
			'Start automatic tracking for up to 40 air waybills using your air cargo allowance.',
	},
	'airCargo.get': {
		path: '/awb/v2/gettrackinfo',
		riskLevel: 'read',
		description:
			'Get saved flight, shipment and terminal history by air waybill number.',
	},
	'airCargo.list': {
		path: '/awb/v2/gettracklist',
		riskLevel: 'read',
		description:
			'List tracked air waybills in pages of 40 by airline, status and UTC dates.',
	},
	'airCargo.push': {
		path: '/awb/v2/push',
		riskLevel: 'destructive',
		description: 'Send selected air waybill updates to the dashboard webhook.',
	},
	'airCargo.stop': {
		path: '/awb/v2/stoptrack',
		riskLevel: 'destructive',
		description:
			'Stop automatic air waybill tracking. Only one restart is available.',
	},
	'airCargo.restart': {
		path: '/awb/v2/retrack',
		riskLevel: 'destructive',
		description: 'Restart automatic tracking for stopped air waybills once.',
	},
	'airCargo.delete': {
		path: '/awb/v2/deletetrack',
		riskLevel: 'destructive',
		description: 'Delete registered air waybills and their tracking history.',
	},
} as const;
