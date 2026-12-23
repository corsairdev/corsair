import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	if (!response.body) return '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

// Transport input has already passed the operation-specific schema.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	// The selected operation validates this dynamic value at runtime.
	args: Record<string, unknown>,
	// The selected operation validates this dynamic value at runtime.
): Promise<unknown> {
	const { key, clientId } = JSON.parse(resolved);

	const route = routes[id];
	const { method, path, accept, contentType, wrap } = route;
	const fields = { ...args };
	const body = fields.body;
	Reflect.deleteProperty(fields, 'body');
	const target = path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const v = fields[field];
		Reflect.deleteProperty(fields, field);
		if (
			(typeof v !== 'number' && typeof v !== 'string') ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(v))
		)
			throw new Error('Invalid path field ' + field);
		return encodeURIComponent(String(v));
	});
	const url = new URL('https://api.buildium.com' + target);
	for (const [k, v] of Object.entries(fields)) {
		if (v == null) continue;
		const list = Array.isArray(v) ? v : [v];
		for (const item of (route.csv as readonly string[]).includes(k)
			? [list.join(',')]
			: list)
			if (item != null) url.searchParams.append(k, String(item));
	}
	const headers: Record<string, string> = {
		Accept: accept,
		'x-buildium-client-id': clientId,
		'x-buildium-client-secret': key,
	};
	let payload: RequestInit['body'] | undefined;
	if (body !== undefined) {
		headers['Content-Type'] = contentType;
		payload = JSON.stringify(wrap ? { [wrap]: body } : body);
	}

	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	try {
		const res = await fetch(url, {
			method,
			headers,
			body: payload,
			redirect: 'error',
			signal: AbortSignal.timeout(60000),
		});
		if (!res.ok) {
			const code = await read(res)
				.then((s) => {
					const data = JSON.parse(s);
					const parts = [
						data?.ErrorCode,
						...(Array.isArray(data?.Errors)
							? data.Errors.map((item: { Key?: string }) => item?.Key)
							: []),
					];
					return parts
						.filter(
							(v) =>
								v != null &&
								/^[A-Za-z0-9_.:-]{1,64}$/.test(String(v)) &&
								v !== key &&
								v !== clientId,
						)
						.slice(0, 4)
						.join(':');
				})
				.catch(() => undefined);
			const suffix =
				typeof code === 'string' &&
				/^[A-Za-z0-9_.:-]{1,96}$/.test(code) &&
				code !== key
					? ' ' + code
					: '';
			throw new ApiError(
				{ method, url: id },
				{
					status: res.status,
					ok: false,
					statusText: 'Request failed',
					url: id,
					body: undefined,
				},
				'Buildium ' +
					id +
					' failed (' +
					res.status +
					')' +
					suffix +
					(res.status >= 500 ? warning : ''),
				{ retryAfter: retryAfter(res) },
			);
		}
		const text = await read(res);
		if (!text && route.empty) return null;

		const data = JSON.parse(text);
		// The file endpoint describes a single file but advertises collection paging and a total count.
		if (
			[
				'applicationTransactions.list',
				'associations.list',
				'committees.list',
				'ownershipAccountTransactions.getOwnershipAccountLedger',
				'architecturalRequests.list',
				'files.list',
				'inventoryAndAssets.getInventoryAssets',
				'leases.list',
				'leaseTransactions.getLeaseLedgers',
				'rentalProperties.list',
				'listings.list',
				'administration.listUsers',
				'applicationTransactions.getApplicationOutstandingBalances',
				'ownershipAccountTransactions.getOwnershipAccountOutstandingBalances',
				'associationUnits.list',
				'leaseTransactions.getLeaseOutstandingBalances',
				'listings.listContacts',
				'administration.listUserRoles',
				'applicationTransactions.getApplicationCharges',
				'ownershipAccountTransactions.listOwnershipAccountCharges',
				'leaseTransactions.listCharges',
				'ownershipAccounts.list',
				'leases.getMoveOutInformation',
				'inventoryAndAssets.getAssetServiceHistory',
				'associationOwners.list',
				'rentalProperties.getPreferredVendors',
				'inventoryAndAssets.listAssetCategories',
				'associationTenants.list',
				'leases.getNotes',
				'inventoryAndAssets.getInventoryStorages',
				'leases.listRenewalsForAllProperties',
				'leases.listRenewals',
				'ownershipAccountTransactions.getAssociationRecurringTransaction',
				'leaseTransactions.getLeaseRecurringTransactions',
				'applicants.list',
				'applicants.getApplications',
				'applicants.listNotes',
				'applicants.getGroups',
				'applicants.getGroupNotes',
				'boardMembers.listAssociation',
				'associationMeterReadings.getMeterReadingsForAssociation',
				'associations.getNotes',
				'associations.getPreferredVendors',
				'associations.getBankLockBoxData',
				'associationOwners.getNotes',
				'associationOwners.getUnitOccupancyStatuses',
				'ownershipAccounts.getAssociationNotes',
				'ownershipAccountTransactions.getRecurringTransactionsForAllOwnershipAccounts',
				'associationTenants.getNotes',
				'associationUnits.getNotes',
				'bankAccounts.list',
				'bankAccounts.getChecks',
				'bankAccounts.getFilesForCheck',
				'bankAccounts.getDeposits',
				'bankAccounts.listQuickDeposits',
				'bankAccounts.getReconciliations',
				'bankAccounts.getReconciliationTransactions',
				'bankAccounts.getTransactions',
				'bankAccounts.getTransfers',
				'bankAccounts.getUndepositedFunds',
				'bankAccounts.getWithdrawals',
				'bills.list',
				'bills.listFiles',
				'bills.getPayments',
				'budgets.list',
				'clientLeads.list',
				'communications.listAnnouncements',
				'communications.getAnnouncementProperties',
				'communications.getEmails',
				'communications.getEmailRecipients',
				'communications.getPhoneLogs',
				'communications.getMailingTemplates',
				'creditCardAccounts.list',
				'creditCardAccounts.getTransactions',
				'customFields.getDefinitionsByEntityType',
				'customFields.getValues',
				'customFields.getGroups',
				'files.getCategories',
				'generalLedger.getEntries',
				'generalLedger.listTransactions',
				'generalLedger.listGLAccounts',
				'generalLedger.getGlAccountBalances',
				'leases.getRent',
				'leases.getRentersInsurancePolicies',
				'leaseTransactions.getRecurringTransactionsForAllLeases',
				'leases.getRenewalHistory',
				'leases.getRentPaged',
				'rentalTenants.listTenants',
				'rentalTenants.listTenantNotes',
				'propertyGroups.list',
				'rentalProperties.getImages',
				'rentalMeterReadings.getMeterReadingsForRental',
				'rentalProperties.getNotes',
				'rentalOwners.list',
				'rentalOwners.getNotes',
				'rentalUnits.list',
				'rentalUnits.getImages',
				'rentalUnits.getNotes',
				'residentCenter.getUsers',
				'residentCenter.getRetailCashUsers',
				'tasks.list',
				'tasks.getHistories',
				'tasks.listHistoryFiles',
				'tasks.listCategories',
				'contactRequests.getTasks',
				'rentalOwnerRequests.listTasks',
				'residentRequests.getTasks',
				'toDoRequests.getToDoTasks',
				'vendors.list',
				'vendors.getNotes',
				'vendors.listTransactions',
				'vendors.listCategories',
				'workOrders.list',
			].includes(id) ||
			paged.has(id) ||
			(id === 'architecturalRequests.getFilesHistoryPaged' &&
				Array.isArray(data))
		) {
			const count = res.headers.get('x-total-count');
			return {
				items: data,
				total: count && /^\d+$/.test(count) ? Number(count) : undefined,
			};
		}
		return data;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		const reason =
			error instanceof Error && error.message === 'Response too large'
				? 'Response too large'
				: 'Request failed or response unreadable';
		throw new Error('Buildium ' + id + ': ' + reason + '.' + warning);
	}
}

