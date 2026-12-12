import type { ExpensifyOperationId } from './endpoints/operation-types';

export const expensifyJobs = {
	'policies.list': {
		type: 'get',
		subtype: 'policyList',
	},
	'policies.get': {
		type: 'get',
		subtype: 'policy',
	},
	'cards.listDomain': {
		type: 'get',
		subtype: 'domainCardList',
	},
	'policies.create': {
		type: 'create',
		subtype: 'policy',
	},
	'policies.update': {
		type: 'update',
		subtype: 'policy',
	},
	'reports.create': {
		type: 'create',
		subtype: 'report',
	},
	'expenses.create': {
		type: 'create',
		subtype: 'expenses',
	},
	'rules.create': {
		type: 'create',
		subtype: 'expenseRules',
	},
	'rules.update': {
		type: 'update',
		subtype: 'expenseRules',
	},
	'reports.markReimbursed': {
		type: 'update',
		subtype: 'reportStatus',
		settings: {
			status: 'REIMBURSED',
		},
	},
	'policies.updateTagApprovers': {
		type: 'update',
		subtype: 'tagApprovers',
	},
	'exports.createReport': {
		type: 'file',
		subtype: 'combinedReportData',
		job: {
			onReceive: {
				immediateResponse: ['returnRandomFileName'],
			},
		},
	},
	'exports.createReconciliation': {
		type: 'reconciliation',
		settings: {
			async: false,
		},
	},
	'exports.download': {
		type: 'download',
	},
	'employees.update': {
		type: 'update',
		subtype: 'employees',
		job: {
			dataSource: 'request',
		},
		settings: {
			entity: 'generic',
		},
	},
} as const;

export function isExpensifyRead(id: ExpensifyOperationId): boolean {
	const { type } = expensifyJobs[id];
	return type === 'get' || type === 'download';
}
