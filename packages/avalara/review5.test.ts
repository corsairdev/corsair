// Review 5 of the AvaTax plugin: bodies that repeat a path field (Y99), the void reason, writes
// that change future tax (Y87/Y73), tax-ID synonyms (Y100), the funding widget script (Y84) and the
// fail-closed mask depth. Bodies follow the AvaTax v2 swagger (rest.avatax.com/swagger/v2/swagger.json):
// CustomerModel, ItemModel and VoidTransactionModel, with their own property examples.
import { createAvalaraOperation } from './endpoints';
import { avalaraEndpointMeta } from './endpoints/catalog';
import type { AvalaraContext } from './index';
import { AVALARA_TOO_DEEP, maskAvalaraAnswer } from './mask';

const KEY = 'A1B2C3D4E5F60718';
const ACCOUNT_ID = '2001234567';
const API = 'https://rest.avatax.com/api/v2';

type Sent = { url: string; method: string; body: unknown };
let sent: Sent[] = [];

/** Answers every call with `body` as JSON. */
// `unknown` because each case answers its own JSON body.
function respond(body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: String(input),
			method: String(init?.method ?? 'GET'),
			body: init?.body,
		});
		return Response.json(body);
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

function context(): AvalaraContext {
	return {
		key: KEY,
		keys: {},
		options: { accountId: ACCOUNT_ID },
		db: {},
		$getAccountId: async () => '',
	} as unknown as AvalaraContext;
}

// `unknown` because a sent body is the JSON string the client wrote.
function json(body: unknown): unknown {
	return JSON.parse(String(body));
}

