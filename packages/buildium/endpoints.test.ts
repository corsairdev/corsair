import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { buildium, buildiumEndpointSchemas } from './index';

const wire: {
	id: string;
	args: object;
	method: string;
	path: string;
	query: string[][];
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	body: unknown;
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	response: unknown;
	status: number;
	risk: string;
	accept: string;
	contentType: string;
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));
// The fixture harness exercises heterogeneous operation types and malformed payloads.
const examples: unknown = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
// Fixtures are snapshots from the API reference, independent of runtime routing.
const options = { key: 'fixture', ...{ clientId: 'client-fixture' } };
const plugin = buildium({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The fixture harness exercises heterogeneous operation types and malformed payloads.
const api = app.buildium.api as unknown as Record<
	string,
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The fixture harness exercises heterogeneous operation types and malformed payloads.
function call(id: string, args: unknown) {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
}
const mock = jest.spyOn(globalThis, 'fetch');
afterEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
it.each(wire)('$id $method $path', async (c) => {
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: c.accept === 'text/csv'
					? 'column\nvalue'
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(reply).toBeDefined();
	expect(mock).toHaveBeenCalledTimes(1);
	const [u, init] = mock.mock.calls[0]!;
	const url = new URL(String(u));
	expect(url.origin + url.pathname).toBe('https://api.buildium.com' + c.path);
	expect([...url.searchParams].sort()).toEqual([...c.query].sort());
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries({
		'x-buildium-client-id': 'client-fixture',
		'x-buildium-client-secret': 'fixture',
	}))
		expect(h.get(k)).toBe(v);
	expect(h.get('Accept')).toBe(c.accept);
	expect(h.get('Content-Type') ?? '').toBe(c.contentType);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(
		endpointMeta[c.id as keyof typeof buildiumEndpointSchemas].riskLevel,
	).toBe(c.risk);
});
it('parses vendor examples', () => {
	for (const v of examples as {
		id: keyof typeof buildiumEndpointSchemas;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		input?: unknown;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		output?: unknown;
	}[]) {
		const io = 'input' in v ? 'input' : 'output';
		const selected = buildiumEndpointSchemas[v.id] as {
			input: import('zod').ZodType;
			output: import('zod').ZodType;
		};
		const parsed = selected[io].safeParse(v[io]);
		if (!parsed.success)
			throw new Error(
				v.id + ' ' + io + ' ' + parsed.error.issues[0]?.path.join('.'),
			);
		expect(parsed.success).toBe(true);
	}
});
const build = async (ctx: object) =>
	plugin.keyBuilder!(
		{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
		'endpoint',
	);
it('resolves stored fields independently and isolates accounts', async () => {
	const saved = await build({
		hasExplicitAccount: false,
		keys: { get_api_key: async () => 'stored' },
	});
	expect(JSON.parse(saved)).toMatchObject({ ...options, key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
	])
		await expect(build(scope)).rejects.toThrow();
	await expect(
		build({
			hasExplicitAccount: false,
			keys: { get_api_key: async () => 'bad\nkey' },
		}),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('keeps HTTP status without provider text', async () => {
	const c = wire.find((v) => v.id === 'account.get')!;
	mock.mockResolvedValueOnce(new Response('private message', { status: 403 }));
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 403 });
});
it('keeps the vendor count with a repeated rental type filter', async () => {
	mock.mockResolvedValueOnce(
		Response.json([{ Id: 14, Name: 'Office' }], {
			headers: { 'X-Total-Count': '372' },
		}),
	);
	expect(
		await call('rentalProperties.list', {
			offset: 0,
			limit: 1,
			types: ['Residential', 'Commercial'],
		}),
	).toEqual({ items: [{ Id: 14, Name: 'Office' }], total: 372 });
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.getAll('types'),
	).toEqual(['Residential', 'Commercial']);
});
it('does not retry a payment on a dropped connection', async () => {
	const payment = wire.find((c) => c.id === 'bills.createPayment')!;
	mock.mockRejectedValueOnce(new Error('network reset'));
	await expect(call(payment.id, payment.args)).rejects.toThrow(
		'Check the outcome',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('keeps the total when architectural request files arrive as a page', async () => {
	mock.mockResolvedValueOnce(
		Response.json([{ Id: 12, Title: 'Plan' }], {
			headers: { 'X-Total-Count': '75' },
		}),
	);
	expect(
		await call('architecturalRequests.getFilesHistoryPaged', {
			architecturalRequestId: 7,
			limit: 1,
			offset: 50,
		}),
	).toEqual({ items: [{ Id: 12, Title: 'Plan' }], total: 75 });
});

it('rejects a missing result for architecturalRequests.getFilesHistoryPaged', () => {
	expect(
		buildiumEndpointSchemas[
			'architecturalRequests.getFilesHistoryPaged'
		].output.safeParse({}).success,
	).toBe(false);
});

it('retains the vendor code without the response message', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				UserMessage: 'private',
				ErrorCode: 'Invalid',
				Errors: [{ Key: 'AccountId', Value: 'private' }],
			},
			{ status: 422 },
		),
	);
	await expect(call('account.get', {})).rejects.toThrow('AccountId');
});

it('requires the real bank number and keeps upload requests distinct from file transfers', () => {
	const input = wire.find((c) => c.id === 'bankAccounts.update')!;
	const body = input.body as Record<string, string>;
	expect(
		buildiumEndpointSchemas['bankAccounts.update'].input.safeParse({
			...input.args,
			body: { ...body, AccountNumber: '****1234' },
		}).success,
	).toBe(false);
	expect(
		buildiumEndpointSchemas['bankAccounts.update'].input.safeParse({
			...input.args,
			body: { ...body, AccountNumber: '1234' },
		}).success,
	).toBe(true);
	const uploads = wire.filter((c) => c.id.endsWith('.startUpload'));
	expect(uploads).toHaveLength(7);
	for (const c of uploads)
		expect(
			endpointMeta[c.id as keyof typeof endpointMeta].description,
		).toContain('Within five minutes');
});
it('keeps totals on every supplemental page', async () => {
	for (const id of [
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
	]) {
		const c = wire.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(
			Response.json([], { headers: { 'X-Total-Count': '50' } }),
		);
		expect(await call(id, c.args)).toEqual({ items: [], total: 50 });
	}
});

it('requires the right JSON Patch operands and uses documented payment settings', () => {
	const schema =
		buildiumEndpointSchemas['administration.patchGlobalPartialPaymentSettings']
			.input;
	for (const op of ['move', 'copy', 'replace', 'test', 'add'])
		expect(
			schema.safeParse({ body: [{ op, path: '/RequirePaymentsInFull' }] })
				.success,
		).toBe(false);
	expect(
		wire.find(
			(v) => v.id === 'administration.patchGlobalPartialPaymentSettings',
		)?.body,
	).toEqual([{ op: 'replace', path: '/RequirePaymentsInFull', value: true }]);
});
