import {
	sageintacctEndpointMeta,
	sageintacctEndpointSchemas,
	sageintacctEndpointsNested,
} from './endpoints/catalog';
import {
	SageIntacctManifestSchema,
	sageintacctManifest,
	sageintacctOperations,
} from './endpoints/manifest';
import {
	getSageIntacctInputSchema,
	sageintacctInputFields,
	withoutReadOnly,
} from './endpoints/openapi-schema';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const ids = sageintacctOperations.map((operation) => operation.id).sort();

type Id = keyof typeof sageintacctEndpointMeta;
const meta = (id: string) =>
	sageintacctEndpointMeta[id as Id] as {
		riskLevel: string;
		irreversible?: boolean;
	};

describe('manifest and catalog', () => {
	it('parses with the manifest schema', () => {
		expect(
			SageIntacctManifestSchema.safeParse(sageintacctManifest).success,
		).toBe(true);
	});

	it('has meta, schemas and an endpoint for every operation and nothing else', () => {
		const nested = Object.entries(sageintacctEndpointsNested).flatMap(
			([group, actions]) =>
				Object.keys(actions).map((action) => `${group}.${action}`),
		);
		expect(nested.sort()).toEqual(ids);
		expect(Object.keys(sageintacctEndpointMeta).sort()).toEqual(ids);
		expect(Object.keys(sageintacctEndpointSchemas).sort()).toEqual(ids);
		expect(ids).toHaveLength(2215);
	});

	it('names every operation module.action', () => {
		for (const id of ids) {
			expect(id).toMatch(/^[a-z][A-Za-z]*\.[a-z][A-Za-z]*$/);
		}
	});

	it('knows where every input field goes', () => {
		for (const id of ids) {
			expect(() => sageintacctInputFields(id)).not.toThrow();
		}
	});

	it('leaves out the bulk job create, which Sage takes as multipart with a records file (review 7)', () => {
		expect(ids).not.toContain('bulk.createJob');
		expect(
			sageintacctOperations.find((operation) => operation.id === 'core.export')
				?.response,
		).toBe('file');
	});

	it('leaves out the session ID service, which signs in as the user (Y84)', () => {
		expect(
			sageintacctOperations.some((operation) =>
				operation.path.endsWith('/services/core/session/id'),
			),
		).toBe(false);
	});
});

describe('risk levels', () => {
	it('rates every DELETE destructive, and the four Sage calls permanent irreversible', () => {
		for (const operation of sageintacctOperations.filter(
			(entry) => entry.method === 'DELETE',
		)) {
			expect([operation.id, meta(operation.id).riskLevel]).toEqual([
				operation.id,
				'destructive',
			]);
		}
		expect(ids.filter((id) => meta(id).irreversible).sort()).toEqual([
			'accountsReceivable.deleteRecurringInvoice',
			'companyConfig.deleteSandbox',
			'orderEntry.deleteTxnDefinition',
			'purchasing.deleteTxnDefinition',
		]);
	});

	it('rates money movement, posting, access, settings and bank details destructive (Y60, Y87)', () => {
		for (const id of [
			'accountsPayable.createPayment',
			'accountsPayable.approvePayment',
			'accountsPayable.confirmPayment',
			'accountsPayable.printPayment',
			'accountsPayable.createAdvance',
			'accountsPayable.reverseBill',
			'accountsPayable.createVendor',
			'accountsPayable.updateVendor',
			'accountsReceivable.createPayment',
			'cashManagement.createFundsTransfer',
			'cashManagement.createCheckingAccount',
			'cashManagement.generateBankFile',
			'generalLedger.createJournalEntry',
			'companyConfig.createUser',
			'companyConfig.updateRole',
			'companyConfig.createCloudStorage',
			'companyConfig.refreshSandbox',
			'core.composite',
			'consolidation.consolidateBook',
			'accountsReceivable.submitCustomerRefund',
			'accountsReceivable.submitPayment',
			'accountsPayable.submitAdvance',
			'accountsReceivable.submitAdvance',
		]) {
			expect([id, meta(id).riskLevel]).toEqual([id, 'destructive']);
		}
	});

	it('keeps ordinary documents at write and reads at read', () => {
		for (const id of [
			'accountsPayable.createBill',
			'accountsPayable.submitBill',
			'accountsReceivable.createInvoice',
			'accountsReceivable.createCustomer',
			'projects.createProject',
			'reports.cancel',
		]) {
			expect([id, meta(id).riskLevel]).toEqual([id, 'write']);
		}
		for (const id of [
			'core.query',
			'core.export',
			'core.getModel',
			'reports.generalLedgerTrialBalance',
			'reports.download',
			'accountsReceivable.generatePdfInvoice',
			'bulk.getJobStatus',
		]) {
			expect([id, meta(id).riskLevel]).toEqual([id, 'read']);
		}
	});
});

describe('input schemas', () => {
	it('refuse an unknown top-level key on every operation (Y36)', () => {
		const accepted = ids.filter(
			(id) =>
				getSageIntacctInputSchema(id).safeParse({
					...(docs.apiExamples[id]?.args ?? {}),
					unexpectedField: 'x',
				}).success,
		);
		expect(accepted).toEqual([]);
	});

	it('refuse an unknown key inside a line, and take `ia::operation: delete` there', () => {
		const schema = getSageIntacctInputSchema('accountsPayable.updateBill');
		expect(
			schema.safeParse({
				key: '1288',
				lines: [{ key: '7', glAcount: { id: '6000' } }],
			}).success,
		).toBe(false);
		expect(
			schema.safeParse({
				key: '1288',
				lines: [{ key: '7', 'ia::operation': 'delete' }],
			}).success,
		).toBe(true);
	});

	it('require what Sage marks required on create (allOf members that only add required, Y95)', () => {
		const parsed = getSageIntacctInputSchema(
			'accountsPayable.createBill',
		).safeParse({ billNumber: 'INV-1' });
		expect(parsed.success).toBe(false);
		expect(
			parsed.error?.issues.map((issue) => issue.path.join('.')).sort(),
		).toEqual(['createdDate', 'dueDate']);
	});

	it('accept server-set fields carried back from a read and leave them out when sent', () => {
		const operation = sageintacctOperations.find(
			(entry) => entry.id === 'accountsPayable.updateVendor',
		);
		const read = {
			key: '45',
			id: 'GK183',
			href: '/objects/accounts-payable/vendor/45',
			name: 'Gardener Supplies',
			audit: { createdDateTime: '2026-11-01T10:00:00Z' },
		};
		expect(
			getSageIntacctInputSchema('accountsPayable.updateVendor').safeParse(read)
				.success,
		).toBe(true);
		const properties = operation?.input.properties as
			| Record<string, unknown>
			| undefined;
		expect(withoutReadOnly(read.audit, properties?.audit)).toEqual({});
	});

	it("take amounts as Sage's samples write them: strings or numbers", () => {
		const schema = getSageIntacctInputSchema('accountsPayable.createBill');
		for (const txnAmount of ['150.00', 150]) {
			expect(
				schema.safeParse({
					createdDate: '2026-12-10',
					dueDate: '2027-01-09',
					vendor: { id: 'GK183' },
					lines: [{ glAccount: { id: '6000' }, txnAmount }],
				}).success,
			).toBe(true);
		}
	});
});