describe('bodies that repeat a path field (Y99)', () => {
	it('multiDocument.void sends the void reason as the body code', async () => {
		respond({
			id: 1,
			code: 'C-1042',
			type: 'SalesInvoice',
			status: 'Cancelled',
		});
		await createAvalaraOperation('multiDocument.void')(context(), {
			code: 'C-1042',
			type: 'SalesInvoice',
			reason: 'DocVoided',
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			`${API}/transactions/multidocument/C-1042/type/SalesInvoice/void`,
		);
		expect(json(sent[0]?.body)).toEqual({ code: 'DocVoided' });
	});

	it('multiDocument.void refuses a call without a reason, before calling AvaTax', async () => {
		respond({});
		await expect(
			createAvalaraOperation('multiDocument.void')(context(), {
				code: 'C-1042',
				type: 'SalesInvoice',
			} as never),
		).rejects.toThrow(/reason/);
		expect(sent).toHaveLength(0);
	});

	it('customers.update sends the customer code and company ID in the body too', async () => {
		respond({});
		await createAvalaraOperation('customers.update')(context(), {
			companyId: 12345,
			customerCode: '9b39a79f-a660-4d95-a0e8-15e31239cc8e',
			name: 'Dr. Bob Example',
			line1: '645 Main Street',
			city: 'Irvine',
			postalCode: '92614',
			country: 'US',
			region: 'CA',
			emailAddress: 'dr.bob.example@example.org',
		});
		expect(sent[0]?.method).toBe('PUT');
		expect(sent[0]?.url).toBe(
			`${API}/companies/12345/customers/9b39a79f-a660-4d95-a0e8-15e31239cc8e`,
		);
		expect(json(sent[0]?.body)).toEqual({
			companyId: 12345,
			customerCode: '9b39a79f-a660-4d95-a0e8-15e31239cc8e',
			name: 'Dr. Bob Example',
			line1: '645 Main Street',
			city: 'Irvine',
			postalCode: '92614',
			country: 'US',
			region: 'CA',
			emailAddress: 'dr.bob.example@example.org',
		});
	});

	it("items.update sends the item's id in the body too (companyId is read-only there)", async () => {
		respond({});
		await createAvalaraOperation('items.update')(context(), {
			companyId: 12345,
			id: 56789,
			itemCode: 'CERMUG',
			taxCode: 'P0000000',
			description: 'Ceramic Mug',
		});
		expect(sent[0]?.url).toBe(`${API}/companies/12345/items/56789`);
		expect(json(sent[0]?.body)).toEqual({
			id: 56789,
			itemCode: 'CERMUG',
			taxCode: 'P0000000',
			description: 'Ceramic Mug',
		});
	});
});

describe('CertExpress invitations (Y54)', () => {
	it('refuses a Download invitation, whose link the plugin never hands back', async () => {
		respond([]);
		await expect(
			createAvalaraOperation('certExpressInvites.create')(context(), {
				companyId: 1,
				customerCode: 'C-1042',
				items: [
					{
						recipient: 'bob@example.org',
						coverLetterTitle: 'STANDARD_REQUEST',
						deliveryMethod: 'Download',
					},
				],
			} as never),
		).rejects.toThrow(/deliveryMethod/);
		expect(sent).toHaveLength(0);
	});
});

describe('risk levels (review 5: Y16, Y73, Y87, X46)', () => {
	it.each([
		// Future tax calculation
		'nexus.create',
		'nexus.update',
		'nexus.declareByAddress',
		'companies.initialize',
		'companies.create',
		'taxRules.create',
		'taxRules.createCountryCoefficients',
		'customRules.create',
		'batches.createCustomRules',
		'batches.createAdvancedRules',
		'jurisdictionOverrides.create',
		'apConfigSettings.update',
		'distanceThresholds.create',
		'currencyRoundingRules.create',
		'exchangeRateProviderConfigs.create',
		'companies.createParameters',
		'locations.updateParameter',
		// "All data from the existing object will be replaced"
		'customers.update',
		'items.update',
		'settings.update',
		// Exemption on and off: one level
		'certificates.linkCustomers',
		'certificates.unlinkCustomers',
		'customers.linkCertificates',
		'customers.unlinkCertificates',
		// Billed classification work
		'items.initiateHsCodeClassification',
		'items.createTaxCodeClassificationRequest',
		'items.createTaxCodeBatch',
	] as const)('%s needs approval', (id) => {
		expect(avalaraEndpointMeta[id].riskLevel).toBe('destructive');
	});

	it('says a replacing PUT clears what it leaves out', () => {
		expect(avalaraEndpointMeta['customers.update'].description).toMatch(
			/a field left out is cleared/,
		);
	});
});

describe('descriptions (Y25)', () => {
	it("names the plugin's operations, not AvaTax's method names", () => {
		const text = Object.values(avalaraEndpointMeta)
			.map((meta) => meta.description)
			.join('\n');
		expect(text).not.toMatch(
			/\bGetCertificateSetup\b|\bListNexus\b|\bCreateTransaction\(\)/,
		);
		expect(avalaraEndpointMeta['transactions.verify'].description).toMatch(
			/`Saved` transaction to `Posted`/,
		);
	});

	it('leaves the exemption setup paragraph to the setup operations and the overview', () => {
		const repeated = Object.entries(avalaraEndpointMeta).filter(([, meta]) =>
			meta.description.includes(
				'Before you can use any exemption certificates',
			),
		);
		expect(repeated).toEqual([]);
		expect(avalaraEndpointMeta['certificates.getSetup'].description).toMatch(
			/`certificates\.requestSetup`/,
		);
	});
});

describe('tax ID synonyms (Y100)', () => {
	it.each([
		[
			'exemptNo',
			'transactions.get',
			{ lines: [{ lineNumber: '1', exemptNo: '123-45-6789' }] },
		],
		[
			'exemptionNumber',
			'certificates.get',
			{ id: 7, exemptionNumber: 'Exempt-1234' },
		],
		[
			'exemptionNo',
			'accounts.audit',
			{ value: [{ exemptionNo: 'WA-48213097' }] },
		],
	] as const)('masks %s like a taxpayer ID', (key, id, answer) => {
		const masked = JSON.stringify(maskAvalaraAnswer(id, answer));
		expect(masked).toMatch(new RegExp(`"${key}":"\\*\\*\\*\\*\\w{4}"`));
		expect(masked).not.toMatch(/123-45-6789|Exempt-1234|WA-48213097/);
	});
});

describe('funding widget script (Y84)', () => {
	const STATUS = {
		requestId: 42,
		companyId: 12345,
		methodReturn: {
			method: 'FundingSetup',
			javaScriptReady: true,
			javaScript:
				'<script src="https://fundingwidget.avalara.com/widget.js"></script>',
		},
		status: 'Created',
	};

	it('drops the script from fundingRequests.get and companies.listFundingRequests', () => {
		for (const [id, answer] of [
			['fundingRequests.get', STATUS],
			['companies.listFundingRequests', [STATUS]],
		] as const) {
			const masked = JSON.stringify(maskAvalaraAnswer(id, answer));
			expect(masked).not.toContain('fundingwidget');
			expect(masked).toContain('"javaScriptReady":true');
		}
	});

	it('keeps it on fundingRequests.getWidget, which needs approval', () => {
		expect(maskAvalaraAnswer('fundingRequests.getWidget', STATUS)).toEqual(
			STATUS,
		);
		expect(avalaraEndpointMeta['fundingRequests.getWidget'].riskLevel).toBe(
			'destructive',
		);
	});
});

describe('mask depth', () => {
	it('leaves out what is nested deeper than the mask reads (fails closed)', () => {
		// `unknown` because the value is built level by level.
		let deep: unknown = { taxpayerIdNumber: '12-3456789' };
		for (let i = 0; i < 20; i++) deep = { inner: deep };
		const masked = JSON.stringify(maskAvalaraAnswer('companies.get', deep));
		expect(masked).not.toContain('12-3456789');
		expect(masked).toContain(AVALARA_TOO_DEEP);
	});
});
