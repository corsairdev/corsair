// One entry per operation in carta-manifest.json, generated from Carta's published
// API description (https://docs.carta.com/api-platform/reference/). Risk levels follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { downloadFundInvestmentDocument } from './hand';
import { cartaSchemaEntry } from './openapi-schema';
import { createCartaOperation as op } from './operations';

export const cartaEndpointsNested = {
	compensation: {
		getCompensationBenchmarkAttributes: op(
			'compensation.getCompensationBenchmarkAttributes',
		),
		getCompensationBenchmarks: op('compensation.getCompensationBenchmarks'),
	},
	corporations: {
		listCorporations: op('corporations.listCorporations'),
	},
	draftIssuers: {
		createDraftIssuer: op('draftIssuers.createDraftIssuer'),
		getDraftIssuer: op('draftIssuers.getDraftIssuer'),
	},
	files: {
		uploadFile: op('files.uploadFile'),
	},
	investors: {
		adjustCapitalCall: op('investors.adjustCapitalCall'),
		createCapitalCall: op('investors.createCapitalCall'),
		createCarriedInterestAllocation: op(
			'investors.createCarriedInterestAllocation',
		),
		createManagementFee: op('investors.createManagementFee'),
		getCapitalCall: op('investors.getCapitalCall'),
		getCapitalizationTable: op('investors.getCapitalizationTable'),
		getManagementFee: op('investors.getManagementFee'),
		getStakeholderCapitalizationTable: op(
			'investors.getStakeholderCapitalizationTable',
		),
		getWaterfallResult: op('investors.getWaterfallResult'),
		listCashBalances: op('investors.listCashBalances'),
		listCertificates: op('investors.listCertificates'),
		listConvertibleNotes: op('investors.listConvertibleNotes'),
		listFirmPerformanceMetrics: op('investors.listFirmPerformanceMetrics'),
		listFirms: op('investors.listFirms'),
		listFundInterests: op('investors.listFundInterests'),
		listFundPerformanceMetrics: op('investors.listFundPerformanceMetrics'),
		listFunds: op('investors.listFunds'),
		listInvestments: op('investors.listInvestments'),
		listPartnerContacts: op('investors.listPartnerContacts'),
		listPartners: op('investors.listPartners'),
		listWarrants: op('investors.listWarrants'),
		listWaterfallHoldings: op('investors.listWaterfallHoldings'),
		listWaterfallResults: op('investors.listWaterfallResults'),
		listWaterfallTargets: op('investors.listWaterfallTargets'),
	},
	issuers: {
		createDraftOptionGrant: op('issuers.createDraftOptionGrant'),
		createSecondaryTransaction: op('issuers.createSecondaryTransaction'),
		finalizeSecondaryTransaction: op('issuers.finalizeSecondaryTransaction'),
		getCapitalizationTable: op('issuers.getCapitalizationTable'),
		getCertificate: op('issuers.getCertificate'),
		getConvertibleNote: op('issuers.getConvertibleNote'),
		getDraftOptionGrant: op('issuers.getDraftOptionGrant'),
		getIssuer: op('issuers.getIssuer'),
		getOptionGrant: op('issuers.getOptionGrant'),
		getPhantom: op('issuers.getPhantom'),
		getPiu: op('issuers.getPiu'),
		getRestrictedStockAward: op('issuers.getRestrictedStockAward'),
		getRestrictedStockUnit: op('issuers.getRestrictedStockUnit'),
		getSecondaryTransaction: op('issuers.getSecondaryTransaction'),
		getStakeholder: op('issuers.getStakeholder'),
		getStakeholderCapitalizationTable: op(
			'issuers.getStakeholderCapitalizationTable',
		),
		getStakeholderEquitySummary: op('issuers.getStakeholderEquitySummary'),
		getStockSplitAssetChanges: op('issuers.getStockSplitAssetChanges'),
		getWarrant: op('issuers.getWarrant'),
		listCertificates: op('issuers.listCertificates'),
		listConvertibleNotes: op('issuers.listConvertibleNotes'),
		listFairMarketValues: op('issuers.listFairMarketValues'),
		listInterests: op('issuers.listInterests'),
		listIssuers: op('issuers.listIssuers'),
		listOptionExercises: op('issuers.listOptionExercises'),
		listOptionGrants: op('issuers.listOptionGrants'),
		listPhantoms: op('issuers.listPhantoms'),
		listPius: op('issuers.listPius'),
		listPointsOfContact: op('issuers.listPointsOfContact'),
		listRestrictedStockAwards: op('issuers.listRestrictedStockAwards'),
		listRestrictedStockUnits: op('issuers.listRestrictedStockUnits'),
		listSars: op('issuers.listSars'),
		listShareClasses: op('issuers.listShareClasses'),
		listStakeholders: op('issuers.listStakeholders'),
		listTransactions: op('issuers.listTransactions'),
		listVestingScheduleTemplates: op('issuers.listVestingScheduleTemplates'),
		listWarrants: op('issuers.listWarrants'),
		updateMoneyMovement: op('issuers.updateMoneyMovement'),
		updateTaxWithholding: op('issuers.updateTaxWithholding'),
	},
	openCapTables: {
		getOpenCapTable: op('openCapTables.getOpenCapTable'),
		uploadOpenCapTable: op('openCapTables.uploadOpenCapTable'),
	},
	portfolios: {
		downloadFundInvestmentDocument: downloadFundInvestmentDocument,
		getCertificate: op('portfolios.getCertificate'),
		getConvertibleNote: op('portfolios.getConvertibleNote'),
		getFairMarketValue: op('portfolios.getFairMarketValue'),
		getOptionGrant: op('portfolios.getOptionGrant'),
		getPortfolio: op('portfolios.getPortfolio'),
		getRestrictedStockAward: op('portfolios.getRestrictedStockAward'),
		getRestrictedStockUnit: op('portfolios.getRestrictedStockUnit'),
		listCertificates: op('portfolios.listCertificates'),
		listConvertibleNotes: op('portfolios.listConvertibleNotes'),
		listFundInvestmentDocuments: op('portfolios.listFundInvestmentDocuments'),
		listOptionGrants: op('portfolios.listOptionGrants'),
		listPortfolioIssuers: op('portfolios.listPortfolioIssuers'),
		listPortfolios: op('portfolios.listPortfolios'),
		listRestrictedStockAwards: op('portfolios.listRestrictedStockAwards'),
		listRestrictedStockUnits: op('portfolios.listRestrictedStockUnits'),
		listSecurityTransactions: op('portfolios.listSecurityTransactions'),
	},
	user: {
		getCurrentUser: op('user.getCurrentUser'),
	},
} as const;

