import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { schemaFromOpenApi } from '../endpoints/openapi-schema';
import type { FinancialDatasetsContext } from '../index';

const nullableText = z.string().nullish();
const schemaCache = new Map<string, z.ZodType>();
function lazyResource(schema: Record<string, unknown>) {
	return z.lazy(() => schemaFromOpenApi(schema, 'response', schemaCache));
}
function filingLevel(name: string, schema: Record<string, unknown>) {
	return z.looseObject({
		ticker: nullableText,
		accession_number: nullableText,
		filing_date: nullableText,
		form_type: nullableText,
		[name]: lazyResource(schema).nullish(),
	});
}
function releaseLevel(name: string, schema: Record<string, unknown>) {
	return z.looseObject({
		ticker: nullableText,
		accession_number: nullableText,
		sector: nullableText,
		report_period: nullableText,
		[name]: lazyResource(schema).nullish(),
	});
}
function printLevel(name: string, schema: Record<string, unknown>) {
	return z.looseObject({
		date: nullableText,
		release: nullableText,
		bank: nullableText,
		[name]: lazyResource(schema).nullish(),
	});
}
const filingMetadata = z.looseObject({
	ticker: nullableText,
	cik: nullableText,
	accession_number: nullableText,
	filing_type: nullableText,
	filing_date: nullableText,
	available_items: z.array(z.string()).nullish(),
	url: nullableText,
});

function envelope<Type extends string, Resource extends z.ZodType>(
	type: Type,
	resource: Resource,
) {
	return z.looseObject({
		id: z.uuid(),
		type: z.literal(type),
		api_version: z.string(),
		livemode: z.boolean(),
		created: z.number().int(),
		data: z.looseObject({ object: resource }),
	});
}

const events = {
	'balance_sheets.created': envelope(
		'balance_sheets.created',
		filingLevel('balance_sheets', {
			type: 'array',
			items: { $ref: 'BalanceSheet' },
		}),
	),
	'balance_sheet_segments.created': envelope(
		'balance_sheet_segments.created',
		filingLevel('balance_sheet_segments', {
			type: 'array',
			items: { $ref: 'BalanceSheetSegments' },
		}),
	),
	'cash_flow_statements.created': envelope(
		'cash_flow_statements.created',
		filingLevel('cash_flow_statements', {
			type: 'array',
			items: { $ref: 'CashFlowStatement' },
		}),
	),
	'cash_flow_statement_segments.created': envelope(
		'cash_flow_statement_segments.created',
		filingLevel('cash_flow_statement_segments', {
			type: 'array',
			items: { $ref: 'CashFlowStatementSegments' },
		}),
	),
	'customer_concentrations.created': envelope(
		'customer_concentrations.created',
		filingLevel('customer_concentrations', {
			type: 'array',
			items: { $ref: 'CustomerConcentrations' },
		}),
	),
	'debt_schedules.created': envelope(
		'debt_schedules.created',
		filingLevel('debt_schedules', {
			type: 'array',
			items: { $ref: 'DebtSchedule' },
		}),
	),
	'deferred_revenue.created': envelope(
		'deferred_revenue.created',
		filingLevel('deferred_revenue', {
			type: 'array',
			items: { $ref: 'DeferredRevenue' },
		}),
	),
	'earnings.created': envelope(
		'earnings.created',
		lazyResource({ $ref: 'EarningsRecord' }),
	),
	'equity_investments.created': envelope(
		'equity_investments.created',
		filingLevel('equity_investments', {
			type: 'array',
			items: { $ref: 'EquityInvestments' },
		}),
	),
	'filing_items.metadata.created': envelope(
		'filing_items.metadata.created',
		filingMetadata,
	),
	'financial_metrics.created': envelope(
		'financial_metrics.created',
		filingLevel('financial_metrics', {
			type: 'array',
			items: { $ref: 'FinancialMetricHistoryEntry' },
		}),
	),
	'forward_guidance.created': envelope(
		'forward_guidance.created',
		releaseLevel('forward_guidance', {
			type: 'array',
			items: { $ref: 'KPIGuidanceItem' },
		}),
	),
	'income_statements.created': envelope(
		'income_statements.created',
		filingLevel('income_statements', {
			type: 'array',
			items: { $ref: 'IncomeStatement' },
		}),
	),
	'income_statement_segments.created': envelope(
		'income_statement_segments.created',
		filingLevel('income_statement_segments', {
			type: 'array',
			items: { $ref: 'IncomeStatementSegments' },
		}),
	),
	'income_taxes.created': envelope(
		'income_taxes.created',
		filingLevel('income_taxes', {
			type: 'array',
			items: { $ref: 'IncomeTaxes' },
		}),
	),
	'inflation.created': envelope(
		'inflation.created',
		printLevel('inflation', {
			type: 'array',
			items: { $ref: 'InflationObservation' },
		}),
	),
	'labor.created': envelope(
		'labor.created',
		printLevel('labor', { type: 'array', items: { $ref: 'LaborObservation' } }),
	),
	'gdp.created': envelope(
		'gdp.created',
		printLevel('gdp', { type: 'array', items: { $ref: 'GDPObservation' } }),
	),
	'insider_ownership.created': envelope(
		'insider_ownership.created',
		filingLevel('insider_ownership', {
			type: 'array',
			items: { $ref: 'InsiderOwnership' },
		}),
	),
	'insider_sale_notices.created': envelope(
		'insider_sale_notices.created',
		filingLevel('sale_notices', {
			type: 'array',
			items: { $ref: 'InsiderSaleNotice' },
		}),
	),
	'insider_trades.created': envelope(
		'insider_trades.created',
		filingLevel('insider_trades', {
			type: 'array',
			items: { $ref: 'InsiderTrade' },
		}),
	),
	'interest_rates.created': envelope(
		'interest_rates.created',
		printLevel('interest_rates', {
			type: 'array',
			items: { $ref: 'InterestRate' },
		}),
	),
	'inventory.created': envelope(
		'inventory.created',
		filingLevel('inventory', { type: 'array', items: { $ref: 'Inventory' } }),
	),
	'investment_securities.created': envelope(
		'investment_securities.created',
		filingLevel('investment_securities', {
			type: 'array',
			items: { $ref: 'InvestmentSecurities' },
		}),
	),
	'leases.created': envelope(
		'leases.created',
		filingLevel('leases', { type: 'array', items: { $ref: 'Leases' } }),
	),
	'mergers_and_acquisitions.created': envelope(
		'mergers_and_acquisitions.created',
		filingLevel('mergers_and_acquisitions', {
			type: 'array',
			items: { $ref: 'MergersAndAcquisitions' },
		}),
	),
	'non_gaap_metrics.created': envelope(
		'non_gaap_metrics.created',
		releaseLevel('non_gaap_metrics', {
			type: 'array',
			items: { $ref: 'KPINonGAAPMetric' },
		}),
	),
	'operating_kpis.created': envelope(
		'operating_kpis.created',
		releaseLevel('operating_kpis', {
			type: 'array',
			items: { $ref: 'KPIMetric' },
		}),
	),
	'segment_costs.created': envelope(
		'segment_costs.created',
		filingLevel('segment_costs', {
			type: 'array',
			items: { $ref: 'SegmentCosts' },
		}),
	),
	'share_repurchases.created': envelope(
		'share_repurchases.created',
		filingLevel('share_repurchases', {
			type: 'array',
			items: { $ref: 'ShareRepurchases' },
		}),
	),
	'stock_based_compensation.created': envelope(
		'stock_based_compensation.created',
		filingLevel('stock_based_compensation', {
			type: 'array',
			items: { $ref: 'StockBasedCompensation' },
		}),
	),
	'yield_curve.created': envelope(
		'yield_curve.created',
		printLevel('yield_curve', { $ref: 'YieldCurve' }),
	),
} as const;
type EventName = keyof typeof events;
type Payload<Name extends EventName> = z.infer<(typeof events)[Name]>;
export type FinancialDatasetsWebhookEvent = Payload<EventName>;

