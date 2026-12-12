// Generated from Expensify's OpenAPI spec (https://integrations.expensify.com/Integration-Server/doc/,
// fetched 2026-12-12); expensify-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type ExpensifyJsonValue =
	| null
	| boolean
	| number
	| string
	| ExpensifyJsonValue[]
	| { [key: string]: ExpensifyJsonValue | undefined };

export const EXPENSIFY_OPERATION_IDS = [
	'cards.listDomain',
	'employees.update',
	'expenses.create',
	'exports.createReconciliation',
	'exports.createReport',
	'exports.download',
	'policies.create',
	'policies.get',
	'policies.list',
	'policies.update',
	'policies.updateTagApprovers',
	'reports.create',
	'reports.markReimbursed',
	'rules.create',
	'rules.update',
] as const;

export type ExpensifyOperationId = (typeof EXPENSIFY_OPERATION_IDS)[number];

type ExpensifyEmployeeRole =
	| 'user'
	| 'auditor'
	| 'admin'
	| 'cardAdmin'
	| 'paymentsAdmin'
	| 'peopleAdmin'
	| 'approveOnly'
	| 'guest';

export type ExpensifyOperationInputs = {
	'cards.listDomain': {
		inputSettings: {
			domain: string;
		};
	};
	'employees.update': {
		data: Array<{
			employeeEmail: string;
			employeeID: string;
			managerEmail: string;
			approvesTo?: string;
			policyID: string;
			role?: ExpensifyEmployeeRole;
			additionalPolicyIDs?: Array<string>;
			additionalPolicyIDsRole?: ExpensifyEmployeeRole;
			crossPolicyApproversRole?: ExpensifyEmployeeRole;
			isTerminated?: boolean;
			firstName?: string;
			lastName?: string;
			customField1?: string;
			customField2?: string;
			approvalLimit?: number;
			overLimitApprover?: string;
			limitApprover?: string;
			workerStatus?: string;
			domainGroupID?: string;
			shouldRemoveFromUnassignedPolicies?: boolean;
			defaultTags?: string[];
		}>;
		'dry-run': boolean;
		isPartialData?: boolean;
		setEmployeePrimaryPolicy?: 'none' | 'new_employees' | 'all_employees';
		shouldFixApprovalChains?: boolean;
		shouldSkipNotificationEmail?: boolean;
		fixFirstLevelManagersOnly?: boolean;
		defaultAdditionalPolicyIDRole?: ExpensifyEmployeeRole;
		defaultCrossPolicyApproverRole?: ExpensifyEmployeeRole;
		onFinish?: Array<{
			actionName: 'email' | 'markAsExported';
			recipients?: string;
			label?: string;
			message?: string;
		}>;
	};
	'expenses.create': {
		inputSettings: {
			employeeEmail?: string;
			transactionList: Array<{
				merchant: string;
				currency: string;
				amount: number;
				comment?: string;
				category?: string;
				tag?: string;
				billable?: boolean;
				reimbursable?: boolean;
				tax?: Record<string, ExpensifyJsonValue>;
				reportID?: string;
				created: string;
				policyID?: string;
				externalID?: string;
			}>;
		};
	};
	'exports.createReconciliation': {
		inputSettings: {
			startDate: string;
			endDate: string;
			domain: string;
			type: 'Unreported' | 'All';
			feed?: string;
		};
		template: string;
		outputSettings?: {
			fileExtension: 'csv' | 'txt' | 'json' | 'xml';
		};
		onFinish?: Array<{
			actionName: 'email' | 'markAsExported';
			recipients?: string;
			label?: string;
			message?: string;
		}>;
	};
	'exports.createReport': {
		inputSettings: {
			filters: {
				endDate?: string;
				markedAsExported?: string;
				policyIDList?: string;
			} & (
				| { reportIDList: string; startDate?: string; approvedAfter?: string }
				| { reportIDList?: string; startDate: string; approvedAfter?: string }
				| { reportIDList?: string; startDate?: string; approvedAfter: string }
			);
			reportState?: string;
			limit?: string;
		};
		template: string;
		outputSettings: {
			fileExtension: 'csv' | 'txt' | 'json' | 'xml' | 'xls' | 'xlsx' | 'pdf';
			fileBasename?: string;
		};
		onFinish?: Array<{
			actionName: 'email' | 'markAsExported';
			recipients?: string;
			label?: string;
			message?: string;
		}>;
	};
	'exports.download': {
		fileName: string;
		fileSystem?: 'reconciliation' | 'integrationServer';
	};
	'policies.create': {
		inputSettings: {
			policyName: string;
			plan?: 'team' | 'corporate';
		};
	};
	'policies.get': {
		inputSettings: {
			policyIDList: Array<string>;
			fields: Array<
				'categories' | 'reportFields' | 'tags' | 'tax' | 'employees'
			>;
			userEmail?: string;
		};
	};
	'policies.list': {
		inputSettings?: {
			adminOnly?: boolean;
			userEmail?: string;
		};
	};
	'policies.update': {
		inputSettings?: {
			policyID?: string;
			policyIDList?: Array<string>;
		};
		categories?: {
			action?: 'merge' | 'replace';
			data: Array<Record<string, ExpensifyJsonValue>>;
		};
		tags?: {
			action?: 'merge' | 'replace';
			source?: 'inline';
			data: Array<Record<string, ExpensifyJsonValue>>;
		};
		reportFields?: {
			action?: 'merge' | 'replace';
			data: Array<Record<string, ExpensifyJsonValue>>;
		};
	};
	'policies.updateTagApprovers': {
		inputSettings: {
			policyID: string;
		};
		tagApprovers: Array<{
			name: string;
			approver: string;
		}>;
	};
	'reports.create': {
		inputSettings: {
			employeeEmail: string;
			policyID: string;
			report: {
				title: string;
				fields?: Record<string, ExpensifyJsonValue>;
			};
			expenses: Array<{
				merchant: string;
				currency: string;
				amount: number;
				comment?: string;
				category?: string;
				tag?: string;
				billable?: boolean;
				reimbursable?: boolean;
				tax?: Record<string, ExpensifyJsonValue>;
				reportID?: string;
				date: string;
			}>;
		};
	};
	'reports.markReimbursed': {
		inputSettings: {
			paymentSource?: string;
			filters: {
				reportIDList: string;
			};
		};
	};
	'rules.create': {
		inputSettings: {
			policyID: string;
			employeeEmail: string;
			actions: {
				tag?: string;
				defaultBillable?: boolean;
			};
		};
	};
	'rules.update': {
		inputSettings: {
			policyID: string;
			employeeEmail: string;
			actions: {
				tag?: string;
				defaultBillable?: boolean;
			};
			ruleID: number;
		};
	};
};