export const cartaEndpointMeta = {
	'compensation.getCompensationBenchmarkAttributes': {
		riskLevel: 'read',
		description:
			"Retrieve all valid compensation benchmark attributes based on a corporation's plan in Carta Total Compensation. Scope: read_compensation_benchmarks.",
	},
	'compensation.getCompensationBenchmarks': {
		riskLevel: 'read',
		description:
			"Retrieve all compensation benchmarks based on a corporation's compensation plan in Carta Total Compensation. Scope: read_compensation_benchmarks.",
	},
	'corporations.listCorporations': {
		riskLevel: 'read',
		description:
			'Retrieve the list of corporations that a user can access Carta. Scope: read_corporation_info.',
	},
	'draftIssuers.createDraftIssuer': {
		riskLevel: 'write',
		description:
			'Create a draft version of an issuer. Scope: readwrite_draftissuers.',
	},
	'draftIssuers.getDraftIssuer': {
		riskLevel: 'read',
		description:
			'Retrieve a draft version of an issuer. Scope: read_draftissuers, readwrite_draftissuers.',
	},
	'files.uploadFile': {
		riskLevel: 'write',
		description:
			'Synchronously upload a generic file as a binary payload. Scope: readwrite_file_upload.',
	},
	'investors.adjustCapitalCall': {
		riskLevel: 'destructive',
		description:
			"Changes the total amount of a capital call, in the fund's currency, and reallocates it across its interests the same way editing the capital call in the app does. The capital call keeps its ID. Idempotent on `externalReferenceId` and `sourceSystem`: a retry with the same payload returns the adjusted capital call with `replayed` set to `true`, and a different payload under a used reference is refused with 409. A request that cannot be booked is refused with 400 and a fixed message. Changes the amounts of a capital call (a token granted by your own users can adjust only unreleased calls). Scope: readwrite_investor_capitalcalls.",
	},
	'investors.createCapitalCall': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Creates a capital call for a fund-level amount, in the fund's currency, and allocates it across the fund's interests the same way the capital call wizard in the app does. When `interestIds` is empty, every interest of the fund is called. When `postAsDraft` is `true`, the capital call stays a draft: no journal is posted and no notice is sent. When it is `false`, the capital call is also released, the same as Approve & Release in the app: its journal is posted. Carta doesn't email the capital call notice to partners for calls created through the API. Idempotent on `externalReferenceId` and `sourceSystem`: a retry with the same payload returns the original capital call with `replayed` set to `true`, and a different payload under a used reference is refused with 409. A request that cannot be booked is refused with 400 and a fixed message. Books a capital call into the fund; with `postAsDraft: false` it is released and its journal posts on the due date, and only Carta's Fund Admin team can adjust it afterwards. Carta sends no notice email for API calls. Scope: readwrite_investor_capitalcalls.",
	},
	'investors.createCarriedInterestAllocation': {
		riskLevel: 'destructive',
		description:
			'Books limited partner level carried interest changes calculated outside Carta as one manual allocation in \"Carried interest accrued\", the same as a manual allocation made in the app. The per-interest changes in `deltas` must net to zero and have at most two decimal places. No journal is posted. Idempotent on `externalReferenceId` and `sourceSystem`: a retry with the same payload returns the original allocation with `replayed` set to `true`, and a different payload under a used reference is refused with 409. Moves carried interest between the fund\'s interests; the deltas must net to zero. Scope: readwrite_investor_carriedinterest.',
	},
	'investors.createManagementFee': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Books a limited partner level management fee period calculated outside Carta and posts the fee journal. The per-interest amounts in `interestAmounts` must sum exactly to `amount`. Idempotent on `externalReferenceId` and `sourceSystem`: a retry with the same payload returns the original fee with `replayed` set to `true`, and a different payload under a used reference is refused with 409. A request that cannot be booked is refused with 400 and a fixed message. Books a fee period and posts the fee journal to the general ledger. Scope: readwrite_investor_managementfees.',
	},
	'investors.getCapitalCall': {
		riskLevel: 'read',
		description:
			"Retrieves a capital call, with its status and how its amount is allocated across the fund's interests. Scope: read_investor_capitalcalls, readwrite_investor_capitalcalls.",
	},
	'investors.getCapitalizationTable': {
		riskLevel: 'read',
		description:
			'Retrieve a capitalization table for a given firm, fund, and investment. Using the same company ID as the capitalization table ID will return the primary capitalization table.The primary capitalization table is the capitalization table administered by the company. Scope: read_investor_capitalizationtables.',
	},
	'investors.getManagementFee': {
		riskLevel: 'read',
		description:
			'Retrieves a management fee booked through Create Management Fee, with the current state of its journal. Scope: readwrite_investor_managementfees.',
	},
	'investors.getStakeholderCapitalizationTable': {
		riskLevel: 'read',
		description:
			"Retrieve an investor's stakeholder capitalization table. Using the same company ID as the capitalization table ID will return the primary capitalization table.The primary capitalization table is the capitalization table administered by the company. Scope: read_investor_stakeholdercapitalizationtable.",
	},
	'investors.getWaterfallResult': {
		riskLevel: 'read',
		description:
			"Beta: this endpoint's request and response may change before general availability. Contact your Carta representative to request access. Retrieves one saved waterfall result. A result that is not the firm's, or none of whose funds you have access to, is refused with 404. Scope: read_investor_waterfalls.",
	},
	'investors.listCashBalances': {
		riskLevel: 'read',
		description:
			'Retrieve a list of cash balances for a given firm and fund. This endpoint also supports returning cash balances across all funds of a firm if the caller submits a `-` (dash) character for the fund identifier. Scope: read_investor_cashbalances.',
	},
	'investors.listCertificates': {
		riskLevel: 'read',
		description:
			'Retrieve certificates issued by an investment company to a fund within a firm. This endpoint also supports returning certificates across all funds of a firm if the caller submits a `-` (dash) character for the fund ID. Scope: read_investor_securities.',
	},
	'investors.listConvertibleNotes': {
		riskLevel: 'read',
		description:
			'Retrieve convertible notes and SAFEs issued by an investment company to a fund within a firm. This endpoint also supports returning convertible notes and SAFEs across all funds of a firm if the caller submits a `-` (dash) character for the fund ID. Scope: read_investor_securities.',
	},
	'investors.listFirmPerformanceMetrics': {
		riskLevel: 'read',
		description:
			'Retrieve aggregated fund performance metrics for a given firm. Scope: read_investor_fundperformance.',
	},
	'investors.listFirms': {
		riskLevel: 'read',
		description: 'Retrieves investment firms. Scope: read_investor_firms.',
	},
	'investors.listFundInterests': {
		riskLevel: 'read',
		description:
			'Retrieves the partner interests of a fund. The interest `id` is what Create Management Fee and Create Carried Interest Allocation take as `interestId`; it differs from the partner `id` returned by List Partners, which is returned here as `partnerId`. Scope: read_investor_partners.',
	},
	'investors.listFundPerformanceMetrics': {
		riskLevel: 'read',
		description:
			'Retrieve a list of fund performance metrics for a given firm and fund. This endpoint also supports returning performance metrics across all funds of a firm if the caller submits a `-` (dash) character for the fund identifier. Scope: read_investor_fundperformance.',
	},
	'investors.listFunds': {
		riskLevel: 'read',
		description:
			'Retrieves the investment funds of a given investment firm. Scope: read_investor_funds.',
	},
	'investors.listInvestments': {
		riskLevel: 'read',
		description:
			'Retrieve the company investments or portfolio companies of a given fund. _*NOTE:* Only investments with Cap Table data on Carta will be returned in the API responses across all environments._. Scope: read_investor_investments.',
	},
	'investors.listPartnerContacts': {
		riskLevel: 'read',
		description:
			'Retrieves a list of contacts associated with partners across all funds for a given firm. Optionally filter by fund or partner. Scope: read_investor_partners.',
	},
	'investors.listPartners': {
		riskLevel: 'read',
		description:
			'Retrieves a list of partners (LPs, GPs, etc.) across all funds for a given firm. Optionally filter by fund or partner group. Scope: read_investor_partners.',
	},
	'investors.listWarrants': {
		riskLevel: 'read',
		description:
			'Retrieve investment warrants issued by an investment company to a fund within a firm. This endpoint also supports returning warrants across all funds of a firm if the caller submits a `-` (dash) character for the fund ID. Scope: read_investor_securities.',
	},
	'investors.listWaterfallHoldings': {
		riskLevel: 'read',
		description:
			"Beta: this endpoint's request and response may change before general availability. Contact your Carta representative to request access. Lists one row per feeder fund per saved waterfall result: holdings value, economic and legal ownership, invested capital and MOIC. Use `-` as `fundId` for every fund you have access to. Only feeder funds, the funds at the top of the structure that receive value, are returned. Set `waterfallResultId`, or `targetId` (or `targetExternalId`) together with both `waterfallDateStart` and `waterfallDateEnd`; any other request is refused with 400. To name a fund by your own ID, set `fundId` to `-` and `fundExternalId`. Scope: read_investor_waterfalls.",
	},
	'investors.listWaterfallResults': {
		riskLevel: 'read',
		description:
			"Beta: this endpoint's request and response may change before general availability. Contact your Carta representative to request access. Lists the firm's waterfalls saved in Carta's waterfall modeling tool, newest waterfall date first. Unsaved runs and finalized portfolio valuations are not returned. A result is returned when you have access to at least one of its funds. Scope: read_investor_waterfalls.",
	},
	'investors.listWaterfallTargets': {
		riskLevel: 'read',
		description:
			"Beta: this endpoint's request and response may change before general availability. Contact your Carta representative to request access. Lists the deal structures and companies the firm can run waterfalls on, with the feeder funds in each, including ones with no saved waterfall yet. Use it to keep a mapping between Carta's IDs and your own: each target and feeder fund carries the IDs your firm has set for it in `externalIds`. The IDs never change, but a target's `companyId`, feeder funds and names can, so refresh your mapping from the full list; `createdAfter` returns only targets created since your last sync. Scope: read_investor_waterfalls.",
	},
	'issuers.createDraftOptionGrant': {
		riskLevel: 'write',
		description:
			'Create a draft option grant. A draft option grant is an option grant that is either still being finalized or that has not yet received board consent and approval. Scope: readwrite_issuer_draftsecurities.',
	},
	'issuers.createSecondaryTransaction': {
		riskLevel: 'destructive',
		description:
			"Creates a secondary transaction in draft and returns it under `secondaryTransaction`, including its `secondaryTransactionId`. Persist that id: every later call is addressed by it. A secondary transaction in draft is not a placeholder. Creating one soft-locks every security in it, so those shares can't be exercised or sold elsewhere in Carta, and it starts the issuer's review. Create a secondary transaction only for a trade you intend to complete. It stays in draft until it settles or is canceled, and the lock is released then. \"Draft\" means the trade is not yet on the cap table. That only changes after you call Finalize Secondary Transaction and the issuer approves the cap-table update. Carta takes the soft lock itself; there is no lock call for you to make and no lock resource on this API. The transfer versus repurchase distinction is carried by `rightOfFirstRefusal.outcome` rather than by separate endpoints: `EXERCISED_BY_COMPANY` drives the repurchase path, and the other two drive the transfer path. `buyerInformation` is required on the transfer path and unused for a repurchase, where the issuer is the counterparty. The response returns the full secondary transaction nested under `secondaryTransaction`: the fields you sent, plus Carta's `secondaryTransactionId` and `state`. Both outcomes return `200`, so branch on `secondaryTransaction.state`: - `PENDING_SETTLEMENT`: certificates only. Move the money, then call Finalize Secondary Transaction. - `PENDING_ISSUER_OPTION_COST_REVIEW`: at least one option grant. The issuer must approve the option cost and withholding first. You'll be emailed when it's approved, or you can poll Get Secondary Transaction; then read the tax figures. Send who decided the right of first refusal, and when, in `rightOfFirstRefusal.decidedByName` and `rightOfFirstRefusal.decidedAt`. The issuer sees both before approving. Retrying. `externalReferenceId` makes this call safe to retry. If you lose the response (a timeout or dropped connection), send the same request again. When a transaction with that `externalReferenceId` already exists, Carta creates nothing, takes no new lock, and answers `409`. When that transaction belongs to this issuer, the `409` carries an `ErrorInfo` detail whose `reason` is `RESOURCE_ALREADY_EXISTS` and whose `metadata.secondaryTransactionId` names it; read it with Get Secondary Transaction for its current state. The `409` does not compare the payloads: the id is that of the transaction the reference first created, whatever this request carried. A `409` with no `secondaryTransactionId` means another issuer's transaction holds the reference; choose another. Soft-locks every security in the trade and starts the issuer's review. Scope: readwrite_issuer_secondarytransactions.",
	},
	'issuers.finalizeSecondaryTransaction': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Confirms that you have completed all money movement for the secondary transaction — on the option path the exercise cost and taxes to the issuer plus the sale proceeds, on the certificate path the sale proceeds. Required on both paths. The secondary transaction is identified by the path, and the request body is empty. The response returns the full secondary transaction as it now stands, nested under `secondaryTransaction`. On the certificate path you may move money any time before calling this, as there is no withholding to wait for. On the option path, wait for the issuer to approve option cost. You'll be emailed when it's approved, or you can poll Get Secondary Transaction. Carta settles with the withholding the issuer approved there, which you read on each option grant's `taxReference` from Get Secondary Transaction. Finalizing does not itself commit the cap table. Carta emails the issuer, who approves or edits the proposed cap-table update and provides the transfer agreement for the trade; on approval the transaction moves to `TRANSACTION_CREATED` and then `SETTLING`, and Carta then creates the exercise for option grants, transfers the certificate, and commits the update, reaching `SETTLED`. By this point your money movement is complete and irreversible, so the settled notification is a reconciliation signal, not a payment trigger. After you finalize, if settlement fails or is deferred, the transaction returns to `PENDING_SETTLEMENT`; see that state. Calling Finalize Secondary Transaction again is safe and has no effect. Retrying. This call is safe to retry. Once a Finalize Secondary Transaction has succeeded, calling it again returns the secondary transaction in whatever state it has since reached, including `SETTLED`, and does not notify the issuer a second time. A secondary transaction that was never finalized can only be finalized from `PENDING_SETTLEMENT`; from any other state, for example one still awaiting option cost review or one `CANCELED`, the call fails with `400`. Confirms that all money movement for the trade is done. Scope: readwrite_issuer_secondarytransactions.",
	},
	'issuers.getCapitalizationTable': {
		riskLevel: 'read',
		description:
			"Retrieve an issuer's capitalization table by share class. This view of the capitalization table contains information about the issuer's outstanding securities broken down by share classes. Scope: read_issuer_capitalizationtablesummary.",
	},
	'issuers.getCertificate': {
		riskLevel: 'read',
		description:
			'Retrieve a certificate. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.getConvertibleNote': {
		riskLevel: 'read',
		description:
			'Retrieve convertible note. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.getDraftOptionGrant': {
		riskLevel: 'read',
		description:
			'Retrieve a draft option grant. A draft option grant is an option grant that is either still being finalized or that has not yet received board consent and approval. Scope: read_issuer_draftsecurities, readwrite_issuer_draftsecurities.',
	},
	'issuers.getIssuer': {
		riskLevel: 'read',
		description: 'Retrieve an issuer. Scope: read_issuer_info.',
	},
	'issuers.getOptionGrant': {
		riskLevel: 'read',
		description:
			'Retrieves an option grant. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.getPhantom': {
		riskLevel: 'read',
		description:
			"Retrieve a phantom (also known as CBU — Cash Bonus Unit). The `id` path parameter accepts either the phantom's numeric `id` or its `securityId` UUID. Scope: read_issuer_securities, readwrite_issuer_securities.",
	},
	'issuers.getPiu': {
		riskLevel: 'read',
		description:
			"Retrieve a PIU (Profits Interest Unit). The `id` path parameter accepts either the PIU's numeric `id` or its `securityId` UUID. Scope: read_issuer_securities, readwrite_issuer_securities.",
	},
	'issuers.getRestrictedStockAward': {
		riskLevel: 'read',
		description:
			'Retrieve a restricted stock award. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.getRestrictedStockUnit': {
		riskLevel: 'read',
		description:
			'Retrieve a restricted stock unit. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.getSecondaryTransaction': {
		riskLevel: 'read',
		description:
			"Retrieves the full secondary transaction, nested under `secondaryTransaction` in the response: its current state, and one entry per security carrying that security's settlement outcome and — for option grants, once the issuer has approved option cost — its tax reference. Option grants carry no `taxReference` until the issuer approves option cost, because Carta's estimate can still change in review; see `taxReference` for the states in which it appears. Once present, it is the final withholding the issuer approved, which Carta settles with. Read the issuer-approved tax withholding figures here before moving money. Finalize Secondary Transaction also returns them, but by then the money has already moved. Each tax line carries a `withholdingAmount` and an `exerciseCost`; aggregate the lines yourself, as there is no summary block. Net proceeds to the seller are the sale amount less the exercise cost and withholding, aggregated across securities. These figures are informational reference only. Carta moves no money — you use them to calculate the net proceeds owed to the seller and to determine your withholding obligations before releasing payment. A line on which no jurisdiction withholds returns a `taxReference` whose `taxLineItems` array is empty, not a line item with a zero amount. That is common for an ISO line, but not universal: a jurisdiction that withholds on an ISO exercise (e.g. Pennsylvania) returns line items for it. Handle the empty array rather than assuming at least one line item is present. Scope: read_issuer_secondarytransactions, readwrite_issuer_secondarytransactions.",
	},
	'issuers.getStakeholder': {
		riskLevel: 'read',
		description:
			"Retrieve a stakeholder. A stakeholder is a person or entity that has been issued a security by an issuer and is, therefore, on the issuer's capitalization table. Scope: read_issuer_stakeholders.",
	},
	'issuers.getStakeholderCapitalizationTable': {
		riskLevel: 'read',
		description:
			"Retrieve an issuer's capitalization table by stakeholder. This view of the capitalization table contains information about the issuer's outstanding securities broken into stakeholder groups. A stakeholder group is a group of stakeholders holding their securities in the same portfolio or parent organization. Scope: read_issuer_stakeholdercapitalizationtable.",
	},
	'issuers.getStakeholderEquitySummary': {
		riskLevel: 'read',
		description:
			"Retrieves a summary of a stakeholder's equity positions — certificates, option grants (ISO and NSO), restricted stock awards, and restricted stock units — at a given issuer. Covers 4 security types. Warrants, convertible notes, SARs, CBUs, and PIUs are not included. Scope: read_issuer_securities, readwrite_issuer_securities.",
	},
	'issuers.getStockSplitAssetChanges': {
		riskLevel: 'read',
		description:
			'For a set of securities you hold and a reference time, reports whether a stock split has occurred for the issuer since that time and, for each affected security, its pre- and post-split quantity and price. Store the returned `asOf` timestamp and send it back as `since` on the next request for the same securities to reconcile incrementally. Up to 1000 securities may be requested per call; hold more than that and you must page through them in batches, keeping a separate `asOf` for each batch: a split is reported only for the securities in the request, so starting a batch from the `asOf` of another batch misses a split that happened before it. `splitOccurredSince` can be `true` while `affectedAssets` is empty: a split occurred for the issuer, but none of the securities in your request were affected. Scope: read_issuer_info.',
	},
	'issuers.getWarrant': {
		riskLevel: 'read',
		description:
			'Retrieve a warrant. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.listCertificates': {
		riskLevel: 'read',
		description:
			'Retrieve certificates. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.listConvertibleNotes': {
		riskLevel: 'read',
		description:
			'Retrieve convertible notes. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.listFairMarketValues': {
		riskLevel: 'read',
		description:
			"Retrieve the fair market values of an issuer, which are the values of the issuer's securities as determined by the issuer's 409a valuations. Scope: read_issuer_valuations.",
	},
	'issuers.listInterests': {
		riskLevel: 'read',
		description:
			'Retrieves interests for the issuer. Scope: read_issuer_interests.',
	},
	'issuers.listIssuers': {
		riskLevel: 'read',
		description: 'Retrieve issuers. Scope: read_issuer_info.',
	},
	'issuers.listOptionExercises': {
		riskLevel: 'read',
		description:
			'Retrieve option exercises. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.listOptionGrants': {
		riskLevel: 'read',
		description:
			'Retrieve option grants. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.listPhantoms': {
		riskLevel: 'read',
		description:
			'Retrieve phantoms (also known as CBU — Cash Bonus Unit). Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.listPius': {
		riskLevel: 'read',
		description:
			'Retrieve PIUs (Profits Interest Units). Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.listPointsOfContact': {
		riskLevel: 'read',
		description:
			'Retrieve points of contact for a given issuer. More information about issuer contacts can be found in this support article. Scope: read_issuer_info.',
	},
	'issuers.listRestrictedStockAwards': {
		riskLevel: 'read',
		description:
			'Retrieve restricted stock awards. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.listRestrictedStockUnits': {
		riskLevel: 'read',
		description:
			'Retrieve restricted stock units. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.listSars': {
		riskLevel: 'read',
		description:
			'Retrieve stock appreciation rights (SARs). Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.listShareClasses': {
		riskLevel: 'read',
		description:
			"Retrieve an issuer's share classes. Scope: read_issuer_shareclasses.",
	},
	'issuers.listStakeholders': {
		riskLevel: 'read',
		description:
			"Retrieve stakeholders. A stakeholder is a person or entity that has been issued a security by an issuer and is, therefore, on the issuer's capitalization table. Scope: read_issuer_stakeholders.",
	},
	'issuers.listTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve transaction history for securities belonging to an issuer, filtered by security type. Use the `type` query parameter to specify the security type. Supported values: `option` (option grants), `rsu` (restricted stock unit awards), `rsa` (restricted stock awards), `certificate` (certificates), `warrant` (warrants), `convertible` (convertible notes), `piu` (profits interest units), `sar` (stock appreciation rights), `phantom` (phantom equity / cash bonus units). For option grants, each item in the response represents a single grant with its full lifecycle: issuance, exercises, and cancellations (if applicable). A repricing appears as a cancellation with `reason=OPTION_CANCELLATION_REASON_REPRICED` on the original grant, and a new grant whose issuance has `issuanceReason=OPTION_ISSUANCE_REASON_REPRICED` and a `precededBySecurityId` naming the original grant. For RSU awards, each item represents a single award with its full lifecycle: issuance, settlements, and cancellations (if applicable). For RSAs, each item represents a single award with its full lifecycle: issuance and cancellations (if applicable). For certificates, each item represents a single certificate with its full lifecycle: issuance and cancellations (if applicable). For warrants, each item represents a single warrant with its full lifecycle: issuance, exercises, transfers, and cancellations (if applicable). For convertible notes, each item represents a single note with its full lifecycle: issuance and cancellations (if applicable). A conversion appears as a cancellation with `reason=CONVERTIBLE_CANCELLATION_REASON_CONVERTED`. A transferred note includes a `precededBySecurityId` on its issuance. For PIUs (Profits Interest Units), each item represents a single PIU with its full lifecycle: issuance and cancellations (if applicable). For Phantom equity (also known as CBU — Cash Bonus Unit), each item represents a single phantom with its full lifecycle: issuance and cancellations (if applicable). Phantom equity is cash-settled — settlements are represented as cancellations, not exercises. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.listVestingScheduleTemplates': {
		riskLevel: 'read',
		description:
			'Retrieve vesting schedule templates. These templates are used to create vesting schedules for securities issued by the issuer. For example, these templates can be referenced in the Create Draft Option Grant endpoint. Scope: read_issuer_securitiestemplates.',
	},
	'issuers.listWarrants': {
		riskLevel: 'read',
		description:
			'Retrieve warrants. Scope: read_issuer_securities, readwrite_issuer_securities.',
	},
	'issuers.updateMoneyMovement': {
		riskLevel: 'destructive',
		description:
			'Updates money movement information for an option exercise. Records money movement for an option exercise. Scope: readwrite_issuer_securities.',
	},
	'issuers.updateTaxWithholding': {
		riskLevel: 'destructive',
		description:
			'Updates tax withholding information for an option exercise. Records tax withholding for an option exercise. Scope: readwrite_issuer_securities.',
	},
	'openCapTables.getOpenCapTable': {
		riskLevel: 'read',
		description:
			'Get an Open Cap Table record related to a previously uploaded OCF package. This endpoint will return a record detailing the status of the processing of an Open Cap Table that was previously uploaded.',
	},
	'openCapTables.uploadOpenCapTable': {
		riskLevel: 'destructive',
		description:
			"Upload an Open Cap Table Format (OCF) package in binary format to be processed. If the OCF package is successfully uploaded, the `OpenCapTablesService` will begin processing the data with the goal of onboarding the Issuer and its related data on to the Carta platform. Supplying an OCF package to this endpoint will result in the creation of an Open Cap Table record to track the progress of processing the data from the OCF package. This record will be returned in the case of a successful response. This record can also be queried via the `GetCapTable` endpoint. Submits an Open Cap Table package for Carta to onboard the issuer's cap table from. Scope: readwrite_opencaptables.",
	},
	'portfolios.downloadFundInvestmentDocument': {
		riskLevel: 'read',
		description:
			"Downloads a fund investment document of a portfolio (capital call notices, reports and other documents shared with limited partners) and returns the file. The plugin reads the document's short-lived download link and fetches the file itself; the link is not returned. Find documents with portfolios.listFundInvestmentDocuments. Scope: read_portfolio_fundinvestmentdocuments.",
	},
	'portfolios.getCertificate': {
		riskLevel: 'read',
		description: 'Retrieve a certificate. Scope: read_portfolio_securities.',
	},
	'portfolios.getConvertibleNote': {
		riskLevel: 'read',
		description:
			'Retrieve a convertible note. Scope: read_portfolio_securities.',
	},
	'portfolios.getFairMarketValue': {
		riskLevel: 'read',
		description:
			'Retrieve the current fair market value of an issuer in a portfolio. Scope: read_portfolio_issuervaluations.',
	},
	'portfolios.getOptionGrant': {
		riskLevel: 'read',
		description: 'Retrieve an option grant. Scope: read_portfolio_securities.',
	},
	'portfolios.getPortfolio': {
		riskLevel: 'read',
		description: 'Retrieve a portfolio. Scope: read_portfolio_info.',
	},
	'portfolios.getRestrictedStockAward': {
		riskLevel: 'read',
		description:
			'Retrieve a restricted stock award. Scope: read_portfolio_securities.',
	},
	'portfolios.getRestrictedStockUnit': {
		riskLevel: 'read',
		description:
			'Retrieve a restricted stock unit. Scope: read_portfolio_securities.',
	},
	'portfolios.listCertificates': {
		riskLevel: 'read',
		description: 'Retrieve certificates. Scope: read_portfolio_securities.',
	},
	'portfolios.listConvertibleNotes': {
		riskLevel: 'read',
		description:
			'Retrieve convertible notes. Scope: read_portfolio_securities.',
	},
	'portfolios.listFundInvestmentDocuments': {
		riskLevel: 'read',
		description:
			'Retrieve fund investment documents for a portfolio. Fund investments documents are shared with limited partners of funds. Scope: read_portfolio_fundinvestmentdocuments.',
	},
	'portfolios.listOptionGrants': {
		riskLevel: 'read',
		description: 'Retrieve option grants. Scope: read_portfolio_securities.',
	},
	'portfolios.listPortfolioIssuers': {
		riskLevel: 'read',
		description:
			'Retrieve issuers in a portfolio. A single portfolio may have multiple issuers that have all issued securities to the portfolio holder. Scope: read_portfolio_info.',
	},
	'portfolios.listPortfolios': {
		riskLevel: 'read',
		description: 'Retrieve shareholder portfolios. Scope: read_portfolio_info.',
	},
	'portfolios.listRestrictedStockAwards': {
		riskLevel: 'read',
		description:
			'Retrieve restricted stock awards. Scope: read_portfolio_securities.',
	},
	'portfolios.listRestrictedStockUnits': {
		riskLevel: 'read',
		description:
			'Retrieve restricted stock units. Scope: read_portfolio_securities.',
	},
	'portfolios.listSecurityTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve security transactions related to an issuer held within a portfolio. Security transactions include information about events like option exercises, share sales, and RSU settlements. Scope: read_portfolio_transactions.',
	},
	'user.getCurrentUser': {
		riskLevel: 'read',
		description:
			'Retrieve the user associated with the access token provided to authorize the request. _*NOTE:* This endpoint cannot be used by client credentials grant type OAuth apps._. Scope: read_user_info.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof cartaEndpointsNested>;

/** `input` and `output` are getters: a schema is built the first time something reads it. */
export const cartaEndpointSchemas = {
	'compensation.getCompensationBenchmarkAttributes': cartaSchemaEntry(
		'compensation.getCompensationBenchmarkAttributes',
	),
	'compensation.getCompensationBenchmarks': cartaSchemaEntry(
		'compensation.getCompensationBenchmarks',
	),
	'corporations.listCorporations': cartaSchemaEntry(
		'corporations.listCorporations',
	),
	'draftIssuers.createDraftIssuer': cartaSchemaEntry(
		'draftIssuers.createDraftIssuer',
	),
	'draftIssuers.getDraftIssuer': cartaSchemaEntry(
		'draftIssuers.getDraftIssuer',
	),
	'files.uploadFile': cartaSchemaEntry('files.uploadFile'),
	'investors.adjustCapitalCall': cartaSchemaEntry(
		'investors.adjustCapitalCall',
	),
	'investors.createCapitalCall': cartaSchemaEntry(
		'investors.createCapitalCall',
	),
	'investors.createCarriedInterestAllocation': cartaSchemaEntry(
		'investors.createCarriedInterestAllocation',
	),
	'investors.createManagementFee': cartaSchemaEntry(
		'investors.createManagementFee',
	),
	'investors.getCapitalCall': cartaSchemaEntry('investors.getCapitalCall'),
	'investors.getCapitalizationTable': cartaSchemaEntry(
		'investors.getCapitalizationTable',
	),
	'investors.getManagementFee': cartaSchemaEntry('investors.getManagementFee'),
	'investors.getStakeholderCapitalizationTable': cartaSchemaEntry(
		'investors.getStakeholderCapitalizationTable',
	),
	'investors.getWaterfallResult': cartaSchemaEntry(
		'investors.getWaterfallResult',
	),
	'investors.listCashBalances': cartaSchemaEntry('investors.listCashBalances'),
	'investors.listCertificates': cartaSchemaEntry('investors.listCertificates'),
	'investors.listConvertibleNotes': cartaSchemaEntry(
		'investors.listConvertibleNotes',
	),
	'investors.listFirmPerformanceMetrics': cartaSchemaEntry(
		'investors.listFirmPerformanceMetrics',
	),
	'investors.listFirms': cartaSchemaEntry('investors.listFirms'),
	'investors.listFundInterests': cartaSchemaEntry(
		'investors.listFundInterests',
	),
	'investors.listFundPerformanceMetrics': cartaSchemaEntry(
		'investors.listFundPerformanceMetrics',
	),
	'investors.listFunds': cartaSchemaEntry('investors.listFunds'),
	'investors.listInvestments': cartaSchemaEntry('investors.listInvestments'),
	'investors.listPartnerContacts': cartaSchemaEntry(
		'investors.listPartnerContacts',
	),
	'investors.listPartners': cartaSchemaEntry('investors.listPartners'),
	'investors.listWarrants': cartaSchemaEntry('investors.listWarrants'),
	'investors.listWaterfallHoldings': cartaSchemaEntry(
		'investors.listWaterfallHoldings',
	),
	'investors.listWaterfallResults': cartaSchemaEntry(
		'investors.listWaterfallResults',
	),
	'investors.listWaterfallTargets': cartaSchemaEntry(
		'investors.listWaterfallTargets',
	),
	'issuers.createDraftOptionGrant': cartaSchemaEntry(
		'issuers.createDraftOptionGrant',
	),
	'issuers.createSecondaryTransaction': cartaSchemaEntry(
		'issuers.createSecondaryTransaction',
	),
	'issuers.finalizeSecondaryTransaction': cartaSchemaEntry(
		'issuers.finalizeSecondaryTransaction',
	),
	'issuers.getCapitalizationTable': cartaSchemaEntry(
		'issuers.getCapitalizationTable',
	),
	'issuers.getCertificate': cartaSchemaEntry('issuers.getCertificate'),
	'issuers.getConvertibleNote': cartaSchemaEntry('issuers.getConvertibleNote'),
	'issuers.getDraftOptionGrant': cartaSchemaEntry(
		'issuers.getDraftOptionGrant',
	),
	'issuers.getIssuer': cartaSchemaEntry('issuers.getIssuer'),
	'issuers.getOptionGrant': cartaSchemaEntry('issuers.getOptionGrant'),
	'issuers.getPhantom': cartaSchemaEntry('issuers.getPhantom'),
	'issuers.getPiu': cartaSchemaEntry('issuers.getPiu'),
	'issuers.getRestrictedStockAward': cartaSchemaEntry(
		'issuers.getRestrictedStockAward',
	),
	'issuers.getRestrictedStockUnit': cartaSchemaEntry(
		'issuers.getRestrictedStockUnit',
	),
	'issuers.getSecondaryTransaction': cartaSchemaEntry(
		'issuers.getSecondaryTransaction',
	),
	'issuers.getStakeholder': cartaSchemaEntry('issuers.getStakeholder'),
	'issuers.getStakeholderCapitalizationTable': cartaSchemaEntry(
		'issuers.getStakeholderCapitalizationTable',
	),
	'issuers.getStakeholderEquitySummary': cartaSchemaEntry(
		'issuers.getStakeholderEquitySummary',
	),
	'issuers.getStockSplitAssetChanges': cartaSchemaEntry(
		'issuers.getStockSplitAssetChanges',
	),
	'issuers.getWarrant': cartaSchemaEntry('issuers.getWarrant'),
	'issuers.listCertificates': cartaSchemaEntry('issuers.listCertificates'),
	'issuers.listConvertibleNotes': cartaSchemaEntry(
		'issuers.listConvertibleNotes',
	),
	'issuers.listFairMarketValues': cartaSchemaEntry(
		'issuers.listFairMarketValues',
	),
	'issuers.listInterests': cartaSchemaEntry('issuers.listInterests'),
	'issuers.listIssuers': cartaSchemaEntry('issuers.listIssuers'),
	'issuers.listOptionExercises': cartaSchemaEntry(
		'issuers.listOptionExercises',
	),
	'issuers.listOptionGrants': cartaSchemaEntry('issuers.listOptionGrants'),
	'issuers.listPhantoms': cartaSchemaEntry('issuers.listPhantoms'),
	'issuers.listPius': cartaSchemaEntry('issuers.listPius'),
	'issuers.listPointsOfContact': cartaSchemaEntry(
		'issuers.listPointsOfContact',
	),
	'issuers.listRestrictedStockAwards': cartaSchemaEntry(
		'issuers.listRestrictedStockAwards',
	),
	'issuers.listRestrictedStockUnits': cartaSchemaEntry(
		'issuers.listRestrictedStockUnits',
	),
	'issuers.listSars': cartaSchemaEntry('issuers.listSars'),
	'issuers.listShareClasses': cartaSchemaEntry('issuers.listShareClasses'),
	'issuers.listStakeholders': cartaSchemaEntry('issuers.listStakeholders'),
	'issuers.listTransactions': cartaSchemaEntry('issuers.listTransactions'),
	'issuers.listVestingScheduleTemplates': cartaSchemaEntry(
		'issuers.listVestingScheduleTemplates',
	),
	'issuers.listWarrants': cartaSchemaEntry('issuers.listWarrants'),
	'issuers.updateMoneyMovement': cartaSchemaEntry(
		'issuers.updateMoneyMovement',
	),
	'issuers.updateTaxWithholding': cartaSchemaEntry(
		'issuers.updateTaxWithholding',
	),
	'openCapTables.getOpenCapTable': cartaSchemaEntry(
		'openCapTables.getOpenCapTable',
	),
	'openCapTables.uploadOpenCapTable': cartaSchemaEntry(
		'openCapTables.uploadOpenCapTable',
	),
	'portfolios.downloadFundInvestmentDocument': cartaSchemaEntry(
		'portfolios.downloadFundInvestmentDocument',
	),
	'portfolios.getCertificate': cartaSchemaEntry('portfolios.getCertificate'),
	'portfolios.getConvertibleNote': cartaSchemaEntry(
		'portfolios.getConvertibleNote',
	),
	'portfolios.getFairMarketValue': cartaSchemaEntry(
		'portfolios.getFairMarketValue',
	),
	'portfolios.getOptionGrant': cartaSchemaEntry('portfolios.getOptionGrant'),
	'portfolios.getPortfolio': cartaSchemaEntry('portfolios.getPortfolio'),
	'portfolios.getRestrictedStockAward': cartaSchemaEntry(
		'portfolios.getRestrictedStockAward',
	),
	'portfolios.getRestrictedStockUnit': cartaSchemaEntry(
		'portfolios.getRestrictedStockUnit',
	),
	'portfolios.listCertificates': cartaSchemaEntry(
		'portfolios.listCertificates',
	),
	'portfolios.listConvertibleNotes': cartaSchemaEntry(
		'portfolios.listConvertibleNotes',
	),
	'portfolios.listFundInvestmentDocuments': cartaSchemaEntry(
		'portfolios.listFundInvestmentDocuments',
	),
	'portfolios.listOptionGrants': cartaSchemaEntry(
		'portfolios.listOptionGrants',
	),
	'portfolios.listPortfolioIssuers': cartaSchemaEntry(
		'portfolios.listPortfolioIssuers',
	),
	'portfolios.listPortfolios': cartaSchemaEntry('portfolios.listPortfolios'),
	'portfolios.listRestrictedStockAwards': cartaSchemaEntry(
		'portfolios.listRestrictedStockAwards',
	),
	'portfolios.listRestrictedStockUnits': cartaSchemaEntry(
		'portfolios.listRestrictedStockUnits',
	),
	'portfolios.listSecurityTransactions': cartaSchemaEntry(
		'portfolios.listSecurityTransactions',
	),
	'user.getCurrentUser': cartaSchemaEntry('user.getCurrentUser'),
} as const satisfies RequiredPluginEndpointSchemas<typeof cartaEndpointsNested>;
