import { createHmac } from 'node:crypto';
import type { CorsairWebhook, WebhookRequest } from 'corsair/core';
import type { FinancialDatasetsContext } from './index';
import { financialdatasets } from './index';
import { verifyFinancialDatasetsSignature } from './webhooks';

const key = 'mock-signing-secret';
const ctx = { key } as FinancialDatasetsContext;
const testEvents = [
	[
		'balanceSheets',
		'created',
		'balance_sheets.created',
		{
			balance_sheets: [],
		},
	],
	[
		'balanceSheetSegments',
		'created',
		'balance_sheet_segments.created',
		{
			balance_sheet_segments: [],
		},
	],
	[
		'cashFlowStatements',
		'created',
		'cash_flow_statements.created',
		{
			cash_flow_statements: [],
		},
	],
	[
		'cashFlowStatementSegments',
		'created',
		'cash_flow_statement_segments.created',
		{
			cash_flow_statement_segments: [],
		},
	],
	[
		'customerConcentrations',
		'created',
		'customer_concentrations.created',
		{
			customer_concentrations: [],
		},
	],
	[
		'debtSchedules',
		'created',
		'debt_schedules.created',
		{
			debt_schedules: [],
		},
	],
	[
		'deferredRevenue',
		'created',
		'deferred_revenue.created',
		{
			deferred_revenue: [],
		},
	],
	['earnings', 'created', 'earnings.created', {}],
	[
		'equityInvestments',
		'created',
		'equity_investments.created',
		{
			equity_investments: [],
		},
	],
	['filingItems', 'metadataCreated', 'filing_items.metadata.created', {}],
	[
		'financialMetrics',
		'created',
		'financial_metrics.created',
		{
			financial_metrics: [],
		},
	],
	[
		'forwardGuidance',
		'created',
		'forward_guidance.created',
		{
			forward_guidance: [],
		},
	],
	[
		'incomeStatements',
		'created',
		'income_statements.created',
		{
			income_statements: [],
		},
	],
	[
		'incomeStatementSegments',
		'created',
		'income_statement_segments.created',
		{
			income_statement_segments: [],
		},
	],
	[
		'incomeTaxes',
		'created',
		'income_taxes.created',
		{
			income_taxes: [],
		},
	],
	[
		'inflation',
		'created',
		'inflation.created',
		{
			inflation: [],
		},
	],
	[
		'labor',
		'created',
		'labor.created',
		{
			labor: [],
		},
	],
	[
		'gdp',
		'created',
		'gdp.created',
		{
			gdp: [],
		},
	],
	[
		'insiderOwnership',
		'created',
		'insider_ownership.created',
		{
			insider_ownership: [],
		},
	],
	[
		'insiderSaleNotices',
		'created',
		'insider_sale_notices.created',
		{
			sale_notices: [],
		},
	],
	[
		'insiderTrades',
		'created',
		'insider_trades.created',
		{
			insider_trades: [],
		},
	],
	[
		'interestRates',
		'created',
		'interest_rates.created',
		{
			interest_rates: [],
		},
	],
	[
		'inventory',
		'created',
		'inventory.created',
		{
			inventory: [],
		},
	],
	[
		'investmentSecurities',
		'created',
		'investment_securities.created',
		{
			investment_securities: [],
		},
	],
	[
		'leases',
		'created',
		'leases.created',
		{
			leases: [],
		},
	],
	[
		'mergersAndAcquisitions',
		'created',
		'mergers_and_acquisitions.created',
		{
			mergers_and_acquisitions: [],
		},
	],
	[
		'nonGaapMetrics',
		'created',
		'non_gaap_metrics.created',
		{
			non_gaap_metrics: [],
		},
	],
	[
		'operatingKpis',
		'created',
		'operating_kpis.created',
		{
			operating_kpis: [],
		},
	],
	[
		'segmentCosts',
		'created',
		'segment_costs.created',
		{
			segment_costs: [],
		},
	],
	[
		'shareRepurchases',
		'created',
		'share_repurchases.created',
		{
			share_repurchases: [],
		},
	],
	[
		'stockBasedCompensation',
		'created',
		'stock_based_compensation.created',
		{
			stock_based_compensation: [],
		},
	],
	[
		'yieldCurve',
		'created',
		'yield_curve.created',
		{
			yield_curve: {},
		},
	],
] as const;
const plugin = financialdatasets({ webhookSecret: key });

function signed(
	body: object,
	seconds = Math.floor(Date.now() / 1000),
): WebhookRequest<unknown> {
	const rawBody = JSON.stringify(body, null, 2);
	const signature = createHmac('sha256', key)
		.update(`${seconds}.${rawBody}`)
		.digest('hex');
	return {
		payload: body,
		rawBody,
		headers: { 'FD-Signature': `t=${seconds},v1=${signature}` },
	};
}