function signatureHeader(
	headers: RawWebhookRequest['headers'],
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'fd-signature',
	)?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

function eventName(request: RawWebhookRequest): EventName | undefined {
	let body: unknown = request.body;
	if (typeof body === 'string') {
		try {
			body = JSON.parse(body);
		} catch {
			return undefined;
		}
	}
	if (typeof body !== 'object' || body === null || !('type' in body))
		return undefined;
	return typeof body.type === 'string' && Object.hasOwn(events, body.type)
		? (body.type as EventName)
		: undefined;
}

export function matchFinancialDatasetsWebhook(
	request: RawWebhookRequest,
): boolean {
	return (
		Boolean(signatureHeader(request.headers)) &&
		eventName(request) !== undefined
	);
}

export function matchFinancialDatasetsTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const destination = request.query?.destination_id;
	if (
		!matchFinancialDatasetsWebhook(request) ||
		typeof destination !== 'string' ||
		!/^[a-zA-Z0-9_-]{1,128}$/.test(destination)
	) {
		return null;
	}
	return { linkType: 'destination_id', externalId: destination };
}

/** Verify the destination's HMAC-SHA256 over timestamp dot raw body. */
export function verifyFinancialDatasetsSignature(
	request: WebhookRequest<unknown>,
	secret: string,
	now = Date.now(),
): boolean {
	const header = signatureHeader(request.headers);
	if (!header || !secret || !request.rawBody) return false;
	const fields = /^t=(\d+),\s*v1=([0-9a-f]{64})$/i.exec(header);
	if (!fields) return false;
	const [, timestamp, hex] = fields;
	if (!timestamp || !hex) return false;
	const seconds = Number(timestamp);
	if (
		!Number.isSafeInteger(seconds) ||
		Math.abs(Math.floor(now / 1000) - seconds) > 300
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(`${timestamp}.`)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(hex, 'hex'));
}

