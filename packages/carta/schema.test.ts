import {
	cartaEndpointMeta,
	cartaEndpointSchemas,
	cartaEndpointsNested,
} from './endpoints/catalog';
import {
	CartaManifestSchema,
	cartaManifest,
	cartaOperations,
} from './endpoints/manifest';
import {
	cartaInputFields,
	getCartaInputSchema,
} from './endpoints/openapi-schema';

const ids = cartaOperations.map((operation) => operation.id).sort();

type Id = keyof typeof cartaEndpointMeta;
const meta = (id: string) =>
	cartaEndpointMeta[id as Id] as {
		riskLevel: string;
		irreversible?: boolean;
		description: string;
	};

describe('manifest and catalog', () => {
	it('parses with the manifest schema', () => {
		expect(CartaManifestSchema.safeParse(cartaManifest).success).toBe(true);
	});

	it('has meta, schemas and an endpoint for every operation and nothing else', () => {
		const nested = Object.entries(cartaEndpointsNested).flatMap(
			([group, actions]) =>
				Object.keys(actions).map((action) => `${group}.${action}`),
		);
		expect(nested.sort()).toEqual(ids);
		expect(Object.keys(cartaEndpointMeta).sort()).toEqual(ids);
		expect(Object.keys(cartaEndpointSchemas).sort()).toEqual(ids);
		expect(ids).toHaveLength(89);
	});

	it('names every operation api.action', () => {
		for (const id of ids) {
			expect(id).toMatch(/^[a-z][A-Za-z]*\.[a-z][A-Za-z]*$/);
		}
	});

	it('knows where every input field goes', () => {
		for (const id of ids) {
			expect(() => cartaInputFields(id)).not.toThrow();
		}
	});

	it('runs the document download as a hand-written step that returns the file (Y54)', () => {
		const download = cartaOperations.find(
			(operation) =>
				operation.id === 'portfolios.downloadFundInvestmentDocument',
		);
		expect(download?.response).toBe('file');
		expect(download?.hand).toBe(true);
		expect(
			meta('portfolios.downloadFundInvestmentDocument').description,
		).toContain('the link is not returned');
	});

	it('says which scope each operation needs, without the reference\'s "Scope(s):" prefix', () => {
		for (const id of ids) {
			expect([id, meta(id).description.startsWith('Scope')]).toEqual([
				id,
				false,
			]);
			expect([id, / OR `/.test(meta(id).description)]).toEqual([id, false]);
		}
		expect(meta('issuers.listCertificates').description).toBe(
			'Retrieve certificates. Scope: read_issuer_securities, readwrite_issuer_securities.',
		);
	});
});

describe('risk levels', () => {
	it('rates bookings, money movement, secondary transactions and OCF uploads destructive (Y60, Y87)', () => {
		const destructive = ids.filter(
			(id) => meta(id).riskLevel === 'destructive',
		);
		expect(destructive).toEqual([
			'investors.adjustCapitalCall',
			'investors.createCapitalCall',
			'investors.createCarriedInterestAllocation',
			'investors.createManagementFee',
			'issuers.createSecondaryTransaction',
			'issuers.finalizeSecondaryTransaction',
			'issuers.updateMoneyMovement',
			'issuers.updateTaxWithholding',
			'openCapTables.uploadOpenCapTable',
		]);
		expect(ids.filter((id) => meta(id).irreversible)).toEqual([
			'investors.createCapitalCall',
			'investors.createManagementFee',
			'issuers.finalizeSecondaryTransaction',
		]);
	});

	it('keeps drafts and uploads at write, and every read at read (the stock split check is a POST that reads)', () => {
		expect(ids.filter((id) => meta(id).riskLevel === 'write')).toEqual([
			'draftIssuers.createDraftIssuer',
			'files.uploadFile',
			'issuers.createDraftOptionGrant',
		]);
		for (const operation of cartaOperations) {
			if (operation.method === 'GET') {
				expect([operation.id, meta(operation.id).riskLevel]).toEqual([
					operation.id,
					'read',
				]);
			}
		}
		expect(meta('issuers.getStockSplitAssetChanges').riskLevel).toBe('read');
	});
});

describe('input schemas', () => {
	it('refuse an unknown top-level key on every operation (Y36)', () => {
		for (const id of ids) {
			expect([
				id,
				getCartaInputSchema(id).safeParse({ notAField: 1 }).success,
			]).toEqual([id, false]);
		}
	});

	it("refuse an unknown key inside a capital call's amount, and require what Carta requires", () => {
		const schema = getCartaInputSchema('investors.createCapitalCall');
		const call = {
			firmId: '186fb573-a22d-4c82-8ad3-3186f9095a41',
			fundId: '4b6a4f7b-e79d-42d2-9dc9-d35fb0df6a07',
			externalReferenceId: 'CALL-2026-Q1-0001',
			sourceSystem: 'fund-admin',
			dueDate: { value: '2026-03-31' },
			amount: { value: '1000000.00' },
			postAsDraft: true,
		};
		expect(schema.safeParse(call).success).toBe(true);
		expect(
			schema.safeParse({ ...call, amount: { value: '1.00', cents: 100 } })
				.success,
		).toBe(false);
		const { postAsDraft: _left, ...withoutDraft } = call;
		expect(schema.safeParse(withoutDraft).success).toBe(false);
	});

	it("check a due date against Carta's pattern before sending", () => {
		const schema = getCartaInputSchema('investors.createCapitalCall');
		expect(
			schema.safeParse({
				firmId: 'f',
				fundId: 'g',
				externalReferenceId: 'r',
				sourceSystem: 's',
				dueDate: { value: '03/31/2026' },
				amount: { value: '1.00' },
				postAsDraft: true,
			}).success,
		).toBe(false);
	});
});