const paged = new Set<string>([
	'applicationTransactions.list',
	'associations.list',
	'committees.list',
	'ownershipAccountTransactions.getOwnershipAccountLedger',
	'architecturalRequests.list',
	'files.list',
	'inventoryAndAssets.getInventoryAssets',
	'leases.list',
	'leaseTransactions.getLeaseLedgers',
	'rentalProperties.list',
	'listings.list',
	'administration.listUsers',
	'applicationTransactions.getApplicationOutstandingBalances',
	'ownershipAccountTransactions.getOwnershipAccountOutstandingBalances',
	'associationUnits.list',
	'leaseTransactions.getLeaseOutstandingBalances',
	'listings.listContacts',
	'administration.listUserRoles',
	'applicationTransactions.getApplicationCharges',
	'ownershipAccountTransactions.listOwnershipAccountCharges',
	'leaseTransactions.listCharges',
	'ownershipAccounts.list',
	'leases.getMoveOutInformation',
	'associationOwners.list',
	'rentalProperties.getPreferredVendors',
	'associationTenants.list',
	'leases.getNotes',
	'leases.listRenewalsForAllProperties',
	'leases.listRenewals',
	'ownershipAccountTransactions.getAssociationRecurringTransaction',
	'leaseTransactions.getLeaseRecurringTransactions',
	'applicants.list',
	'applicants.getApplications',
	'applicants.listNotes',
	'applicants.getGroups',
	'applicants.getGroupNotes',
	'boardMembers.listAssociation',
	'associationMeterReadings.getMeterReadingsForAssociation',
	'associations.getNotes',
	'associations.getPreferredVendors',
	'associations.getBankLockBoxData',
	'associationOwners.getNotes',
	'associationOwners.getUnitOccupancyStatuses',
	'ownershipAccounts.getAssociationNotes',
	'ownershipAccountTransactions.getRecurringTransactionsForAllOwnershipAccounts',
	'associationTenants.getNotes',
	'associationUnits.getNotes',
	'bankAccounts.list',
	'bankAccounts.getChecks',
	'bankAccounts.getFilesForCheck',
	'bankAccounts.getDeposits',
	'bankAccounts.listQuickDeposits',
	'bankAccounts.getReconciliations',
	'bankAccounts.getReconciliationTransactions',
	'bankAccounts.getTransactions',
	'bankAccounts.getTransfers',
	'bankAccounts.getUndepositedFunds',
	'bankAccounts.getWithdrawals',
	'bills.list',
	'bills.listFiles',
	'bills.getPayments',
	'budgets.list',
	'clientLeads.list',
	'communications.listAnnouncements',
	'communications.getAnnouncementProperties',
	'communications.getEmails',
	'communications.getEmailRecipients',
	'communications.getPhoneLogs',
	'communications.getMailingTemplates',
	'creditCardAccounts.getTransactions',
	'customFields.getGroups',
	'files.getCategories',
	'generalLedger.getEntries',
	'generalLedger.listTransactions',
	'generalLedger.listGLAccounts',
	'generalLedger.getGlAccountBalances',
	'leases.getRent',
	'leases.getRentersInsurancePolicies',
	'leaseTransactions.getRecurringTransactionsForAllLeases',
	'leases.getRenewalHistory',
	'leases.getRentPaged',
	'rentalTenants.listTenants',
	'rentalTenants.listTenantNotes',
	'propertyGroups.list',
	'rentalProperties.getImages',
	'rentalMeterReadings.getMeterReadingsForRental',
	'rentalProperties.getNotes',
	'rentalOwners.list',
	'rentalOwners.getNotes',
	'rentalUnits.list',
	'rentalUnits.getImages',
	'rentalUnits.getNotes',
	'residentCenter.getUsers',
	'residentCenter.getRetailCashUsers',
	'tasks.list',
	'tasks.getHistories',
	'tasks.listHistoryFiles',
	'tasks.listCategories',
	'contactRequests.getTasks',
	'rentalOwnerRequests.listTasks',
	'residentRequests.getTasks',
	'toDoRequests.getToDoTasks',
	'vendors.list',
	'vendors.getNotes',
	'vendors.listTransactions',
	'vendors.listCategories',
	'workOrders.list',
]);