function webhookFor<Name extends EventName>(
	name: Name,
): CorsairWebhook<FinancialDatasetsContext, Payload<Name>, Payload<Name>> {
	const schema = events[name];
	return {
		match: (request) => eventName(request) === name,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyFinancialDatasetsSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			}
			try {
				const data = schema.parse(
					request.rawBody ? JSON.parse(request.rawBody) : request.payload,
				) as Payload<Name>;
				return { success: true, data };
			} catch {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			}
		},
	};
}

export const financialDatasetsWebhooksNested = {
	balanceSheets: { created: webhookFor('balance_sheets.created') },
	balanceSheetSegments: {
		created: webhookFor('balance_sheet_segments.created'),
	},
	cashFlowStatements: { created: webhookFor('cash_flow_statements.created') },
	cashFlowStatementSegments: {
		created: webhookFor('cash_flow_statement_segments.created'),
	},
	customerConcentrations: {
		created: webhookFor('customer_concentrations.created'),
	},
	debtSchedules: { created: webhookFor('debt_schedules.created') },
	deferredRevenue: { created: webhookFor('deferred_revenue.created') },
	earnings: { created: webhookFor('earnings.created') },
	equityInvestments: { created: webhookFor('equity_investments.created') },
	filingItems: { metadataCreated: webhookFor('filing_items.metadata.created') },
	financialMetrics: { created: webhookFor('financial_metrics.created') },
	forwardGuidance: { created: webhookFor('forward_guidance.created') },
	incomeStatements: { created: webhookFor('income_statements.created') },
	incomeStatementSegments: {
		created: webhookFor('income_statement_segments.created'),
	},
	incomeTaxes: { created: webhookFor('income_taxes.created') },
	inflation: { created: webhookFor('inflation.created') },
	labor: { created: webhookFor('labor.created') },
	gdp: { created: webhookFor('gdp.created') },
	insiderOwnership: { created: webhookFor('insider_ownership.created') },
	insiderSaleNotices: { created: webhookFor('insider_sale_notices.created') },
	insiderTrades: { created: webhookFor('insider_trades.created') },
	interestRates: { created: webhookFor('interest_rates.created') },
	inventory: { created: webhookFor('inventory.created') },
	investmentSecurities: {
		created: webhookFor('investment_securities.created'),
	},
	leases: { created: webhookFor('leases.created') },
	mergersAndAcquisitions: {
		created: webhookFor('mergers_and_acquisitions.created'),
	},
	nonGaapMetrics: { created: webhookFor('non_gaap_metrics.created') },
	operatingKpis: { created: webhookFor('operating_kpis.created') },
	segmentCosts: { created: webhookFor('segment_costs.created') },
	shareRepurchases: { created: webhookFor('share_repurchases.created') },
	stockBasedCompensation: {
		created: webhookFor('stock_based_compensation.created'),
	},
	yieldCurve: { created: webhookFor('yield_curve.created') },
} as const;

function entry(name: EventName): {
	description: string;
	payload: z.ZodType;
	response: z.ZodType;
} {
	return {
		description: `Financial Datasets ${name} event.`,
		payload: events[name],
		response: events[name],
	};
}

export const financialDatasetsWebhookSchemas = {
	'balanceSheets.created': entry('balance_sheets.created'),
	'balanceSheetSegments.created': entry('balance_sheet_segments.created'),
	'cashFlowStatements.created': entry('cash_flow_statements.created'),
	'cashFlowStatementSegments.created': entry(
		'cash_flow_statement_segments.created',
	),
	'customerConcentrations.created': entry('customer_concentrations.created'),
	'debtSchedules.created': entry('debt_schedules.created'),
	'deferredRevenue.created': entry('deferred_revenue.created'),
	'earnings.created': entry('earnings.created'),
	'equityInvestments.created': entry('equity_investments.created'),
	'filingItems.metadataCreated': entry('filing_items.metadata.created'),
	'financialMetrics.created': entry('financial_metrics.created'),
	'forwardGuidance.created': entry('forward_guidance.created'),
	'incomeStatements.created': entry('income_statements.created'),
	'incomeStatementSegments.created': entry('income_statement_segments.created'),
	'incomeTaxes.created': entry('income_taxes.created'),
	'inflation.created': entry('inflation.created'),
	'labor.created': entry('labor.created'),
	'gdp.created': entry('gdp.created'),
	'insiderOwnership.created': entry('insider_ownership.created'),
	'insiderSaleNotices.created': entry('insider_sale_notices.created'),
	'insiderTrades.created': entry('insider_trades.created'),
	'interestRates.created': entry('interest_rates.created'),
	'inventory.created': entry('inventory.created'),
	'investmentSecurities.created': entry('investment_securities.created'),
	'leases.created': entry('leases.created'),
	'mergersAndAcquisitions.created': entry('mergers_and_acquisitions.created'),
	'nonGaapMetrics.created': entry('non_gaap_metrics.created'),
	'operatingKpis.created': entry('operating_kpis.created'),
	'segmentCosts.created': entry('segment_costs.created'),
	'shareRepurchases.created': entry('share_repurchases.created'),
	'stockBasedCompensation.created': entry('stock_based_compensation.created'),
	'yieldCurve.created': entry('yield_curve.created'),
} as const;