type DocumentedOutputs = {
	'cards.listDomain': {
		responseCode?: number | null;
		responseMessage?: string | null;
	};
	'employees.update': {
		responseCode?: number | null;
		responseMessage?: string | null;
	};
	'expenses.create': {
		responseCode?: number | null;
		responseMessage?: string | null;
	};
	'exports.createReconciliation': {
		responseCode?: number | null;
		responseMessage?: string | null;
	};
	'exports.createReport': {
		filename?: string | null;
		responseCode?: number | null;
		responseMessage?: string | null;
	};
	'exports.download': {
		responseCode?: number | null;
		responseMessage?: string | null;
	};
	'policies.create': {
		responseCode?: number | null;
		responseMessage?: string | null;
	};
	'policies.get': {
		responseCode?: number | null;
		responseMessage?: string | null;
	};
	'policies.list': {
		policyList?: Array<{
			id?: string | null;
			name?: string | null;
			owner?: string | null;
			outputCurrency?: string | null;
			role?: string | null;
			type?: string | null;
		}> | null;
		responseCode?: number | null;
		responseMessage?: string | null;
	};
	'policies.update': {
		responseCode?: number | null;
		responseMessage?: string | null;
	};
	'policies.updateTagApprovers': {
		responseCode?: number | null;
		responseMessage?: string | null;
	};
	'reports.create': {
		responseCode?: number | null;
		responseMessage?: string | null;
	};
	'reports.markReimbursed': {
		responseCode?: number | null;
		responseMessage?: string | null;
		reportIDs?: string[] | null;
		skippedReports?: Array<{
			reportID?: string | null;
			reason?: string | null;
		}> | null;
		failedReports?: Array<{
			reportID?: string | null;
			reason?: string | null;
		}> | null;
	};
	'rules.create': {
		responseCode?: number | null;
		responseMessage?: string | null;
	};
	'rules.update': {
		responseCode?: number | null;
		responseMessage?: string | null;
	};
};

export type ExpensifyOperationOutputs = {
	[Id in keyof DocumentedOutputs]: Id extends 'exports.download'
		? import('corsair/http').FileOutput
		: DocumentedOutputs[Id] | { ok: true; status: number; response?: unknown };
};