it.each(testEvents)(
	'verifies and parses %s.%s',
	async (group, action, type, object) => {
		const body = {
			id: '04b97437-62cd-4ccb-b7eb-54765dbaa72d',
			type,
			api_version: '2026-05-20',
			livemode: false,
			created: 1779309269,
			data: { object },
		};
		const request = signed(body);
		const webhooks = plugin.webhooks as Record<
			string,
			Record<string, CorsairWebhook<FinancialDatasetsContext, unknown, unknown>>
		>;
		const webhook = webhooks[group]?.[action];
		const raw = { body, headers: request.headers };
		expect(plugin.pluginWebhookMatcher?.(raw)).toBe(true);
		expect(webhook?.match(raw)).toBe(true);
		await expect(webhook?.handler(ctx, request)).resolves.toEqual({
			success: true,
			data: body,
		});
		await expect(
			webhook?.handler(ctx, { ...request, rawBody: `${request.rawBody} ` }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			webhook?.handler(ctx, signed({ ...body, data: null })),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	},
);

it('rejects expired and future timestamps and missing raw bodies', () => {
	const now = 1779309269000;
	const timestamp = Math.floor(now / 1000);
	const request = signed({}, timestamp);
	expect(verifyFinancialDatasetsSignature(request, key, now)).toBe(true);
	expect(
		verifyFinancialDatasetsSignature(signed({}, timestamp - 301), key, now),
	).toBe(false);
	expect(
		verifyFinancialDatasetsSignature(signed({}, timestamp + 301), key, now),
	).toBe(false);
	expect(
		verifyFinancialDatasetsSignature(
			{ ...request, rawBody: undefined },
			key,
			now,
		),
	).toBe(false);
	expect(
		verifyFinancialDatasetsSignature(
			{ ...request, headers: { 'FD-Signature': 't=NaN,v1=00' } },
			key,
			now,
		),
	).toBe(false);
});

it('accepts the reference earnings payload and routes each destination independently', async () => {
	const rawBody =
		'{"id":"04b97437-62cd-4ccb-b7eb-54765dbaa72d","type":"earnings.created","api_version":"2026-05-20","livemode":true,"created":1779309269,"data":{"object":{"ticker":"NDSN","report_period":"2026-04-30","fiscal_period":"2026-Q2","currency":"USD","source_type":"8-K","filing_date":"2026-05-20","filing_datetime":"2026-05-20T16:33:44-04:00","filing_url":"https://www.sec.gov/Archives/edgar/data/72331/000007233126000022/0000072331-26-000022-index.htm","accession_number":"0000072331-26-000022","quarterly":{"revenue":740847000,"net_income":117316000,"earnings_per_share":2.1}}}}';
	const payload = JSON.parse(rawBody);
	const headers = {
		'FD-Signature':
			't=1779309269,v1=2f2d9f1760f8c848de72592c7301e091fa069cbeb4277236e20d00ab3747a557',
	};
	const request = { payload, rawBody, headers };
	expect(
		verifyFinancialDatasetsSignature(request, 'fixture-secret', 1779309269000),
	).toBe(true);
	expect(
		verifyFinancialDatasetsSignature(
			request,
			'other-destination',
			1779309269000,
		),
	).toBe(false);
	for (const id of ['destination-a', 'destination-b']) {
		expect(
			plugin.pluginTenantWebhookMatcher?.({
				body: payload,
				headers,
				query: { destination_id: id },
			}),
		).toEqual({ linkType: 'destination_id', externalId: id });
	}
	expect(
		plugin.pluginTenantWebhookMatcher?.({ body: payload, headers }),
	).toBeNull();
	jest.spyOn(Date, 'now').mockReturnValue(1779309269000);
	try {
		await expect(
			plugin.webhooks?.earnings.created.handler(
				{ ...ctx, key: 'fixture-secret' },
				request,
			),
		).resolves.toEqual({ success: true, data: payload });
	} finally {
		jest.restoreAllMocks();
	}
});

it('accepts a Hub-verified event without the vendor signature and validates the payload', async () => {
	const plugin = financialdatasets();
	const event = plugin.webhooks?.balanceSheets.created;
	const payload = {
		id: '6e5fb0a9-1840-4616-9f01-113a90025336',
		type: 'balance_sheets.created' as const,
		created: 1796688000,
		api_version: '2026-05-20',
		livemode: false,
		data: { object: { balance_sheets: [] } },
	};
	expect(event?.match({ body: payload, headers: {} })).toBe(true);
	const keyless = {} as FinancialDatasetsContext;
	await expect(
		event?.handler(keyless, { payload, headers: {}, hubVerified: true }),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		event?.handler(keyless, {
			payload,
			rawBody: '{}',
			headers: {},
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		success: false,
		statusCode: 400,
	});
});
