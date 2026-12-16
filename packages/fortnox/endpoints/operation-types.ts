// Generated from Fortnox's OpenAPI spec (https://apps.fortnox.se/apidocs,
// fetched 2026-12-11); fortnox-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type FortnoxJsonValue =
	| null
	| boolean
	| number
	| string
	| FortnoxJsonValue[]
	| { [key: string]: FortnoxJsonValue | undefined };

export const FORTNOX_OPERATION_IDS = [
	'accounts.create',
	'accounts.delete',
	'accounts.get',
	'accounts.list',
	'accounts.update',
	'articles.calculateBundlePrices',
	'articles.create',
	'articles.delete',
	'articles.get',
	'articles.list',
	'articles.update',
	'companyInformation.get',
	'costCenters.create',
	'costCenters.delete',
	'costCenters.get',
	'costCenters.list',
	'costCenters.update',
	'currencies.create',
	'currencies.delete',
	'currencies.get',
	'currencies.list',
	'currencies.update',
	'customers.create',
	'customers.delete',
	'customers.get',
	'customers.list',
	'customers.update',
	'financialYears.create',
	'financialYears.get',
	'financialYears.list',
	'invoicePayments.bookkeep',
	'invoicePayments.create',
	'invoicePayments.delete',
	'invoicePayments.get',
	'invoicePayments.list',
	'invoicePayments.update',
	'invoices.bookkeep',
	'invoices.cancel',
	'invoices.create',
	'invoices.credit',
	'invoices.get',
	'invoices.list',
	'invoices.markSent',
	'invoices.markWarehouseReady',
	'invoices.sendElectronic',
	'invoices.sendEmail',
	'invoices.update',
	'offers.cancel',
	'offers.create',
	'offers.createInvoice',
	'offers.createOrder',
	'offers.get',
	'offers.list',
	'offers.markSent',
	'offers.sendEmail',
	'offers.update',
	'orders.cancel',
	'orders.create',
	'orders.createInvoice',
	'orders.get',
	'orders.list',
	'orders.markSent',
	'orders.sendEmail',
	'orders.update',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.update',
	'supplierInvoicePayments.bookkeep',
	'supplierInvoicePayments.create',
	'supplierInvoicePayments.delete',
	'supplierInvoicePayments.get',
	'supplierInvoicePayments.list',
	'supplierInvoicePayments.update',
	'supplierInvoices.addComment',
	'supplierInvoices.approveBookkeeping',
	'supplierInvoices.approvePayment',
	'supplierInvoices.bookkeep',
	'supplierInvoices.cancel',
	'supplierInvoices.create',
	'supplierInvoices.credit',
	'supplierInvoices.deleteComment',
	'supplierInvoices.get',
	'supplierInvoices.list',
	'supplierInvoices.listComments',
	'supplierInvoices.update',
	'suppliers.create',
	'suppliers.get',
	'suppliers.list',
	'suppliers.update',
	'units.create',
	'units.delete',
	'units.get',
	'units.list',
	'units.update',
	'vouchers.create',
	'vouchers.get',
	'vouchers.list',
] as const;

export type FortnoxOperationId = (typeof FORTNOX_OPERATION_IDS)[number];

export type FortnoxFortnoxArticleBundleItemSinglePayloadItemInput = {
	ArticleNumber?: string;
	FixedPrice?: boolean;
	Quantity?: number;
};

export type FortnoxFortnoxArticleBundleSinglePayloadItemInput = {
	Comment?: string;
	PriceAdjustmentRow?: FortnoxFortnoxArticleBundleSubItemRowSinglePayloadItemInput;
	SubItems?: Array<FortnoxFortnoxArticleBundleItemSinglePayloadItemInput>;
};

export type FortnoxFortnoxArticleBundleSubItemRowSinglePayloadItemInput = {
	ConstructionAccount?: number;
	Description?: string;
	EUAccount?: number;
	EUVATAccount?: number;
	EuAccount?: number;
	EuVatAccount?: number;
	ExportAccount?: number;
	SalesAccount?: number;
	VAT?: number;
	Vat?: number;
};

export type FortnoxFortnoxArticleV2SinglePayloadItemInput = {
	Active?: boolean;
	ArticleNumber?: string;
	Bulky?: boolean;
	Bundle?: FortnoxFortnoxArticleBundleSinglePayloadItemInput;
	BundleArticle?: boolean;
	ConstructionAccount?: number;
	CostCalculationMethod?: string;
	DefaultStockLocation?: string;
	DefaultStockPoint?: string;
	Depth?: number;
	Description: string;
	DirectCost?: number;
	DisposableQuantity?: number;
	EAN?: string;
	EUAccount?: number;
	EUVATAccount?: number;
	Expired?: boolean;
	ExportAccount?: number;
	FreightCost?: number;
	Height?: number;
	Housework?: boolean;
	HouseworkType?:
		| 'CONSTRUCTION'
		| 'ELECTRICITY'
		| 'GLASSMETALWORK'
		| 'GROUNDDRAINAGEWORK'
		| 'MASONRY'
		| 'PAINTINGWALLPAPERING'
		| 'HVAC'
		| 'CLEANING'
		| 'TEXTILECLOTHING'
		| 'COOKING'
		| 'SNOWPLOWING'
		| 'GARDENING'
		| 'BABYSITTING'
		| 'OTHERCARE'
		| 'TUTORING'
		| 'FURNISHING'
		| 'HOMEMAINTENANCE'
		| 'TRANSPORTATIONSERVICES'
		| 'WASHINGANDCAREOFCLOTHING'
		| 'SOLARCELLS'
		| 'STORAGESELFPRODUCEDELECTRICITY'
		| 'CHARGINGSTATIONELECTRICVEHICLE'
		| 'EMPTYHOUSEWORK'
		| 'OTHERCOSTS';
	Manufacturer?: string;
	ManufacturerArticleNumber?: string;
	Note?: string;
	OtherCost?: number;
	PurchaseAccount?: number;
	PurchasePrice?: number;
	QuantityInStock?: number;
	ReservedQuantity?: number;
	SalesAccount?: number;
	SalesPrice?: number;
	StockAccount?: number;
	StockChangeAccount?: number;
	StockGoods?: boolean;
	StockPlace?: string;
	StockValue?: number;
	StockWarning?: number;
	SupplierName?: string;
	SupplierNumber?: string;
	Type?: 'STOCK' | 'SERVICE';
	Unit?: string;
	VAT?: number;
	WebshopArticle?: boolean;
	Weight?: number;
	Width?: number;
};

export type FortnoxFortnoxBfAccountSinglePayloadItemInput = {
	Active?: boolean;
	BalanceBroughtForward?: number;
	CostCenter?: string;
	CostCenterSettings?: 'ALLOWED' | 'MANDATORY' | 'NOTALLOWED';
	Description: string;
	Number: number;
	OpeningQuantities?: Array<FortnoxFortnoxBfAccountingQuantityBalancesSinglePayloadItemInput>;
	Project?: string;
	ProjectSettings?: 'ALLOWED' | 'MANDATORY' | 'NOTALLOWED';
	SRU?: number;
	TransactionInformation?: string;
	TransactionInformationSettings?: 'ALLOWED' | 'MANDATORY' | 'NOTALLOWED';
	VATCode?: string;
};

export type FortnoxFortnoxBfAccountingQuantityBalancesSinglePayloadItemInput = {
	Balance?: number;
	Project?: string;
};

export type FortnoxFortnoxBfFinancialYearSinglePayloadItemInput = {
	AccountChartType?: string;
	AccountingMethod?: 'ACCRUAL' | 'CASH';
	FromDate: string;
	Id?: number;
	ToDate: string;
};

export type FortnoxFortnoxBfVoucherRowSinglePayloadItemInput = {
	Account: number;
	CostCenter?: string | null;
	Credit?: number;
	Debit?: number;
	Description?: string;
	Project?: string;
	Quantity?: number;
	Removed?: boolean;
	TransactionInformation?: string;
};

export type FortnoxFortnoxBfVoucherSinglePayloadItemInput = {
	ApprovalState?: number;
	Comments?: string;
	CostCenter?: string;
	Description: string;
	Project?: string;
	ReferenceNumber?: string;
	ReferenceType?:
		| 'INVOICE'
		| 'SUPPLIERINVOICE'
		| 'INVOICEPAYMENT'
		| 'SUPPLIERPAYMENT'
		| 'MANUAL'
		| 'CASHINVOICE'
		| 'ACCRUAL';
	TransactionDate: string;
	VoucherNumber?: number;
	VoucherRows?: Array<FortnoxFortnoxBfVoucherRowSinglePayloadItemInput>;
	VoucherSeries: string;
	Year: number;
};

export type FortnoxFortnoxCostCenterSinglePayloadItemInput = {
	Active?: boolean;
	Code: string;
	Description: string;
	Note?: string;
};

export type FortnoxFortnoxCurrencySinglePayloadItemInput = {
	BuyRate?: number;
	Code: string;
	Date?: string;
	Description: string;
	IsAutomatic?: boolean;
	SellRate?: number;
	Unit?: number;
};

export type FortnoxFortnoxDefaultDeliveryTypesSinglePayloadItemInput = {
	Invoice?: 'PRINT' | 'EMAIL' | 'PRINTSERVICE';
	Offer?: 'PRINT' | 'EMAIL' | 'PRINTSERVICE';
	Order?: 'PRINT' | 'EMAIL' | 'PRINTSERVICE';
};

export type FortnoxFortnoxDefaultTemplatesSinglePayloadItemInput = {
	CashInvoice?: string;
	Invoice?: string;
	Offer?: string;
	Order?: string;
};

export type FortnoxFortnoxDocumentEDIFieldSinglePayloadItemInput = {
	EDIGlobalLocationNumber?: string;
	EDIGlobalLocationNumberDelivery?: string;
	EDIInvoiceExtra1?: string;
	EDIInvoiceExtra2?: string;
	EDIOurElectronicReference?: string;
	EDIYourElectronicReference?: string;
};

export type FortnoxFortnoxDocumentEmailFieldSinglePayloadItemInput = {
	EmailAddressBCC?: string;
	EmailAddressCC?: string;
	EmailAddressFrom?: string;
	EmailAddressTo?: string;
	EmailBody?: string;
	EmailSubject?: string;
};

export type FortnoxFortnoxKfBundleInstanceSinglePayloadItemInput = {
	Revision?: number;
	SubRows?: Array<FortnoxFortnoxKfBundleSubItemInstanceSinglePayloadItemInput>;
};

export type FortnoxFortnoxKfBundleSubItemInstanceSinglePayloadItemInput = {
	AccountNumber?: number;
	ArticleNumber?: string;
	BundleSubItem?: FortnoxFortnoxOOFBundleSubItemInstanceSinglePayloadItemInput;
	Cost?: number | null;
	CostCenter?: string | null;
	DeliveredQuantity?: string;
	Description?: string;
	Discount?: number;
	DiscountType?: 'AMOUNT' | 'PERCENT';
	EAN?: string;
	HouseWork?: boolean;
	HouseWorkHoursToReport?: number | null;
	HouseWorkType?:
		| 'CONSTRUCTION'
		| 'ELECTRICITY'
		| 'GLASSMETALWORK'
		| 'GROUNDDRAINAGEWORK'
		| 'MASONRY'
		| 'PAINTINGWALLPAPERING'
		| 'HVAC'
		| 'MAJORAPPLIANCEREPAIR'
		| 'MOVINGSERVICES'
		| 'ITSERVICES'
		| 'CLEANING'
		| 'TEXTILECLOTHING'
		| 'SNOWPLOWING'
		| 'GARDENING'
		| 'BABYSITTING'
		| 'OTHERCARE'
		| 'OTHERCOSTS'
		| 'SOLARCELLS'
		| 'STORAGESELFPRODUCEDELECTRICITY'
		| 'CHARGINGSTATIONELECTRICVEHICLE'
		| 'HOMEMAINTENANCE'
		| 'FURNISHING'
		| 'TRANSPORTATIONSERVICES'
		| 'WASHINGANDCAREOFCLOTHING';
	Price?: number;
	Project?: string;
	RowId?: number;
	StockPointCode?: string;
	Unit?: string;
	VAT?: number;
	VATCode?: string;
};

export type FortnoxFortnoxKfCustomerSinglePayloadItemInput = {
	Active?: boolean;
	Address1?: string;
	Address2?: string;
	City?: string;
	Comments?: string;
	CostCenter?: string;
	Country?: string;
	CountryCode?: string;
	Currency?: string;
	CustomerNumber?: string;
	DefaultDeliveryTypes?: FortnoxFortnoxDefaultDeliveryTypesSinglePayloadItemInput;
	DefaultTemplates?: FortnoxFortnoxDefaultTemplatesSinglePayloadItemInput;
	DeliveryAddress1?: string;
	DeliveryAddress2?: string;
	DeliveryCity?: string;
	DeliveryCountry?: string;
	DeliveryCountryCode?: string;
	DeliveryFax?: string;
	DeliveryName?: string;
	DeliveryPhone1?: string;
	DeliveryPhone2?: string;
	DeliveryZipCode?: string;
	Email?: string;
	EmailInvoice?: string;
	EmailInvoiceBCC?: string;
	EmailInvoiceCC?: string;
	EmailOffer?: string;
	EmailOfferBCC?: string;
	EmailOfferCC?: string;
	EmailOrder?: string;
	EmailOrderBCC?: string;
	EmailOrderCC?: string;
	ExternalReference?: string;
	Fax?: string;
	GLN?: string;
	GLNDelivery?: string;
	InvoiceAdministrationFee?: string;
	InvoiceDiscount?: number;
	InvoiceFreight?: string;
	InvoiceRemark?: string;
	Name: string;
	OrganisationNumber?: string;
	OurReference?: string;
	Phone1?: string;
	Phone2?: string;
	PriceList?: string;
	Project?: string;
	SalesAccount?: string;
	ShowPriceVATIncluded?: boolean;
	TermsOfDelivery?: string;
	TermsOfPayment?: string;
	Type?: 'PRIVATE' | 'COMPANY';
	VATNumber?: string;
	VATType?: 'SEVAT' | 'SEREVERSEDVAT' | 'EUREVERSEDVAT' | 'EUVAT' | 'EXPORT';
	VisitingAddress?: string;
	VisitingCity?: string;
	VisitingCountry?: string;
	VisitingCountryCode?: string;
	VisitingZipCode?: string;
	WWW?: string;
	WayOfDelivery?: string;
	YourReference?: string;
	ZipCode?: string;
};

export type FortnoxFortnoxKfInvoicePaymentSinglePayloadItemInput = {
	Amount?: number;
	AmountCurrency?: number;
	Booked?: boolean;
	Currency?: string;
	CurrencyRate?: number;
	CurrencyUnit?: number;
	ExternalInvoiceReference1?: string;
	ExternalInvoiceReference2?: string;
	InvoiceCustomerName?: string;
	InvoiceCustomerNumber?: string;
	InvoiceDueDate?: string;
	InvoiceNumber: number;
	InvoiceOCR?: string;
	InvoiceTotal?: string;
	ModeOfPayment?: string;
	ModeOfPaymentAccount?: number;
	Number?: string;
	PaymentDate?: string;
	Source?: string;
	VoucherNumber?: number;
	VoucherSeries?: string;
	VoucherYear?: number;
	WriteOffs?: Array<FortnoxFortnoxPaymentWriteOffSinglePayloadItemInput>;
};

export type FortnoxFortnoxKfInvoiceRowV2SinglePayloadItemInput = {
	AccountNumber?: number;
	ArticleNumber?: string;
	Bundle?: FortnoxFortnoxKfBundleInstanceSinglePayloadItemInput;
	Cost?: number | null;
	CostCenter?: string | null;
	DeliveredQuantity?: string;
	Description?: string;
	Discount?: number;
	DiscountType?: 'AMOUNT' | 'PERCENT';
	EAN?: string;
	HouseWork?: boolean;
	HouseWorkHoursToReport?: number | null;
	HouseWorkType?:
		| 'CONSTRUCTION'
		| 'ELECTRICITY'
		| 'GLASSMETALWORK'
		| 'GROUNDDRAINAGEWORK'
		| 'MASONRY'
		| 'PAINTINGWALLPAPERING'
		| 'HVAC'
		| 'MAJORAPPLIANCEREPAIR'
		| 'MOVINGSERVICES'
		| 'ITSERVICES'
		| 'CLEANING'
		| 'TEXTILECLOTHING'
		| 'SNOWPLOWING'
		| 'GARDENING'
		| 'BABYSITTING'
		| 'OTHERCARE'
		| 'OTHERCOSTS'
		| 'SOLARCELLS'
		| 'STORAGESELFPRODUCEDELECTRICITY'
		| 'CHARGINGSTATIONELECTRICVEHICLE'
		| 'HOMEMAINTENANCE'
		| 'FURNISHING'
		| 'TRANSPORTATIONSERVICES'
		| 'WASHINGANDCAREOFCLOTHING';
	Price?: number;
	Project?: string;
	RowId?: number;
	StockPointCode?: string;
	Unit?: string;
	VAT?: number;
	VATCode?: string;
};

export type FortnoxFortnoxKfInvoiceV2SinglePayloadItemInput = {
	Address1?: string;
	Address2?: string;
	AdministrationFee?: number;
	City?: string;
	Comments?: string;
	CostCenter?: string;
	Country?: string;
	CreditInvoiceReference?: string;
	Currency?: string;
	CurrencyRate?: number;
	CurrencyUnit?: number;
	CustomerName?: string;
	CustomerNumber: string;
	DeliveryAddress1?: string;
	DeliveryAddress2?: string;
	DeliveryCity?: string;
	DeliveryCountry?: string;
	DeliveryDate?: string;
	DeliveryName?: string;
	DeliveryZipCode?: string;
	DocumentNumber?: string;
	DueDate?: string;
	EDIInformation?: FortnoxFortnoxDocumentEDIFieldSinglePayloadItemInput;
	EUQuarterlyReport?: boolean;
	EmailInformation?: FortnoxFortnoxDocumentEmailFieldSinglePayloadItemInput;
	ExternalInvoiceReference1?: string;
	ExternalInvoiceReference2?: string;
	Freight?: number;
	InvoiceDate?: string;
	InvoiceRows?: Array<FortnoxFortnoxKfInvoiceRowV2SinglePayloadItemInput>;
	InvoiceType?:
		| 'INVOICE'
		| 'AGREEMENTINVOICE'
		| 'INTRESTINVOICE'
		| 'SUMMARYINVOICE'
		| 'CASHINVOICE';
	Labels?: Array<FortnoxFortnoxOOFDocumentTagsOnDocumentSinglePayloadItemInput>;
	Language?: 'SV' | 'EN';
	NotCompleted?: boolean;
	OCR?: string;
	OurReference?: string;
	OutboundDate?: string;
	PaymentWay?: string;
	Phone1?: string;
	Phone2?: string;
	PriceList?: string;
	PrintTemplate?: string;
	Project?: string;
	Remarks?: string;
	TaxReductionType?: 'none' | 'rot' | 'rut' | 'green';
	TermsOfDelivery?: string;
	TermsOfPayment?: string;
	VATIncluded?: boolean;
	WayOfDelivery?: string;
	YourOrderNumber?: string;
	YourReference?: string;
	ZipCode?: string;
};

export type FortnoxFortnoxLfSupplierInvoiceCommentLogPayloadItemInput = {
	Comment: string;
};

export type FortnoxFortnoxLfSupplierInvoicePaymentSinglePayloadItemInput = {
	Amount?: number;
	AmountCurrency?: number;
	Booked?: boolean;
	Currency?: string;
	CurrencyRate?: number;
	CurrencyUnit?: number;
	Information?: string;
	InvoiceDueDate?: string;
	InvoiceNumber: string;
	InvoiceOCR?: string;
	InvoiceSupplierName?: string;
	InvoiceSupplierNumber?: string;
	InvoiceTotal?: string;
	ModeOfPayment?: string;
	Number?: number;
	PaymentDate?: string;
	Source?: 'manual' | 'direct';
	VoucherNumber?: number;
	VoucherSeries?: string;
	VoucherYear?: number;
	WriteOffs?: Array<FortnoxFortnoxPaymentWriteOffSinglePayloadItemInput>;
};

export type FortnoxFortnoxLfSupplierInvoiceRowSinglePayloadItemInput = {
	Account?: number;
	AccountDescription?: string;
	ArticleNumber?: string;
	Code?:
		| 'TOT'
		| 'VAT'
		| 'FRT'
		| 'AFE'
		| 'ROV'
		| 'CND'
		| 'CNC'
		| 'PRD'
		| 'PRC'
		| 'SRD'
		| 'SRC'
		| 'PRE'
		| 'GWB'
		| 'ACC';
	CostCenter?: string | null;
	Credit?: number;
	CreditCurrency?: number;
	Debit?: number;
	DebitCurrency?: number;
	ItemDescription?: string;
	Price?: number;
	Project?: string;
	Quantity?: number;
	StockLocationCode?: string;
	StockPointCode?: string;
	Total?: number | null;
	TransactionInformation?: string;
	Unit?: string;
};

export type FortnoxFortnoxLfSupplierInvoiceSinglePayloadItemInput = {
	AdministrationFee?: string;
	Comments?: string;
	CostCenter?: string;
	Currency?: string;
	CurrencyRate?: string;
	CurrencyUnit?: number;
	DisablePaymentFile?: boolean;
	DueDate?: string;
	ExternalInvoiceNumber?: string;
	ExternalInvoiceSeries?: string;
	Freight?: string;
	GivenNumber?: string;
	InvoiceDate?: string;
	InvoiceNumber?: string;
	OCR?: string;
	OurReference?: string;
	PaymentPending?: boolean;
	Project?: string;
	RoundOffValue?: string;
	SalesType?: 'STOCK' | 'SERVICE';
	SupplierInvoiceRows?: Array<FortnoxFortnoxLfSupplierInvoiceRowSinglePayloadItemInput>;
	SupplierNumber: string;
	Total?: string;
	VAT?: string;
	VATType?: 'NORMAL' | 'EUINTERNAL' | 'REVERSE';
	YourReference?: string;
};

export type FortnoxFortnoxLfSupplierSinglePayloadItemInput = {
	Active?: boolean;
	Address1?: string;
	Address2?: string;
	BG?: string;
	BIC?: string;
	Bank?: string;
	BankAccountNumber?: string;
	BranchCode?: string;
	City?: string;
	ClearingNumber?: string;
	Comments?: string;
	CostCenter?: string;
	Country?: string;
	CountryCode?: string;
	Currency?: string;
	DisablePaymentFile?: boolean;
	Email?: string;
	Fax?: string;
	IBAN?: string;
	Name: string;
	OrganisationNumber?: string;
	OurCustomerNumber?: string;
	OurReference?: string;
	PG?: string;
	Phone1?: string;
	Phone2?: string;
	PreDefinedAccount?: string;
	Project?: string;
	SupplierNumber?: string;
	TermsOfPayment?: string;
	VATNumber?: string;
	VATType?: string;
	VisitingAddress?: string;
	VisitingCity?: string;
	VisitingCountry?: string;
	VisitingCountryCode?: string;
	VisitingZipCode?: string;
	WWW?: string;
	WorkPlace?: string;
	YourReference?: string;
	ZipCode?: string;
};

export type FortnoxFortnoxOOFBundleSubItemInstanceSinglePayloadItemInput = {
	AmountInBundle?: number;
	FixedPrice?: boolean;
	PriceAdjustment?: boolean;
	SalesPriceInBundle?: number;
	UserPrice?: boolean;
};

export type FortnoxFortnoxOOFDocumentTagsOnDocumentSinglePayloadItemInput = {
	Id?: number;
};

export type FortnoxFortnoxOfferBundleInstanceSinglePayloadItemInput = {
	Revision?: number;
	SubRows?: Array<FortnoxFortnoxOfferBundleSubItemInstanceSinglePayloadItemInput>;
};

export type FortnoxFortnoxOfferBundleSubItemInstanceSinglePayloadItemInput = {
	AccountNumber?: number;
	ArticleNumber?: string;
	BundleSubItem?: FortnoxFortnoxOOFBundleSubItemInstanceSinglePayloadItemInput;
	CostCenter?: string | null;
	Description?: string;
	Discount?: number;
	DiscountType?: 'AMOUNT' | 'PERCENT';
	EAN?: string;
	HouseWork?: boolean;
	HouseWorkHoursToReport?: number | null;
	HouseWorkType?:
		| 'CONSTRUCTION'
		| 'ELECTRICITY'
		| 'GLASSMETALWORK'
		| 'GROUNDDRAINAGEWORK'
		| 'MASONRY'
		| 'PAINTINGWALLPAPERING'
		| 'HVAC'
		| 'CLEANING'
		| 'TEXTILECLOTHING'
		| 'COOKING'
		| 'SNOWPLOWING'
		| 'GARDENING'
		| 'BABYSITTING'
		| 'OTHERCARE'
		| 'TUTORING'
		| 'OTHERCOSTS';
	Price?: number;
	Project?: string;
	Quantity?: string;
	RowId?: number;
	Unit?: string;
	VAT?: number;
	VATCode?: string;
};

export type FortnoxFortnoxOfferOfferRowV2SinglePayloadItemInput = {
	AccountNumber?: number;
	ArticleNumber?: string;
	Bundle?: FortnoxFortnoxOfferBundleInstanceSinglePayloadItemInput;
	CostCenter?: string | null;
	Description?: string;
	Discount?: number;
	DiscountType?: 'AMOUNT' | 'PERCENT';
	EAN?: string;
	HouseWork?: boolean;
	HouseWorkHoursToReport?: number | null;
	HouseWorkType?:
		| 'CONSTRUCTION'
		| 'ELECTRICITY'
		| 'GLASSMETALWORK'
		| 'GROUNDDRAINAGEWORK'
		| 'MASONRY'
		| 'PAINTINGWALLPAPERING'
		| 'HVAC'
		| 'CLEANING'
		| 'TEXTILECLOTHING'
		| 'COOKING'
		| 'SNOWPLOWING'
		| 'GARDENING'
		| 'BABYSITTING'
		| 'OTHERCARE'
		| 'TUTORING'
		| 'OTHERCOSTS';
	Price?: number;
	Project?: string;
	Quantity?: string;
	RowId?: number;
	Unit?: string;
	VAT?: number;
	VATCode?: string;
};

export type FortnoxFortnoxOfferOfferV2SinglePayloadItemInput = {
	Address1?: string;
	Address2?: string;
	AdministrationFee?: number;
	City?: string;
	Comments?: string;
	CopyRemarks?: boolean;
	CostCenter?: string;
	Country?: string;
	Currency?: string;
	CurrencyRate?: number;
	CurrencyUnit?: number;
	CustomerName?: string;
	CustomerNumber: string;
	DeliveryAddress1?: string;
	DeliveryAddress2?: string;
	DeliveryCity?: string;
	DeliveryCountry?: string;
	DeliveryDate?: string;
	DeliveryName?: string;
	DeliveryZipCode?: string;
	DocumentNumber?: string;
	EmailInformation?: FortnoxFortnoxDocumentEmailFieldSinglePayloadItemInput;
	ExpireDate?: string;
	Freight?: number;
	Labels?: Array<FortnoxFortnoxOOFDocumentTagsOnDocumentSinglePayloadItemInput>;
	Language?: string;
	NotCompleted?: boolean;
	OfferDate?: string;
	OfferRows?: Array<FortnoxFortnoxOfferOfferRowV2SinglePayloadItemInput>;
	OrganisationNumber?: string;
	OurReference?: string;
	Phone1?: string;
	Phone2?: string;
	PriceList?: string;
	PrintTemplate?: string;
	Project?: string;
	Remarks?: string;
	TaxReductionType?: 'none' | 'rot' | 'rut' | 'green';
	TermsOfDelivery?: string;
	TermsOfPayment?: string;
	VATIncluded?: boolean;
	WayOfDelivery?: string;
	YourReference?: string;
	YourReferenceNumber?: string;
	ZipCode?: string;
};

export type FortnoxFortnoxOrderBundleInstanceSinglePayloadItemInput = {
	Revision?: number;
	SubRows?: Array<FortnoxFortnoxOrderBundleSubItemInstanceSinglePayloadItemInput>;
};

export type FortnoxFortnoxOrderBundleSubItemInstanceSinglePayloadItemInput = {
	AccountNumber?: number;
	ArticleNumber?: string;
	BundleSubItem?: FortnoxFortnoxOOFBundleSubItemInstanceSinglePayloadItemInput;
	Cost?: number | null;
	CostCenter?: string | null;
	DeliveredQuantity?: string;
	Description?: string;
	Discount?: number;
	DiscountType?: 'AMOUNT' | 'PERCENT';
	EAN?: string;
	HouseWork?: boolean;
	HouseWorkHoursToReport?: number | null;
	HouseWorkType?:
		| 'CONSTRUCTION'
		| 'ELECTRICITY'
		| 'GLASSMETALWORK'
		| 'GROUNDDRAINAGEWORK'
		| 'MASONRY'
		| 'PAINTINGWALLPAPERING'
		| 'HVAC'
		| 'MAJORAPPLIANCEREPAIR'
		| 'MOVINGSERVICES'
		| 'ITSERVICES'
		| 'CLEANING'
		| 'TEXTILECLOTHING'
		| 'SNOWPLOWING'
		| 'GARDENING'
		| 'BABYSITTING'
		| 'OTHERCARE'
		| 'OTHERCOSTS'
		| 'SOLARCELLS'
		| 'STORAGESELFPRODUCEDELECTRICITY'
		| 'CHARGINGSTATIONELECTRICVEHICLE'
		| 'HOMEMAINTENANCE'
		| 'FURNISHING'
		| 'TRANSPORTATIONSERVICES'
		| 'WASHINGANDCAREOFCLOTHING';
	OrderedQuantity?: string;
	Price?: number;
	Project?: string;
	RowId?: number;
	StockPointCode?: string;
	StockPointId?: string;
	Unit?: string;
	VAT?: number;
	VATCode?: string;
};

export type FortnoxFortnoxOrderOrderRowV2SinglePayloadItemInput = {
	AccountNumber?: number;
	ArticleNumber?: string;
	Bundle?: FortnoxFortnoxOrderBundleInstanceSinglePayloadItemInput;
	Cost?: number | null;
	CostCenter?: string | null;
	DeliveredQuantity?: string;
	Description?: string;
	Discount?: number;
	DiscountType?: 'AMOUNT' | 'PERCENT';
	EAN?: string;
	HouseWork?: boolean;
	HouseWorkHoursToReport?: number | null;
	HouseWorkType?:
		| 'CONSTRUCTION'
		| 'ELECTRICITY'
		| 'GLASSMETALWORK'
		| 'GROUNDDRAINAGEWORK'
		| 'MASONRY'
		| 'PAINTINGWALLPAPERING'
		| 'HVAC'
		| 'MAJORAPPLIANCEREPAIR'
		| 'MOVINGSERVICES'
		| 'ITSERVICES'
		| 'CLEANING'
		| 'TEXTILECLOTHING'
		| 'SNOWPLOWING'
		| 'GARDENING'
		| 'BABYSITTING'
		| 'OTHERCARE'
		| 'OTHERCOSTS'
		| 'SOLARCELLS'
		| 'STORAGESELFPRODUCEDELECTRICITY'
		| 'CHARGINGSTATIONELECTRICVEHICLE'
		| 'HOMEMAINTENANCE'
		| 'FURNISHING'
		| 'TRANSPORTATIONSERVICES'
		| 'WASHINGANDCAREOFCLOTHING';
	OrderedQuantity?: string;
	Price?: number;
	Project?: string;
	RowId?: number;
	StockPointCode?: string;
	StockPointId?: string;
	Unit?: string;
	VAT?: number;
	VATCode?: string;
};

export type FortnoxFortnoxOrderOrderV2SinglePayloadItemInput = {
	Address1?: string;
	Address2?: string;
	AdministrationFee?: number;
	City?: string;
	Comments?: string;
	CopyRemarks?: boolean;
	CostCenter?: string;
	Country?: string;
	Currency?: string;
	CurrencyRate?: number;
	CurrencyUnit?: number;
	CustomerName?: string;
	CustomerNumber: string;
	DeliveryAddress1?: string;
	DeliveryAddress2?: string;
	DeliveryCity?: string;
	DeliveryCountry?: string;
	DeliveryDate?: string;
	DeliveryName?: string;
	DeliveryState?: 'registration' | 'reservation' | 'delivery';
	DeliveryZipCode?: string;
	DocumentNumber?: string;
	EmailInformation?: FortnoxFortnoxDocumentEmailFieldSinglePayloadItemInput;
	ExternalInvoiceReference1?: string;
	ExternalInvoiceReference2?: string;
	Freight?: number;
	Labels?: Array<FortnoxFortnoxOOFDocumentTagsOnDocumentSinglePayloadItemInput>;
	Language?: string;
	NotCompleted?: boolean;
	OrderDate?: string;
	OrderRows?: Array<FortnoxFortnoxOrderOrderRowV2SinglePayloadItemInput>;
	OrganisationNumber?: string;
	OurReference?: string;
	OutboundDate?: string;
	Phone1?: string;
	Phone2?: string;
	PriceList?: string;
	PrintTemplate?: string;
	Project?: string;
	Remarks?: string;
	StockPointCode?: string;
	StockPointId?: string;
	TaxReductionType?: 'none' | 'rot' | 'rut' | 'green';
	TermsOfDelivery?: string;
	TermsOfPayment?: string;
	VATIncluded?: boolean;
	WayOfDelivery?: string;
	YourOrderNumber?: string;
	YourReference?: string;
	ZipCode?: string;
};

export type FortnoxFortnoxPaymentWriteOffSinglePayloadItemInput = {
	AccountNumber?: number;
	Amount?: number;
	CostCenter?: string;
	Currency?: string;
	Description?: string;
	Project?: string;
	TransactionInformation?: string;
};

export type FortnoxFortnoxProjectProjectSinglePayloadItemInput = {
	Comments?: string;
	ContactPerson?: string;
	Description: string;
	EndDate?: string;
	ProjectLeader?: string;
	ProjectNumber?: string;
	StartDate?: string;
	Status?: 'NOTSTARTED' | 'ONGOING' | 'COMPLETED';
};

export type FortnoxFortnoxUnitSinglePayloadItemInput = {
	Code: string;
	CodeEnglish?: string;
	Description: string;
};

export type FortnoxFortnoxArticleBundleItemSingleItem = {
	ArticleNumber?: string | null;
	FixedPrice?: boolean | null;
	Quantity?: number | string | null;
};

export type FortnoxFortnoxArticleBundleSingleItem = {
	Comment?: string | null;
	PriceAdjustmentRow?: FortnoxFortnoxArticleBundleSubItemRowSingleItem | null;
	SubItems?: Array<FortnoxFortnoxArticleBundleItemSingleItem> | null;
};

export type FortnoxFortnoxArticleBundleSubItemRowSingleItem = {
	ConstructionAccount?: number | null;
	Description?: string | null;
	EUAccount?: number | null;
	EUVATAccount?: number | null;
	EuAccount?: number | null;
	EuVatAccount?: number | null;
	ExportAccount?: number | null;
	SalesAccount?: number | null;
	VAT?: number | null;
	Vat?: number | null;
};

export type FortnoxFortnoxArticleV2ListItem = {
	'@url'?: string | null;
	Active?: boolean | null;
	ArticleNumber?: string | null;
	Bulky?: boolean | null;
	Bundle?: FortnoxFortnoxArticleBundleSingleItem | null;
	BundleArticle?: boolean | null;
	CommodityCode?: string | null;
	ConstructionAccount?: number | null;
	CostCalculationMethod?: string | null;
	DefaultStockLocation?: string | null;
	DefaultStockPoint?: string | null;
	Depth?: number | null;
	Description?: string | null;
	DirectCost?: number | null;
	DisposableQuantity?: string | null;
	EAN?: string | null;
	EUAccount?: number | null;
	EUVATAccount?: number | null;
	Expired?: boolean | null;
	ExportAccount?: number | null;
	FreightCost?: number | null;
	Height?: number | null;
	Housework?: boolean | null;
	HouseworkType?: string | null;
	Manufacturer?: string | null;
	ManufacturerArticleNumber?: string | null;
	Note?: string | null;
	OtherCost?: number | null;
	PurchaseAccount?: number | null;
	PurchasePrice?: string | null;
	QuantityInStock?: number | null;
	ReservedQuantity?: string | null;
	SalesAccount?: number | null;
	SalesPrice?: string | null;
	StockAccount?: string | null;
	StockChangeAccount?: string | null;
	StockGoods?: boolean | null;
	StockPlace?: string | null;
	StockValue?: string | null;
	StockWarning?: number | null;
	SupplierName?: string | null;
	SupplierNumber?: string | null;
	Type?: string | null;
	Unit?: string | null;
	VAT?: string | null;
	WebshopArticle?: boolean | null;
	Weight?: number | null;
	Width?: number | null;
};

export type FortnoxFortnoxArticleV2ListItemWrap = {
	Articles?: Array<FortnoxFortnoxArticleV2ListItem> | null;
};

export type FortnoxFortnoxArticleV2SingleItem = {
	'@url'?: string | null;
	Active?: boolean | null;
	ArticleNumber?: string | null;
	Bulky?: boolean | null;
	Bundle?: FortnoxFortnoxArticleBundleSingleItem | null;
	BundleArticle?: boolean | null;
	CommodityCode?: string | null;
	ConstructionAccount?: number | null;
	CostCalculationMethod?: string | null;
	DefaultStockLocation?: string | null;
	DefaultStockPoint?: string | null;
	Depth?: number | null;
	Description?: string | null;
	DirectCost?: number | null;
	DisposableQuantity?: number | null;
	EAN?: string | null;
	EUAccount?: number | null;
	EUVATAccount?: number | null;
	Expired?: boolean | null;
	ExportAccount?: number | null;
	FreightCost?: number | null;
	Height?: number | null;
	Housework?: boolean | null;
	HouseworkType?: string | null;
	Manufacturer?: string | null;
	ManufacturerArticleNumber?: string | null;
	Note?: string | null;
	OtherCost?: number | null;
	PurchaseAccount?: number | null;
	PurchasePrice?: number | null;
	QuantityInStock?: number | null;
	ReservedQuantity?: number | null;
	SalesAccount?: number | null;
	SalesPrice?: number | null;
	StockAccount?: number | null;
	StockChangeAccount?: number | null;
	StockGoods?: boolean | null;
	StockPlace?: string | null;
	StockValue?: number | null;
	StockWarning?: number | null;
	SupplierName?: string | null;
	SupplierNumber?: string | null;
	Type?: string | null;
	Unit?: string | null;
	VAT?: number | null;
	WebshopArticle?: boolean | null;
	Weight?: number | null;
	Width?: number | null;
};

export type FortnoxFortnoxArticleV2SingleItemWrap = {
	Article?: FortnoxFortnoxArticleV2SingleItem | null;
};

export type FortnoxFortnoxBfAccountListItem = {
	'@url'?: string | null;
	Active?: boolean | null;
	BalanceBroughtForward?: number | null;
	BalanceCarriedForward?: number | null;
	CostCenter?: string | null;
	CostCenterSettings?: string | null;
	Description?: string | null;
	Number?: number | null;
	OpeningQuantities?: Array<FortnoxFortnoxBfAccountingQuantityBalancesSingleItem> | null;
	Project?: string | null;
	ProjectSettings?: string | null;
	QuantitySettings?: number | null;
	QuantityUnit?: string | null;
	SRU?: number | null;
	TransactionInformation?: string | null;
	TransactionInformationSettings?: number | null;
	VATCode?: string | null;
	Year?: number | null;
};

export type FortnoxFortnoxBfAccountListItemWrap = {
	Accounts?: Array<FortnoxFortnoxBfAccountListItem> | null;
	MetaInformation?: FortnoxFortnoxMetaInformation | null;
};

export type FortnoxFortnoxBfAccountSingleItem = {
	'@url'?: string | null;
	Active?: boolean | null;
	BalanceBroughtForward?: number | null;
	BalanceCarriedForward?: number | null;
	CostCenter?: string | null;
	CostCenterSettings?: string | null;
	Description?: string | null;
	Number?: number | null;
	OpeningQuantities?: Array<FortnoxFortnoxBfAccountingQuantityBalancesSingleItem> | null;
	Project?: string | null;
	ProjectSettings?: string | null;
	QuantitySettings?: string | null;
	QuantityUnit?: string | null;
	SRU?: number | null;
	TransactionInformation?: string | null;
	TransactionInformationSettings?: string | null;
	VATCode?: string | null;
	Year?: number | null;
};

export type FortnoxFortnoxBfAccountSingleItemWrap = {
	Account?: FortnoxFortnoxBfAccountSingleItem | null;
};

export type FortnoxFortnoxBfAccountingQuantityBalancesSingleItem = {
	Balance?: number | null;
	Project?: string | null;
};

export type FortnoxFortnoxBfFinancialYearListItem = {
	'@url'?: string | null;
	AccountChartType?: string | null;
	AccountingMethod?: string | null;
	FromDate?: string | null;
	Id?: number | null;
	ToDate?: string | null;
};

export type FortnoxFortnoxBfFinancialYearListItemWrap = {
	FinancialYears?: Array<FortnoxFortnoxBfFinancialYearListItem> | null;
	MetaInformation?: FortnoxFortnoxMetaInformation | null;
};

export type FortnoxFortnoxBfFinancialYearSingleItem = {
	'@url'?: string | null;
	AccountChartType?: string | null;
	AccountingMethod?: string | null;
	FromDate?: string | null;
	Id?: number | null;
	ToDate?: string | null;
};

export type FortnoxFortnoxBfFinancialYearSingleItemWrap = {
	FinancialYear?: FortnoxFortnoxBfFinancialYearSingleItem | null;
};

export type FortnoxFortnoxBfVoucherListItem = {
	'@url'?: string | null;
	ApprovalState?: number | null;
	Comments?: string | null;
	CostCenter?: string | null;
	Description?: string | null;
	Project?: string | null;
	ReferenceNumber?: string | null;
	ReferenceType?: string | null;
	TransactionDate?: string | null;
	VoucherNumber?: number | null;
	VoucherRows?: Array<FortnoxFortnoxBfVoucherRowSingleItem> | null;
	VoucherSeries?: string | null;
	Year?: number | null;
};

export type FortnoxFortnoxBfVoucherListItemWrap = {
	MetaInformation?: FortnoxFortnoxMetaInformation | null;
	Vouchers?: Array<FortnoxFortnoxBfVoucherListItem> | null;
};

export type FortnoxFortnoxBfVoucherRowSingleItem = {
	Account?: number | null;
	CostCenter?: string | null;
	Credit?: number | null;
	Debit?: number | null;
	Description?: string | null;
	Project?: string | null;
	Quantity?: number | null;
	Removed?: boolean | null;
	TransactionInformation?: string | null;
};

export type FortnoxFortnoxBfVoucherSingleItem = {
	'@url'?: string | null;
	ApprovalState?: number | null;
	Comments?: string | null;
	CostCenter?: string | null;
	Description?: string | null;
	Project?: string | null;
	ReferenceNumber?: string | null;
	ReferenceType?: string | null;
	TransactionDate?: string | null;
	VoucherNumber?: number | null;
	VoucherRows?: Array<FortnoxFortnoxBfVoucherRowSingleItem> | null;
	VoucherSeries?: string | null;
	Year?: number | null;
};

export type FortnoxFortnoxBfVoucherSingleItemWrap = {
	Voucher?: FortnoxFortnoxBfVoucherSingleItem | null;
};

export type FortnoxFortnoxCompanyInformationSingleItem = {
	Address?: string | null;
	City?: string | null;
	CompanyName?: string | null;
	CountryCode?: string | null;
	DatabaseNumber?: number | null;
	OrganizationNumber?: string | null;
	VisitAddress?: string | null;
	VisitCity?: string | null;
	VisitCountryCode?: string | null;
	VisitZipCode?: string | null;
	ZipCode?: string | null;
};

export type FortnoxFortnoxCompanyInformationSingleItemWrap = {
	CompanyInformation?: FortnoxFortnoxCompanyInformationSingleItem | null;
};

export type FortnoxFortnoxCostCenterListItemWrap = {
	CostCenters?: Array<FortnoxFortnoxCostCenterSingleItem> | null;
};

export type FortnoxFortnoxCostCenterSingleItem = {
	'@url'?: string | null;
	Active?: boolean | null;
	Code?: string | null;
	Description?: string | null;
	Note?: string | null;
};

export type FortnoxFortnoxCostCenterSingleItemWrap = {
	CostCenter?: FortnoxFortnoxCostCenterSingleItem | null;
};

export type FortnoxFortnoxCurrencyListItemWrap = {
	Currencies?: Array<FortnoxFortnoxCurrencySingleItem> | null;
};

export type FortnoxFortnoxCurrencySingleItem = {
	'@url'?: string | null;
	BuyRate?: number | null;
	Code?: string | null;
	Date?: string | null;
	Description?: string | null;
	IsAutomatic?: boolean | null;
	SellRate?: number | null;
	Unit?: number | null;
};

export type FortnoxFortnoxCurrencySingleItemWrap = {
	Currency?: FortnoxFortnoxCurrencySingleItem | null;
};

export type FortnoxFortnoxDefaultDeliveryTypesSingleItem = {
	Invoice?: string | null;
	Offer?: string | null;
	Order?: string | null;
};

export type FortnoxFortnoxDefaultTemplatesSingleItem = {
	CashInvoice?: string | null;
	Invoice?: string | null;
	Offer?: string | null;
	Order?: string | null;
};

export type FortnoxFortnoxDocumentEDIFieldSingleItem = {
	EDIGlobalLocationNumber?: string | null;
	EDIGlobalLocationNumberDelivery?: string | null;
	EDIInvoiceExtra1?: string | null;
	EDIInvoiceExtra2?: string | null;
	EDIOurElectronicReference?: string | null;
	EDIStatus?: string | null;
	EDIYourElectronicReference?: string | null;
};

export type FortnoxFortnoxDocumentEmailFieldSingleItem = {
	EmailAddressBCC?: string | null;
	EmailAddressCC?: string | null;
	EmailAddressFrom?: string | null;
	EmailAddressTo?: string | null;
	EmailBody?: string | null;
	EmailSubject?: string | null;
};

export type FortnoxFortnoxKfBundleInstanceSingleItem = {
	Revision?: number | null;
	SubRows?: Array<FortnoxFortnoxKfBundleSubItemInstanceSingleItem> | null;
};

export type FortnoxFortnoxKfBundleSubItemInstanceSingleItem = {
	AccountNumber?: number | null;
	ArticleNumber?: string | null;
	BundleSubItem?: FortnoxFortnoxOOFBundleSubItemInstanceSingleItem | null;
	ContributionPercent?: string | null;
	ContributionValue?: string | null;
	Cost?: number | null;
	CostCenter?: string | null;
	DeliveredQuantity?: string | null;
	Description?: string | null;
	Discount?: number | null;
	DiscountType?: string | null;
	EAN?: string | null;
	HouseWork?: boolean | null;
	HouseWorkHoursToReport?: number | null;
	HouseWorkType?: string | null;
	Price?: number | null;
	PriceExcludingVAT?: number | null;
	Project?: string | null;
	RowId?: number | null;
	StockPointCode?: string | null;
	Total?: number | null;
	TotalExcludingVAT?: number | null;
	Unit?: string | null;
	VAT?: number | null;
	VATCode?: string | null;
};

export type FortnoxFortnoxKfCustomerListItem = {
	'@url'?: string | null;
	Active?: boolean | null;
	Address1?: string | null;
	Address2?: string | null;
	City?: string | null;
	Comments?: string | null;
	CostCenter?: string | null;
	Country?: string | null;
	CountryCode?: string | null;
	Currency?: string | null;
	CustomerNumber?: string | null;
	DefaultDeliveryTypes?: FortnoxFortnoxDefaultDeliveryTypesSingleItem | null;
	DefaultTemplates?: FortnoxFortnoxDefaultTemplatesSingleItem | null;
	DeliveryAddress1?: string | null;
	DeliveryAddress2?: string | null;
	DeliveryCity?: string | null;
	DeliveryCountry?: string | null;
	DeliveryCountryCode?: string | null;
	DeliveryFax?: string | null;
	DeliveryName?: string | null;
	DeliveryPhone1?: string | null;
	DeliveryPhone2?: string | null;
	DeliveryZipCode?: string | null;
	Email?: string | null;
	EmailInvoice?: string | null;
	EmailInvoiceBCC?: string | null;
	EmailInvoiceCC?: string | null;
	EmailOffer?: string | null;
	EmailOfferBCC?: string | null;
	EmailOfferCC?: string | null;
	EmailOrder?: string | null;
	EmailOrderBCC?: string | null;
	EmailOrderCC?: string | null;
	ExternalReference?: string | null;
	Fax?: string | null;
	GLN?: string | null;
	GLNDelivery?: string | null;
	InvoiceAdministrationFee?: number | null;
	InvoiceDiscount?: number | null;
	InvoiceFreight?: number | null;
	InvoiceRemark?: string | null;
	Name?: string | null;
	OrganisationNumber?: string | null;
	OurReference?: string | null;
	Phone?: string | null;
	Phone1?: string | null;
	Phone2?: string | null;
	PriceList?: string | null;
	Project?: string | null;
	SalesAccount?: number | null;
	ShowPriceVATIncluded?: boolean | null;
	TermsOfDelivery?: string | null;
	TermsOfPayment?: string | null;
	Type?: string | null;
	VATNumber?: string | null;
	VATType?: string | null;
	VisitingAddress?: string | null;
	VisitingCity?: string | null;
	VisitingCountry?: string | null;
	VisitingCountryCode?: string | null;
	VisitingZipCode?: string | null;
	WWW?: string | null;
	WayOfDelivery?: string | null;
	YourReference?: string | null;
	ZipCode?: string | null;
};

export type FortnoxFortnoxKfCustomerListItemWrap = {
	Customers?: Array<FortnoxFortnoxKfCustomerListItem> | null;
	MetaInformation?: FortnoxFortnoxMetaInformation | null;
};

export type FortnoxFortnoxKfCustomerSingleItem = {
	'@url'?: string | null;
	Active?: boolean | null;
	Address1?: string | null;
	Address2?: string | null;
	City?: string | null;
	Comments?: string | null;
	CostCenter?: string | null;
	Country?: string | null;
	CountryCode?: string | null;
	Currency?: string | null;
	CustomerNumber?: string | null;
	DefaultDeliveryTypes?: FortnoxFortnoxDefaultDeliveryTypesSingleItem | null;
	DefaultTemplates?: FortnoxFortnoxDefaultTemplatesSingleItem | null;
	DeliveryAddress1?: string | null;
	DeliveryAddress2?: string | null;
	DeliveryCity?: string | null;
	DeliveryCountry?: string | null;
	DeliveryCountryCode?: string | null;
	DeliveryFax?: string | null;
	DeliveryName?: string | null;
	DeliveryPhone1?: string | null;
	DeliveryPhone2?: string | null;
	DeliveryZipCode?: string | null;
	Email?: string | null;
	EmailInvoice?: string | null;
	EmailInvoiceBCC?: string | null;
	EmailInvoiceCC?: string | null;
	EmailOffer?: string | null;
	EmailOfferBCC?: string | null;
	EmailOfferCC?: string | null;
	EmailOrder?: string | null;
	EmailOrderBCC?: string | null;
	EmailOrderCC?: string | null;
	ExternalReference?: string | null;
	Fax?: string | null;
	GLN?: string | null;
	GLNDelivery?: string | null;
	InvoiceAdministrationFee?: string | null;
	InvoiceDiscount?: number | null;
	InvoiceFreight?: string | null;
	InvoiceRemark?: string | null;
	Name?: string | null;
	OrganisationNumber?: string | null;
	OurReference?: string | null;
	Phone1?: string | null;
	Phone2?: string | null;
	PriceList?: string | null;
	Project?: string | null;
	SalesAccount?: string | null;
	ShowPriceVATIncluded?: boolean | null;
	TermsOfDelivery?: string | null;
	TermsOfPayment?: string | null;
	Type?: string | null;
	VATNumber?: string | null;
	VATType?: string | null;
	VisitingAddress?: string | null;
	VisitingCity?: string | null;
	VisitingCountry?: string | null;
	VisitingCountryCode?: string | null;
	VisitingZipCode?: string | null;
	WWW?: string | null;
	WayOfDelivery?: string | null;
	YourReference?: string | null;
	ZipCode?: string | null;
};

export type FortnoxFortnoxKfCustomerSingleItemWrap = {
	Customer?: FortnoxFortnoxKfCustomerSingleItem | null;
};

export type FortnoxFortnoxKfInvoicePaymentListItem = {
	'@url'?: string | null;
	Amount?: number | null;
	AmountCurrency?: number | null;
	Booked?: boolean | null;
	Currency?: string | null;
	CurrencyRate?: number | null;
	CurrencyUnit?: number | null;
	ExternalInvoiceReference1?: string | null;
	ExternalInvoiceReference2?: string | null;
	InvoiceCustomerName?: string | null;
	InvoiceCustomerNumber?: string | null;
	InvoiceDueDate?: string | null;
	InvoiceNumber?: number | null;
	InvoiceOCR?: string | null;
	InvoiceTotal?: number | null;
	ModeOfPayment?: string | null;
	ModeOfPaymentAccount?: string | null;
	Number?: string | null;
	PaymentDate?: string | null;
	Source?: string | null;
	VoucherNumber?: number | null;
	VoucherSeries?: string | null;
	VoucherYear?: number | null;
	WriteOffExist?: boolean | null;
	WriteOffs?: Array<FortnoxFortnoxPaymentWriteOffSingleItem> | null;
};

export type FortnoxFortnoxKfInvoicePaymentListItemWrap = {
	InvoicePayments?: Array<FortnoxFortnoxKfInvoicePaymentListItem> | null;
	MetaInformation?: FortnoxFortnoxMetaInformation | null;
};

export type FortnoxFortnoxKfInvoicePaymentSingleItem = {
	'@url'?: string | null;
	Amount?: number | null;
	AmountCurrency?: number | null;
	Booked?: boolean | null;
	Currency?: string | null;
	CurrencyRate?: number | null;
	CurrencyUnit?: number | null;
	ExternalInvoiceReference1?: string | null;
	ExternalInvoiceReference2?: string | null;
	InvoiceCustomerName?: string | null;
	InvoiceCustomerNumber?: string | null;
	InvoiceDueDate?: string | null;
	InvoiceNumber?: number | null;
	InvoiceOCR?: string | null;
	InvoiceTotal?: string | null;
	ModeOfPayment?: string | null;
	ModeOfPaymentAccount?: number | null;
	Number?: string | null;
	PaymentDate?: string | null;
	Source?: string | null;
	VoucherNumber?: number | null;
	VoucherSeries?: string | null;
	VoucherYear?: number | null;
	WriteOffs?: Array<FortnoxFortnoxPaymentWriteOffSingleItem> | null;
};

export type FortnoxFortnoxKfInvoicePaymentSingleItemWrap = {
	InvoicePayment?: FortnoxFortnoxKfInvoicePaymentSingleItem | null;
};

export type FortnoxFortnoxKfInvoiceRowV2SingleItem = {
	AccountNumber?: number | null;
	ArticleNumber?: string | null;
	Bundle?: FortnoxFortnoxKfBundleInstanceSingleItem | null;
	ContributionPercent?: string | null;
	ContributionValue?: string | null;
	Cost?: number | null;
	CostCenter?: string | null;
	DeliveredQuantity?: string | null;
	Description?: string | null;
	Discount?: number | null;
	DiscountType?: string | null;
	EAN?: string | null;
	HouseWork?: boolean | null;
	HouseWorkHoursToReport?: number | null;
	HouseWorkType?: string | null;
	Price?: number | null;
	PriceExcludingVAT?: number | null;
	Project?: string | null;
	RowId?: number | null;
	StockPointCode?: string | null;
	Total?: number | null;
	TotalExcludingVAT?: number | null;
	Unit?: string | null;
	VAT?: number | null;
	VATCode?: string | null;
};

export type FortnoxFortnoxKfInvoiceV2ListItem = {
	'@url'?: string | null;
	'@urlTaxReductionList'?: string | null;
	AccountingMethod?: string | null;
	Address1?: string | null;
	Address2?: string | null;
	AdministrationFee?: number | null;
	AdministrationFeeVAT?: number | null;
	Balance?: number | null;
	BasisTaxReduction?: number | null;
	Booked?: boolean | null;
	Cancelled?: boolean | null;
	City?: string | null;
	Comments?: string | null;
	ContractReference?: string | null;
	ContributionPercent?: number | null;
	ContributionValue?: number | null;
	CostCenter?: string | null;
	Country?: string | null;
	Credit?: string | null;
	CreditInvoiceReference?: string | null;
	Currency?: string | null;
	CurrencyRate?: number | null;
	CurrencyUnit?: number | null;
	CustomerName?: string | null;
	CustomerNumber?: string | null;
	DeliveryAddress1?: string | null;
	DeliveryAddress2?: string | null;
	DeliveryCity?: string | null;
	DeliveryCountry?: string | null;
	DeliveryDate?: string | null;
	DeliveryName?: string | null;
	DeliveryZipCode?: string | null;
	DocumentNumber?: string | null;
	DueDate?: string | null;
	EDIInformation?: FortnoxFortnoxDocumentEDIFieldSingleItem | null;
	EUQuarterlyReport?: boolean | null;
	EmailInformation?: FortnoxFortnoxDocumentEmailFieldSingleItem | null;
	ExternalInvoiceReference1?: string | null;
	ExternalInvoiceReference2?: string | null;
	FinalPayDate?: string | null;
	Freight?: number | null;
	FreightVAT?: number | null;
	Gross?: number | null;
	HouseWork?: boolean | null;
	InvoiceDate?: string | null;
	InvoicePeriodEnd?: string | null;
	InvoicePeriodStart?: string | null;
	InvoiceReference?: string | null;
	InvoiceRows?: Array<FortnoxFortnoxKfInvoiceRowV2SingleItem> | null;
	InvoiceType?: string | null;
	Labels?: Array<FortnoxFortnoxOOFDocumentTagsOnDocumentSingleItem> | null;
	Language?: string | null;
	LastRemindDate?: string | null;
	Net?: number | null;
	NotCompleted?: boolean | null;
	NoxFinans?: boolean | null;
	OCR?: string | null;
	OfferReference?: string | null;
	OrderReference?: string | null;
	OrganisationNumber?: string | null;
	OurReference?: string | null;
	OutboundDate?: string | null;
	PaymentWay?: string | null;
	Phone1?: string | null;
	Phone2?: string | null;
	PriceList?: string | null;
	PrintTemplate?: string | null;
	Project?: string | null;
	Remarks?: string | null;
	Reminders?: number | null;
	RoundOff?: number | null;
	Sent?: boolean | null;
	TaxReduction?: number | null;
	TaxReductionType?: string | null;
	TermsOfDelivery?: string | null;
	TermsOfPayment?: string | null;
	TimeBasisReference?: string | null;
	Total?: number | null;
	TotalToPay?: number | null;
	TotalVAT?: number | null;
	VATIncluded?: boolean | null;
	VoucherNumber?: number | null;
	VoucherSeries?: string | null;
	VoucherYear?: number | null;
	WarehouseReady?: boolean | null;
	WayOfDelivery?: string | null;
	YourOrderNumber?: string | null;
	YourReference?: string | null;
	ZipCode?: string | null;
};

export type FortnoxFortnoxKfInvoiceV2ListResponseWrap = {
	Invoices?: Array<FortnoxFortnoxKfInvoiceV2ListItem> | null;
};

export type FortnoxFortnoxKfInvoiceV2ResponseWrap = {
	Invoice?: FortnoxFortnoxKfInvoiceV2SingleItem | null;
};

export type FortnoxFortnoxKfInvoiceV2SingleItem = {
	'@url'?: string | null;
	'@urlTaxReductionList'?: string | null;
	AccountingMethod?: string | null;
	Address1?: string | null;
	Address2?: string | null;
	AdministrationFee?: number | null;
	AdministrationFeeVAT?: number | null;
	Balance?: number | null;
	BasisTaxReduction?: number | null;
	Booked?: boolean | null;
	Cancelled?: boolean | null;
	City?: string | null;
	Comments?: string | null;
	ContractReference?: number | null;
	ContributionPercent?: number | null;
	ContributionValue?: number | null;
	CostCenter?: string | null;
	Country?: string | null;
	Credit?: string | null;
	CreditInvoiceReference?: string | null;
	Currency?: string | null;
	CurrencyRate?: number | null;
	CurrencyUnit?: number | null;
	CustomerName?: string | null;
	CustomerNumber?: string | null;
	DeliveryAddress1?: string | null;
	DeliveryAddress2?: string | null;
	DeliveryCity?: string | null;
	DeliveryCountry?: string | null;
	DeliveryDate?: string | null;
	DeliveryName?: string | null;
	DeliveryZipCode?: string | null;
	DocumentNumber?: string | null;
	DueDate?: string | null;
	EDIInformation?: FortnoxFortnoxDocumentEDIFieldSingleItem | null;
	EUQuarterlyReport?: boolean | null;
	EmailInformation?: FortnoxFortnoxDocumentEmailFieldSingleItem | null;
	ExternalInvoiceReference1?: string | null;
	ExternalInvoiceReference2?: string | null;
	FinalPayDate?: string | null;
	Freight?: number | null;
	FreightVAT?: number | null;
	Gross?: number | null;
	HouseWork?: boolean | null;
	InvoiceDate?: string | null;
	InvoicePeriodEnd?: string | null;
	InvoicePeriodReference?: string | null;
	InvoicePeriodStart?: string | null;
	InvoiceReference?: string | null;
	InvoiceRows?: Array<FortnoxFortnoxKfInvoiceRowV2SingleItem> | null;
	InvoiceType?: string | null;
	Labels?: Array<FortnoxFortnoxOOFDocumentTagsOnDocumentSingleItem> | null;
	Language?: string | null;
	LastRemindDate?: string | null;
	Net?: number | null;
	NotCompleted?: boolean | null;
	NoxFinans?: boolean | null;
	OCR?: string | null;
	OfferReference?: string | null;
	OrderReference?: string | null;
	OrganisationNumber?: string | null;
	OurReference?: string | null;
	OutboundDate?: string | null;
	PaymentWay?: string | null;
	Phone1?: string | null;
	Phone2?: string | null;
	PriceList?: string | null;
	PrintTemplate?: string | null;
	Project?: string | null;
	Remarks?: string | null;
	Reminders?: number | null;
	RoundOff?: number | null;
	Sent?: boolean | null;
	TaxReduction?: number | null;
	TaxReductionType?: string | null;
	TermsOfDelivery?: string | null;
	TermsOfPayment?: string | null;
	TimeBasisReference?: number | null;
	Total?: number | null;
	TotalToPay?: number | null;
	TotalVAT?: number | null;
	VATIncluded?: boolean | null;
	VoucherNumber?: number | null;
	VoucherSeries?: string | null;
	VoucherYear?: number | null;
	WarehouseReady?: boolean | null;
	WayOfDelivery?: string | null;
	YourOrderNumber?: string | null;
	YourReference?: string | null;
	ZipCode?: string | null;
};

export type FortnoxFortnoxLfSupplierInvoiceCommentLogListItemWrap = {
	SupplierInvoiceCommentLog?: Array<FortnoxFortnoxLfSupplierInvoiceCommentLogSingleItem> | null;
};

export type FortnoxFortnoxLfSupplierInvoiceCommentLogSingleItem = {
	Comment?: string | null;
	CreatedAt?: string | null;
	Id?: string | null;
	PersistToInvoice?: boolean | null;
	UserId?: number | null;
	UserName?: string | null;
};

export type FortnoxFortnoxLfSupplierInvoiceCommentLogSingleItemWrap = {
	SupplierInvoiceCommentLog?: FortnoxFortnoxLfSupplierInvoiceCommentLogSingleItem | null;
};

export type FortnoxFortnoxLfSupplierInvoiceListItem = {
	'@url'?: string | null;
	AccountingMethod?: string | null;
	AdministrationFee?: number | null;
	AuthorizerName?: string | null;
	Balance?: string | null;
	Booked?: boolean | null;
	Cancel?: boolean | null;
	Cancelled?: boolean | null;
	Comments?: string | null;
	CostCenter?: string | null;
	Credit?: boolean | null;
	CreditReference?: string | null;
	Currency?: string | null;
	CurrencyRate?: string | null;
	CurrencyUnit?: number | null;
	DisablePaymentFile?: boolean | null;
	DueDate?: string | null;
	ExternalInvoiceNumber?: string | null;
	ExternalInvoiceSeries?: string | null;
	FinalPayDate?: string | null;
	Freight?: number | null;
	GivenNumber?: string | null;
	InvoiceDate?: string | null;
	InvoiceNumber?: string | null;
	OCR?: string | null;
	OurReference?: string | null;
	PaymentPending?: boolean | null;
	Project?: string | null;
	RoundOffValue?: number | null;
	SalesType?: string | null;
	SupplierInvoiceRows?: Array<FortnoxFortnoxLfSupplierInvoiceRowSingleItem> | null;
	SupplierName?: string | null;
	SupplierNumber?: string | null;
	Total?: string | null;
	VAT?: number | null;
	VATType?: string | null;
	VoucherNumber?: number | null;
	VoucherSeries?: string | null;
	VoucherYear?: string | null;
	Vouchers?: Array<FortnoxFortnoxLfVoucherReferenceSingleItem> | null;
	YourReference?: string | null;
};

export type FortnoxFortnoxLfSupplierInvoiceListItemWrap = {
	MetaInformation?: FortnoxFortnoxMetaInformation | null;
	SupplierInvoices?: Array<FortnoxFortnoxLfSupplierInvoiceListItem> | null;
};

export type FortnoxFortnoxLfSupplierInvoicePaymentListItem = {
	'@url'?: string | null;
	Amount?: number | null;
	AmountCurrency?: number | null;
	Booked?: boolean | null;
	Currency?: string | null;
	CurrencyRate?: number | null;
	CurrencyUnit?: number | null;
	Information?: string | null;
	InvoiceDueDate?: string | null;
	InvoiceNumber?: string | null;
	InvoiceOCR?: string | null;
	InvoiceSupplierName?: string | null;
	InvoiceSupplierNumber?: string | null;
	InvoiceTotal?: number | null;
	ModeOfPayment?: string | null;
	Number?: number | null;
	PaymentDate?: string | null;
	Source?: string | null;
	VoucherNumber?: number | null;
	VoucherSeries?: string | null;
	VoucherYear?: number | null;
	WriteOffExist?: boolean | null;
	WriteOffs?: Array<FortnoxFortnoxPaymentWriteOffSingleItem> | null;
};

export type FortnoxFortnoxLfSupplierInvoicePaymentListItemWrap = {
	MetaInformation?: FortnoxFortnoxMetaInformation | null;
	SupplierInvoicePayments?: Array<FortnoxFortnoxLfSupplierInvoicePaymentListItem> | null;
};

export type FortnoxFortnoxLfSupplierInvoicePaymentSingleItem = {
	'@url'?: string | null;
	Amount?: number | null;
	AmountCurrency?: number | null;
	Booked?: boolean | null;
	Currency?: string | null;
	CurrencyRate?: number | null;
	CurrencyUnit?: number | null;
	Information?: string | null;
	InvoiceDueDate?: string | null;
	InvoiceNumber?: string | null;
	InvoiceOCR?: string | null;
	InvoiceSupplierName?: string | null;
	InvoiceSupplierNumber?: string | null;
	InvoiceTotal?: string | null;
	ModeOfPayment?: string | null;
	Number?: number | null;
	PaymentDate?: string | null;
	Source?: string | null;
	VoucherNumber?: number | null;
	VoucherSeries?: string | null;
	VoucherYear?: number | null;
	WriteOffs?: Array<FortnoxFortnoxPaymentWriteOffSingleItem> | null;
};

export type FortnoxFortnoxLfSupplierInvoicePaymentSingleItemWrap = {
	SupplierInvoicePayment?: FortnoxFortnoxLfSupplierInvoicePaymentSingleItem | null;
};

export type FortnoxFortnoxLfSupplierInvoiceRowSingleItem = {
	Account?: number | null;
	AccountDescription?: string | null;
	ArticleNumber?: string | null;
	Code?: string | null;
	CostCenter?: string | null;
	Credit?: number | null;
	CreditCurrency?: number | null;
	Debit?: number | null;
	DebitCurrency?: number | null;
	ItemDescription?: string | null;
	Price?: number | null;
	Project?: string | null;
	Quantity?: number | null;
	StockLocationCode?: string | null;
	StockPointCode?: string | null;
	Total?: number | null;
	TransactionInformation?: string | null;
	Unit?: string | null;
};

export type FortnoxFortnoxLfSupplierInvoiceSingleItem = {
	'@url'?: string | null;
	AccountingMethod?: string | null;
	AdministrationFee?: string | null;
	Balance?: string | null;
	Booked?: boolean | null;
	Cancelled?: boolean | null;
	CommentLog?: Array<FortnoxFortnoxLfSupplierInvoiceCommentLogSingleItem> | null;
	Comments?: string | null;
	CostCenter?: string | null;
	Credit?: boolean | null;
	CreditReference?: number | null;
	Currency?: string | null;
	CurrencyRate?: string | null;
	CurrencyUnit?: number | null;
	DisablePaymentFile?: boolean | null;
	DueDate?: string | null;
	ExternalInvoiceNumber?: string | null;
	ExternalInvoiceSeries?: string | null;
	FinalPayDate?: string | null;
	Freight?: string | null;
	GivenNumber?: string | null;
	InvoiceDate?: string | null;
	InvoiceNumber?: string | null;
	OCR?: string | null;
	OurReference?: string | null;
	PaymentPending?: boolean | null;
	Project?: string | null;
	RoundOffValue?: string | null;
	SalesType?: string | null;
	SupplierInvoiceRows?: Array<FortnoxFortnoxLfSupplierInvoiceRowSingleItem> | null;
	SupplierName?: string | null;
	SupplierNumber?: string | null;
	Total?: string | null;
	VAT?: string | null;
	VATType?: string | null;
	VoucherNumber?: number | null;
	VoucherSeries?: string | null;
	VoucherYear?: number | null;
	Vouchers?: Array<FortnoxFortnoxLfVoucherReferenceSingleItem> | null;
	YourReference?: string | null;
};

export type FortnoxFortnoxLfSupplierInvoiceSingleItemWrap = {
	SupplierInvoice?: FortnoxFortnoxLfSupplierInvoiceSingleItem | null;
};

export type FortnoxFortnoxLfSupplierListItem = {
	'@url'?: string | null;
	Active?: boolean | null;
	Address1?: string | null;
	Address2?: string | null;
	BG?: string | null;
	BIC?: string | null;
	Bank?: string | null;
	BankAccountNumber?: string | null;
	BranchCode?: string | null;
	City?: string | null;
	ClearingNumber?: number | null;
	Comments?: string | null;
	CostCenter?: string | null;
	Country?: string | null;
	CountryCode?: string | null;
	Currency?: string | null;
	DisablePaymentFile?: boolean | null;
	Email?: string | null;
	Fax?: string | null;
	IBAN?: string | null;
	Name?: string | null;
	OrganisationNumber?: string | null;
	OurCustomerNumber?: string | null;
	OurReference?: string | null;
	PG?: string | null;
	Phone?: string | null;
	Phone1?: string | null;
	Phone2?: string | null;
	PreDefinedAccount?: string | null;
	Project?: string | null;
	SupplierNumber?: string | null;
	TermsOfPayment?: string | null;
	VATNumber?: string | null;
	VATType?: string | null;
	VisitingAddress?: string | null;
	VisitingCity?: string | null;
	VisitingCountry?: string | null;
	VisitingCountryCode?: string | null;
	VisitingZipCode?: string | null;
	WWW?: string | null;
	WorkPlace?: string | null;
	YourReference?: string | null;
	ZipCode?: string | null;
};

export type FortnoxFortnoxLfSupplierListItemWrap = {
	MetaInformation?: FortnoxFortnoxMetaInformation | null;
	Suppliers?: Array<FortnoxFortnoxLfSupplierListItem> | null;
};

export type FortnoxFortnoxLfSupplierSingleItem = {
	'@url'?: string | null;
	Active?: boolean | null;
	Address1?: string | null;
	Address2?: string | null;
	BG?: string | null;
	BIC?: string | null;
	Bank?: string | null;
	BankAccountNumber?: string | null;
	BranchCode?: string | null;
	City?: string | null;
	ClearingNumber?: string | null;
	Comments?: string | null;
	CostCenter?: string | null;
	Country?: string | null;
	CountryCode?: string | null;
	Currency?: string | null;
	DisablePaymentFile?: boolean | null;
	Email?: string | null;
	Fax?: string | null;
	IBAN?: string | null;
	Name?: string | null;
	OrganisationNumber?: string | null;
	OurCustomerNumber?: string | null;
	OurReference?: string | null;
	PG?: string | null;
	Phone1?: string | null;
	Phone2?: string | null;
	PreDefinedAccount?: string | null;
	Project?: string | null;
	SupplierNumber?: string | null;
	TermsOfPayment?: string | null;
	VATNumber?: string | null;
	VATType?: string | null;
	VisitingAddress?: string | null;
	VisitingCity?: string | null;
	VisitingCountry?: string | null;
	VisitingCountryCode?: string | null;
	VisitingZipCode?: string | null;
	WWW?: string | null;
	WorkPlace?: string | null;
	YourReference?: string | null;
	ZipCode?: string | null;
};

export type FortnoxFortnoxLfSupplierSingleItemWrap = {
	Supplier?: FortnoxFortnoxLfSupplierSingleItem | null;
};

export type FortnoxFortnoxLfVoucherReferenceSingleItem = {
	Number?: number | null;
	ReferenceType?: string | null;
	Series?: string | null;
	Year?: number | null;
};

export type FortnoxFortnoxMetaInformation = {
	'@CurrentPage'?: number | null;
	'@TotalPages'?: number | null;
	'@TotalResources'?: number | null;
};

export type FortnoxFortnoxOOFBundleSubItemInstanceSingleItem = {
	AmountInBundle?: number | null;
	FixedPrice?: boolean | null;
	PriceAdjustment?: boolean | null;
	SalesPriceInBundle?: number | null;
	UserPrice?: boolean | null;
};

export type FortnoxFortnoxOOFDocumentTagsOnDocumentSingleItem = {
	Id?: number | null;
};

export type FortnoxFortnoxOfferBundleInstanceSingleItem = {
	Revision?: number | null;
	SubRows?: Array<FortnoxFortnoxOfferBundleSubItemInstanceSingleItem> | null;
};

export type FortnoxFortnoxOfferBundleSubItemInstanceSingleItem = {
	AccountNumber?: number | null;
	ArticleNumber?: string | null;
	BundleSubItem?: FortnoxFortnoxOOFBundleSubItemInstanceSingleItem | null;
	ContributionPercent?: string | null;
	ContributionValue?: string | null;
	CostCenter?: string | null;
	Description?: string | null;
	Discount?: number | null;
	DiscountType?: string | null;
	EAN?: string | null;
	HouseWork?: boolean | null;
	HouseWorkHoursToReport?: number | null;
	HouseWorkType?: string | null;
	Price?: number | null;
	Project?: string | null;
	Quantity?: string | null;
	RowId?: number | null;
	Total?: number | null;
	Unit?: string | null;
	VAT?: number | null;
	VATCode?: string | null;
};

export type FortnoxFortnoxOfferOfferRowV2SingleItem = {
	AccountNumber?: number | null;
	ArticleNumber?: string | null;
	Bundle?: FortnoxFortnoxOfferBundleInstanceSingleItem | null;
	ContributionPercent?: string | null;
	ContributionValue?: string | null;
	CostCenter?: string | null;
	Description?: string | null;
	Discount?: number | null;
	DiscountType?: string | null;
	EAN?: string | null;
	HouseWork?: boolean | null;
	HouseWorkHoursToReport?: number | null;
	HouseWorkType?: string | null;
	Price?: number | null;
	Project?: string | null;
	Quantity?: string | null;
	RowId?: number | null;
	Total?: number | null;
	Unit?: string | null;
	VAT?: number | null;
	VATCode?: string | null;
};

export type FortnoxFortnoxOfferOfferV2ListItem = {
	'@url'?: string | null;
	'@urlTaxReductionList'?: string | null;
	Address1?: string | null;
	Address2?: string | null;
	AdministrationFee?: number | null;
	AdministrationFeeVAT?: number | null;
	BasisTaxReduction?: number | null;
	Cancelled?: boolean | null;
	City?: string | null;
	Comments?: string | null;
	ContributionPercent?: number | null;
	ContributionValue?: number | null;
	CopyRemarks?: boolean | null;
	CostCenter?: string | null;
	Country?: string | null;
	Currency?: string | null;
	CurrencyRate?: number | null;
	CurrencyUnit?: number | null;
	CustomerName?: string | null;
	CustomerNumber?: string | null;
	DeliveryAddress1?: string | null;
	DeliveryAddress2?: string | null;
	DeliveryCity?: string | null;
	DeliveryCountry?: string | null;
	DeliveryDate?: string | null;
	DeliveryName?: string | null;
	DeliveryZipCode?: string | null;
	DocumentNumber?: string | null;
	EmailInformation?: FortnoxFortnoxDocumentEmailFieldSingleItem | null;
	ExpireDate?: string | null;
	Freight?: number | null;
	FreightVAT?: number | null;
	Gross?: number | null;
	HouseWork?: boolean | null;
	InvoiceReference?: string | null;
	Labels?: Array<FortnoxFortnoxOOFDocumentTagsOnDocumentSingleItem> | null;
	Language?: string | null;
	Net?: number | null;
	NotCompleted?: boolean | null;
	OfferDate?: string | null;
	OfferRows?: Array<FortnoxFortnoxOfferOfferRowV2SingleItem> | null;
	OrderReference?: string | null;
	OrganisationNumber?: string | null;
	OurReference?: string | null;
	Phone1?: string | null;
	Phone2?: string | null;
	PriceList?: string | null;
	PrintTemplate?: string | null;
	Project?: string | null;
	Remarks?: string | null;
	RoundOff?: number | null;
	Sent?: boolean | null;
	TaxReduction?: number | null;
	TaxReductionType?: string | null;
	TermsOfDelivery?: string | null;
	TermsOfPayment?: string | null;
	Total?: number | null;
	TotalToPay?: number | null;
	TotalVAT?: number | null;
	VATIncluded?: boolean | null;
	WayOfDelivery?: string | null;
	YourReference?: string | null;
	YourReferenceNumber?: string | null;
	ZipCode?: string | null;
};

export type FortnoxFortnoxOfferOfferV2ListResponseWrap = {
	Offers?: Array<FortnoxFortnoxOfferOfferV2ListItem> | null;
};

export type FortnoxFortnoxOfferOfferV2ResponseWrap = {
	Offer?: FortnoxFortnoxOfferOfferV2SingleItem | null;
};

export type FortnoxFortnoxOfferOfferV2SingleItem = {
	'@url'?: string | null;
	'@urlTaxReductionList'?: string | null;
	Address1?: string | null;
	Address2?: string | null;
	AdministrationFee?: number | null;
	AdministrationFeeVAT?: number | null;
	BasisTaxReduction?: number | null;
	Cancelled?: boolean | null;
	City?: string | null;
	Comments?: string | null;
	ContributionPercent?: number | null;
	ContributionValue?: number | null;
	CopyRemarks?: boolean | null;
	CostCenter?: string | null;
	Country?: string | null;
	Currency?: string | null;
	CurrencyRate?: number | null;
	CurrencyUnit?: number | null;
	CustomerName?: string | null;
	CustomerNumber?: string | null;
	DeliveryAddress1?: string | null;
	DeliveryAddress2?: string | null;
	DeliveryCity?: string | null;
	DeliveryCountry?: string | null;
	DeliveryDate?: string | null;
	DeliveryName?: string | null;
	DeliveryZipCode?: string | null;
	DocumentNumber?: string | null;
	EmailInformation?: FortnoxFortnoxDocumentEmailFieldSingleItem | null;
	ExpireDate?: string | null;
	Freight?: number | null;
	FreightVAT?: number | null;
	Gross?: number | null;
	HouseWork?: boolean | null;
	InvoiceReference?: string | null;
	Labels?: Array<FortnoxFortnoxOOFDocumentTagsOnDocumentSingleItem> | null;
	Language?: string | null;
	Net?: number | null;
	NotCompleted?: boolean | null;
	OfferDate?: string | null;
	OfferRows?: Array<FortnoxFortnoxOfferOfferRowV2SingleItem> | null;
	OrderReference?: string | null;
	OrganisationNumber?: string | null;
	OurReference?: string | null;
	Phone1?: string | null;
	Phone2?: string | null;
	PriceList?: string | null;
	PrintTemplate?: string | null;
	Project?: string | null;
	Remarks?: string | null;
	RoundOff?: number | null;
	Sent?: boolean | null;
	TaxReduction?: number | null;
	TaxReductionType?: string | null;
	TermsOfDelivery?: string | null;
	TermsOfPayment?: string | null;
	Total?: number | null;
	TotalToPay?: number | null;
	TotalVAT?: number | null;
	VATIncluded?: boolean | null;
	WayOfDelivery?: string | null;
	YourReference?: string | null;
	YourReferenceNumber?: string | null;
	ZipCode?: string | null;
};

export type FortnoxFortnoxOrderBundleInstanceSingleItem = {
	Revision?: number | null;
	SubRows?: Array<FortnoxFortnoxOrderBundleSubItemInstanceSingleItem> | null;
};

export type FortnoxFortnoxOrderBundleSubItemInstanceSingleItem = {
	AccountNumber?: number | null;
	ArticleNumber?: string | null;
	BundleSubItem?: FortnoxFortnoxOOFBundleSubItemInstanceSingleItem | null;
	ContributionPercent?: string | null;
	ContributionValue?: string | null;
	Cost?: number | null;
	CostCenter?: string | null;
	DeliveredQuantity?: string | null;
	Description?: string | null;
	Discount?: number | null;
	DiscountType?: string | null;
	EAN?: string | null;
	HouseWork?: boolean | null;
	HouseWorkHoursToReport?: number | null;
	HouseWorkType?: string | null;
	OrderedQuantity?: string | null;
	Price?: number | null;
	Project?: string | null;
	ReservedQuantity?: string | null;
	RowId?: number | null;
	StockPointCode?: string | null;
	StockPointId?: string | null;
	Total?: number | null;
	Unit?: string | null;
	VAT?: number | null;
	VATCode?: string | null;
};

export type FortnoxFortnoxOrderOrderRowV2SingleItem = {
	AccountNumber?: number | null;
	ArticleNumber?: string | null;
	Bundle?: FortnoxFortnoxOrderBundleInstanceSingleItem | null;
	ContributionPercent?: string | null;
	ContributionValue?: string | null;
	Cost?: number | null;
	CostCenter?: string | null;
	DeliveredQuantity?: string | null;
	Description?: string | null;
	Discount?: number | null;
	DiscountType?: string | null;
	EAN?: string | null;
	HouseWork?: boolean | null;
	HouseWorkHoursToReport?: number | null;
	HouseWorkType?: string | null;
	OrderedQuantity?: string | null;
	Price?: number | null;
	Project?: string | null;
	ReservedQuantity?: string | null;
	RowId?: number | null;
	StockPointCode?: string | null;
	StockPointId?: string | null;
	Total?: number | null;
	Unit?: string | null;
	VAT?: number | null;
	VATCode?: string | null;
};

export type FortnoxFortnoxOrderOrderV2ListItem = {
	'@url'?: string | null;
	'@urlTaxReductionList'?: string | null;
	Address1?: string | null;
	Address2?: string | null;
	AdministrationFee?: number | null;
	AdministrationFeeVAT?: number | null;
	BasisTaxReduction?: number | null;
	Cancelled?: boolean | null;
	City?: string | null;
	Comments?: string | null;
	ContributionPercent?: number | null;
	ContributionValue?: number | null;
	CopyRemarks?: boolean | null;
	CostCenter?: string | null;
	Country?: string | null;
	Currency?: string | null;
	CurrencyRate?: number | null;
	CurrencyUnit?: number | null;
	CustomerName?: string | null;
	CustomerNumber?: string | null;
	DeliveryAddress1?: string | null;
	DeliveryAddress2?: string | null;
	DeliveryCity?: string | null;
	DeliveryCountry?: string | null;
	DeliveryDate?: string | null;
	DeliveryName?: string | null;
	DeliveryState?: string | null;
	DeliveryZipCode?: string | null;
	DocumentNumber?: string | null;
	EmailInformation?: FortnoxFortnoxDocumentEmailFieldSingleItem | null;
	ExternalInvoiceReference1?: string | null;
	ExternalInvoiceReference2?: string | null;
	Freight?: number | null;
	FreightVAT?: number | null;
	Gross?: number | null;
	HouseWork?: boolean | null;
	InvoiceReference?: string | null;
	Labels?: Array<FortnoxFortnoxOOFDocumentTagsOnDocumentSingleItem> | null;
	Language?: string | null;
	Net?: number | null;
	NotCompleted?: boolean | null;
	OfferReference?: string | null;
	OrderDate?: string | null;
	OrderRows?: Array<FortnoxFortnoxOrderOrderRowV2SingleItem> | null;
	OrderType?: string | null;
	OrganisationNumber?: string | null;
	OurReference?: string | null;
	OutboundDate?: string | null;
	Phone1?: string | null;
	Phone2?: string | null;
	PriceList?: string | null;
	PrintTemplate?: string | null;
	Project?: string | null;
	Remarks?: string | null;
	RoundOff?: number | null;
	Sent?: boolean | null;
	StockPointCode?: string | null;
	StockPointId?: string | null;
	TaxReduction?: number | null;
	TaxReductionType?: string | null;
	TermsOfDelivery?: string | null;
	TermsOfPayment?: string | null;
	TimeBasisReference?: string | null;
	Total?: number | null;
	TotalToPay?: number | null;
	TotalVAT?: number | null;
	VATIncluded?: boolean | null;
	WarehouseReady?: boolean | null;
	WayOfDelivery?: string | null;
	YourOrderNumber?: string | null;
	YourReference?: string | null;
	ZipCode?: string | null;
};

export type FortnoxFortnoxOrderOrderV2ListResponseWrap = {
	Orders?: Array<FortnoxFortnoxOrderOrderV2ListItem> | null;
};

export type FortnoxFortnoxOrderOrderV2ResponseWrap = {
	Order?: FortnoxFortnoxOrderOrderV2SingleItem | null;
};

export type FortnoxFortnoxOrderOrderV2SingleItem = {
	'@url'?: string | null;
	'@urlTaxReductionList'?: string | null;
	Address1?: string | null;
	Address2?: string | null;
	AdministrationFee?: number | null;
	AdministrationFeeVAT?: number | null;
	BasisTaxReduction?: number | null;
	Cancelled?: boolean | null;
	City?: string | null;
	Comments?: string | null;
	ContributionPercent?: number | null;
	ContributionValue?: number | null;
	CopyRemarks?: boolean | null;
	CostCenter?: string | null;
	Country?: string | null;
	Currency?: string | null;
	CurrencyRate?: number | null;
	CurrencyUnit?: number | null;
	CustomerName?: string | null;
	CustomerNumber?: string | null;
	DeliveryAddress1?: string | null;
	DeliveryAddress2?: string | null;
	DeliveryCity?: string | null;
	DeliveryCountry?: string | null;
	DeliveryDate?: string | null;
	DeliveryName?: string | null;
	DeliveryState?: string | null;
	DeliveryZipCode?: string | null;
	DocumentNumber?: string | null;
	EmailInformation?: FortnoxFortnoxDocumentEmailFieldSingleItem | null;
	ExternalInvoiceReference1?: string | null;
	ExternalInvoiceReference2?: string | null;
	Freight?: number | null;
	FreightVAT?: number | null;
	Gross?: number | null;
	HouseWork?: boolean | null;
	InvoiceReference?: string | null;
	Labels?: Array<FortnoxFortnoxOOFDocumentTagsOnDocumentSingleItem> | null;
	Language?: string | null;
	Net?: number | null;
	NotCompleted?: boolean | null;
	OfferReference?: string | null;
	OrderDate?: string | null;
	OrderRows?: Array<FortnoxFortnoxOrderOrderRowV2SingleItem> | null;
	OrderType?: string | null;
	OrganisationNumber?: string | null;
	OurReference?: string | null;
	OutboundDate?: string | null;
	Phone1?: string | null;
	Phone2?: string | null;
	PriceList?: string | null;
	PrintTemplate?: string | null;
	Project?: string | null;
	Remarks?: string | null;
	RoundOff?: number | null;
	Sent?: boolean | null;
	StockPointCode?: string | null;
	StockPointId?: string | null;
	TaxReduction?: number | null;
	TaxReductionType?: string | null;
	TermsOfDelivery?: string | null;
	TermsOfPayment?: string | null;
	TimeBasisReference?: number | null;
	Total?: number | null;
	TotalToPay?: number | null;
	TotalVAT?: number | null;
	VATIncluded?: boolean | null;
	WarehouseReady?: boolean | null;
	WayOfDelivery?: string | null;
	YourOrderNumber?: string | null;
	YourReference?: string | null;
	ZipCode?: string | null;
};

export type FortnoxFortnoxPaymentWriteOffSingleItem = {
	AccountNumber?: number | null;
	Amount?: number | null;
	CostCenter?: string | null;
	Currency?: string | null;
	Description?: string | null;
	Project?: string | null;
	TransactionInformation?: string | null;
};

export type FortnoxFortnoxProjectProjectListItem = {
	'@url'?: string | null;
	Comments?: string | null;
	ContactPerson?: string | null;
	Description?: string | null;
	EndDate?: string | null;
	ProjectLeader?: string | null;
	ProjectNumber?: string | null;
	StartDate?: string | null;
	Status?: string | null;
};

export type FortnoxFortnoxProjectProjectListItemWrap = {
	MetaInformation?: FortnoxFortnoxMetaInformation | null;
	Projects?: Array<FortnoxFortnoxProjectProjectListItem> | null;
};

export type FortnoxFortnoxProjectProjectSingleItem = {
	'@url'?: string | null;
	Comments?: string | null;
	ContactPerson?: string | null;
	Description?: string | null;
	EndDate?: string | null;
	ProjectLeader?: string | null;
	ProjectNumber?: string | null;
	StartDate?: string | null;
	Status?: string | null;
};

export type FortnoxFortnoxProjectProjectSingleItemWrap = {
	Project?: FortnoxFortnoxProjectProjectSingleItem | null;
};

export type FortnoxFortnoxUnitListItemWrap = {
	Units?: Array<FortnoxFortnoxUnitSingleItem> | null;
};

export type FortnoxFortnoxUnitSingleItem = {
	'@url'?: string | null;
	Code?: string | null;
	CodeEnglish?: string | null;
	Description?: string | null;
};

export type FortnoxFortnoxUnitSingleItemWrap = {
	Unit?: FortnoxFortnoxUnitSingleItem | null;
};

type BundlePriceCalculation = {
	Rows: Array<{
		Price: number;
		Quantity?: number;
		Discount?: number;
		Bundle: {
			SubRows: Array<{
				Price?: number;
				Quantity?: number;
				BundleSubItem: {
					AmountInBundle?: number;
					SalesPriceInBundle?: number;
					PriceAdjustment?: boolean;
					UserPrice?: boolean;
				};
			}>;
		};
	}>;
};

export type FortnoxOperationInputs = {
	'accounts.create': {
		/** financial year to create account against */
		financialyear?: number;
		Account?: FortnoxFortnoxBfAccountSinglePayloadItemInput;
	};
	'accounts.delete': {
		/** account to delete */
		Number: number;
	};
	'accounts.get': {
		/** identifies the account */
		Number: number;
	};
	'accounts.list': {
		/** field to sort returned list on */
		sortby?: 'number';
		/** Lastmodified of accounts to list */
		lastmodified?: string;
		/** Sru of accounts to list */
		sru?: number;
		/** Page number starting at one. */
		page?: number;
		/** Maximum records per page. */
		limit?: number;
	};
	'accounts.update': {
		/** identifies the account */
		Number: number;
		/** financial year to update account against */
		financialyear?: number;
		Account?: FortnoxFortnoxBfAccountSinglePayloadItemInput;
	};
	'articles.calculateBundlePrices': {
		BundlePriceCalculation: BundlePriceCalculation;
	};
	'articles.create': {
		Article?: FortnoxFortnoxArticleV2SinglePayloadItemInput;
	};
	'articles.delete': {
		/** identifies the article */
		ArticleNumber: string | number;
	};
	'articles.get': {
		/** identifies the article */
		ArticleNumber: string | number;
	};
	'articles.list': {
		page?: number;
		limit?: number;
		/** possibility to filter supplier invoices */
		filter?: 'active' | 'inactive';
		/** field to sort returned list */
		sortby?:
			| 'articlenumber'
			| 'quantityinstock'
			| 'reservedquantity'
			| 'stockvalue';
		/** filter by article number */
		articlenumber?: string;
		/** filter by description */
		description?: string;
		/** filter by ean */
		ean?: string;
		/** filter by supplier number */
		suppliernumber?: string;
		/** filter by manufacturer */
		manufacturer?: string;
		/** filter by manufacturerarticlenumber */
		manufacturerarticlenumber?: string;
		/** filter by web shop */
		webshop?: string;
		/** filter by lastmodified */
		lastmodified?: string;
	};
	'articles.update': {
		/** identifies the article */
		ArticleNumber: string | number;
		Article?: Partial<FortnoxFortnoxArticleV2SinglePayloadItemInput>;
	};
	'companyInformation.get': Record<string, never>;
	'costCenters.create': {
		CostCenter?: FortnoxFortnoxCostCenterSinglePayloadItemInput;
	};
	'costCenters.delete': {
		/** identifies the cost center to remove */
		Code: string;
	};
	'costCenters.get': {
		/** identifies the cost center */
		Code: string;
	};
	'costCenters.list': Record<string, never>;
	'costCenters.update': {
		/** identifies the cost center */
		Code: string;
		CostCenter?: FortnoxFortnoxCostCenterSinglePayloadItemInput;
	};
	'currencies.create': {
		Currency: FortnoxFortnoxCurrencySinglePayloadItemInput;
	};
	'currencies.delete': {
		/** Code of currency to delete */
		Code: string;
	};
	'currencies.get': {
		/** Code of currency to show */
		Code: string;
	};
	'currencies.list': Record<string, never>;
	'currencies.update': {
		/** Code of currency to update */
		Code: string;
		Currency: FortnoxFortnoxCurrencySinglePayloadItemInput;
	};
	'customers.create': {
		Customer?: FortnoxFortnoxKfCustomerSinglePayloadItemInput;
	};
	'customers.delete': {
		/** Customer number of customer to delete */
		CustomerNumber: string;
	};
	'customers.get': {
		/** Customer number of customer to show */
		CustomerNumber: string;
	};
	'customers.list': {
		/** possibility to filter customers */
		filter?: 'active' | 'inactive';
		/** field to sort returned list */
		sortby?: 'customernumber' | 'name';
		/** filter by customer number */
		customernumber?: string;
		/** filter by name */
		name?: string;
		/** filter by zip code */
		zipcode?: string;
		/** filter by city */
		city?: string;
		/** filter by email */
		email?: string;
		/** filter by phone */
		phone?: string;
		/** filter by organisation number */
		organisationnumber?: string;
		/** filter by gln */
		gln?: string;
		/** filter by gln delivery */
		glndelivery?: string;
		/** filter by last modified */
		lastmodified?: string;
		/** Page number starting at one. */
		page?: number;
		/** Maximum records per page. */
		limit?: number;
	};
	'customers.update': {
		/** Customer number of customer to update */
		CustomerNumber: string;
		Customer?: Omit<FortnoxFortnoxKfCustomerSinglePayloadItemInput, 'Name'> & {
			Name?: string;
		};
	};
	'financialYears.create': {
		FinancialYear: FortnoxFortnoxBfFinancialYearSinglePayloadItemInput;
	};
	'financialYears.get': {
		/** identifies the year */
		Id: number;
	};
	'financialYears.list': {
		/** date to filter on, for example 2020-06-30 */
		Date?: string;
		/** Page number starting at one. */
		page?: number;
		/** Maximum records per page. */
		limit?: number;
	};
	'invoicePayments.bookkeep': {
		/** identifies the invoice payment */
		Number: string;
	};
	'invoicePayments.create': {
		InvoicePayment?: FortnoxFortnoxKfInvoicePaymentSinglePayloadItemInput;
	};
	'invoicePayments.delete': {
		/** identifies the invoice payment */
		Number: string;
	};
	'invoicePayments.get': {
		/** identifies the invoice payment */
		Number: string;
	};
	'invoicePayments.list': {
		/** field to sort returned list on */
		sortby?: 'paymentdate';
		/** filter by invoice number */
		invoicenumber?: number;
		/** filter by last modified */
		lastmodified?: string;
		/** Page number starting at one. */
		page?: number;
		/** Maximum records per page. */
		limit?: number;
	};
	'invoicePayments.update': {
		/** identifies the invoice payment */
		Number: string;
		InvoicePayment?: FortnoxFortnoxKfInvoicePaymentSinglePayloadItemInput;
	};
	'invoices.bookkeep': {
		/** identifies the invoice */
		DocumentNumber: string;
	};
	'invoices.cancel': {
		/** identifies the invoice */
		DocumentNumber: string;
	};
	'invoices.create': {
		Invoice?: FortnoxFortnoxKfInvoiceV2SinglePayloadItemInput;
	};
	'invoices.credit': {
		/** identifies the invoice */
		DocumentNumber: string;
	};
	'invoices.get': {
		/** identifies the invoice */
		DocumentNumber: string;
	};
	'invoices.list': {
		page?: number;
		limit?: number;
		/** Tofinalpaydate of invoices to list */
		tofinalpaydate?: string;
		/** Fromfinalpaydate of invoices to list */
		fromfinalpaydate?: string;
		/** possibility to filter invoices */
		filter?:
			| 'cancelled'
			| 'fullypaid'
			| 'unpaid'
			| 'unpaidoverdue'
			| 'unbooked';
		/** field to sort returned list on */
		sortby?:
			| 'customername'
			| 'customernumber'
			| 'documentnumber'
			| 'invoicedate'
			| 'ocr'
			| 'total';
		/** Costcenter of invoices to list */
		costcenter?: string;
		/** Customername of invoices to list */
		customername?: string;
		/** Customernumber of invoices to list */
		customernumber?: string;
		/** Label of invoices to list */
		label?: string;
		/** Documentnumber of invoices to list */
		documentnumber?: string;
		/** Fromdate of invoices to list */
		fromdate?: string;
		/** Todate of invoices to list */
		todate?: string;
		/** Lastmodified of invoices to list */
		lastmodified?: string;
		/** Notcompleted of invoices to list */
		notcompleted?: string;
		/** Ocr of invoices to list */
		ocr?: string;
		/** Ourreference of invoices to list */
		ourreference?: string;
		/** Project of invoices to list */
		project?: string;
		/** Sent of invoices to list */
		sent?: string;
		/** Externalinvoicereference1 of invoices to list */
		externalinvoicereference1?: string;
		/** Externalinvoicereference2 of invoices to list */
		externalinvoicereference2?: string;
		/** Yourreference of invoices to list */
		yourreference?: string;
		/** Invoicetype of invoices to list */
		invoicetype?: string;
		/** Articlenumber of invoices to list */
		articlenumber?: string;
		/** Articledescription of invoices to list */
		articledescription?: string;
		/** Currency of invoices to list */
		currency?: string;
		/** Accountnumberfrom of invoices to list */
		accountnumberfrom?: string;
		/** Accountnumberto of invoices to list */
		accountnumberto?: string;
		/** Yourordernumber of invoices to list */
		yourordernumber?: string;
		/** Credit of invoices to list */
		credit?: string;
	};
	'invoices.markSent': {
		/** identifies the invoice */
		DocumentNumber: string;
	};
	'invoices.markWarehouseReady': {
		/** identifies the invoice */
		DocumentNumber: string;
	};
	'invoices.sendElectronic': {
		/** identifies the invoice */
		DocumentNumber: string;
	};
	'invoices.sendEmail': {
		/** identifies the invoice */
		DocumentNumber: string;
	};
	'invoices.update': {
		/** identifies the invoice */
		DocumentNumber: string;
		Invoice?: FortnoxFortnoxKfInvoiceV2SinglePayloadItemInput;
	};
	'offers.cancel': {
		/** identifies the offer */
		DocumentNumber: string;
	};
	'offers.create': {
		Offer?: FortnoxFortnoxOfferOfferV2SinglePayloadItemInput;
	};
	'offers.createInvoice': {
		/** identifies the offer */
		DocumentNumber: string;
	};
	'offers.createOrder': {
		/** identifies the offer */
		DocumentNumber: string;
	};
	'offers.get': {
		/** identifies the offer */
		DocumentNumber: string;
	};
	'offers.list': {
		/** filter by to date */
		todate?: string;
		/** filter by from date */
		fromdate?: string;
		/** possibility to filter offers */
		filter?:
			| 'cancelled'
			| 'expired'
			| 'completed'
			| 'notcompleted'
			| 'ordercreated'
			| 'ordernotcreated';
		/** sort returned list of offers */
		sortby?: 'customerName' | 'id' | 'transactionDate' | 'total';
		/** filter by customer name */
		customername?: string;
		/** filter by customer number */
		customernumber?: string;
		/** filter by document number */
		documentnumber?: string;
		/** filter by cost center */
		costcenter?: string;
		/** filter by label */
		label?: string;
		/** filter by project */
		project?: string;
		/** filter by sent */
		sent?: boolean;
		/** filter by not completed */
		notcompleted?: boolean;
		/** filter by our reference */
		ourreference?: string;
		/** filter by your reference */
		yourreference?: string;
		/** filter by last modified */
		lastmodified?: string;
	};
	'offers.markSent': {
		/** identifies the offer */
		DocumentNumber: string;
	};
	'offers.sendEmail': {
		/** identifies the offer */
		DocumentNumber: string;
	};
	'offers.update': {
		/** identifies the offer */
		DocumentNumber: string;
		Offer?: FortnoxFortnoxOfferOfferV2SinglePayloadItemInput;
	};
	'orders.cancel': {
		/** identifies the order */
		DocumentNumber: string;
	};
	'orders.create': {
		Order?: FortnoxFortnoxOrderOrderV2SinglePayloadItemInput;
	};
	'orders.createInvoice': {
		/** identifies the order */
		DocumentNumber: string;
	};
	'orders.get': {
		/** identifies the order */
		DocumentNumber: string;
	};
	'orders.list': {
		/** filter by to date */
		todate?: string;
		/** filter by from date */
		fromdate?: string;
		/** possibility to filter orders */
		filter?: 'cancelled' | 'expired' | 'invoicecreated' | 'invoicenotcreated';
		/** field to sort returned list */
		sortby?:
			| 'customername'
			| 'customernumber'
			| 'orderdate'
			| 'documentnumber'
			| 'total';
		/** filter by customer name */
		customername?: string;
		/** filter by customer number */
		customernumber?: string;
		/** filter by label */
		label?: string;
		/** filter by document number */
		documentnumber?: string;
		/** filter by external invoice reference 1 */
		externalinvoicereference1?: string;
		/** filter by external invoice reference 2 */
		externalinvoicereference2?: string;
		/** filter by cost center */
		costcenter?: string;
		/** filter by project */
		project?: string;
		/** filter by sent */
		sent?: boolean;
		/** filter by not completed */
		notcompleted?: boolean;
		/** filter by ourreference */
		ourreference?: string;
		/** filter by your reference */
		yourreference?: string;
		/** filter by lastmodified */
		lastmodified?: string;
		/** filter by order type */
		ordertype?: string;
	};
	'orders.markSent': {
		/** identifies the order */
		DocumentNumber: string;
	};
	'orders.sendEmail': {
		/** identifies the order */
		DocumentNumber: string;
	};
	'orders.update': {
		/** identifies the order */
		DocumentNumber: string;
		Order?: FortnoxFortnoxOrderOrderV2SinglePayloadItemInput;
	};
	'projects.create': {
		Project?: FortnoxFortnoxProjectProjectSinglePayloadItemInput;
	};
	'projects.delete': {
		/** identifies the project */
		ProjectNumber: number;
	};
	'projects.get': {
		/** identifies the project */
		ProjectNumber: number;
	};
	'projects.list': {
		/** filter on description */
		description?: string;
		/** filter on project leader */
		projectleader?: string;
		/** Page number starting at one. */
		page?: number;
		/** Maximum records per page. */
		limit?: number;
	};
	'projects.update': {
		/** identifies the project */
		ProjectNumber: number;
		Project?: FortnoxFortnoxProjectProjectSinglePayloadItemInput;
	};
	'supplierInvoicePayments.bookkeep': {
		/** identifies the supplier invoice payment */
		Number: number;
	};
	'supplierInvoicePayments.create': {
		SupplierInvoicePayment?: FortnoxFortnoxLfSupplierInvoicePaymentSinglePayloadItemInput;
	};
	'supplierInvoicePayments.delete': {
		/** identifies the supplier invoice payment */
		Number: number;
	};
	'supplierInvoicePayments.get': {
		/** identifies the supplier invoice payment */
		Number: number;
	};
	'supplierInvoicePayments.list': {
		/** Filter payments by invoice number */
		invoicenumber?: number;
		/** Filter payments by last modified date */
		lastmodified?: string;
		/** Page number starting at one. */
		page?: number;
		/** Maximum records per page. */
		limit?: number;
	};
	'supplierInvoicePayments.update': {
		/** identifies the supplier invoice payment */
		Number: number;
		SupplierInvoicePayment?: FortnoxFortnoxLfSupplierInvoicePaymentSinglePayloadItemInput;
	};
	'supplierInvoices.addComment': {
		/** identifies the invoice */
		GivenNumber: number;
		SupplierInvoiceCommentLog?: FortnoxFortnoxLfSupplierInvoiceCommentLogPayloadItemInput;
	};
	'supplierInvoices.approveBookkeeping': {
		/** identifies the invoice */
		GivenNumber: number;
	};
	'supplierInvoices.approvePayment': {
		/** identifies the invoice */
		GivenNumber: number;
	};
	'supplierInvoices.bookkeep': {
		/** identifies the invoice */
		GivenNumber: number;
	};
	'supplierInvoices.cancel': {
		/** identifies the invoice */
		GivenNumber: number;
	};
	'supplierInvoices.create': {
		SupplierInvoice?: FortnoxFortnoxLfSupplierInvoiceSinglePayloadItemInput;
	};
	'supplierInvoices.credit': {
		/** identifies the invoice */
		GivenNumber: number;
	};
	'supplierInvoices.deleteComment': {
		/** identifies the invoice */
		GivenNumber: number;
		/** identifies the comment */
		Id: string;
	};
	'supplierInvoices.get': {
		/** identifies the invoice */
		GivenNumber: number;
	};
	'supplierInvoices.list': {
		/** Filter supplier invoices by final to pay date */
		tofinalpaydate?: string;
		/** Filter supplier invoices by final from pay date */
		fromfinalpaydate?: string;
		/** Filter supplier invoices by status */
		filter?:
			| 'cancelled'
			| 'fullypaid'
			| 'unpaid'
			| 'unpaidoverdue'
			| 'unbooked'
			| 'pendingpayment'
			| 'authorizepending';
		/** Filter supplier invoices by last modified date */
		lastmodified?: string;
		/** Filter supplier invoices by supplier number */
		suppliernumber?: string;
		/** Filter supplier invoices by supplier name */
		suppliername?: string;
		/** Filter supplier invoices by ocr number */
		ocr?: string;
		/** Filter supplier invoices by invoice number */
		invoicenumber?: string;
		/** Filter supplier invoices by serial number */
		serialnumber?: string;
		/** Filter supplier invoices by cost center */
		costcenter?: string;
		/** Filter supplier invoices by project */
		project?: string;
		/** Filter supplier invoices by our reference */
		ourreference?: string;
		/** Filter supplier invoices by your reference */
		yourreference?: string;
		/** Filter supplier invoices by from date */
		fromdate?: string;
		/** Filter supplier invoices by to date */
		todate?: string;
		/** Page number starting at one. */
		page?: number;
		/** Maximum records per page. */
		limit?: number;
	};
	'supplierInvoices.listComments': {
		/** identifies the invoice */
		GivenNumber: number;
	};
	'supplierInvoices.update': {
		/** identifies the invoice */
		GivenNumber: number;
		SupplierInvoice?: FortnoxFortnoxLfSupplierInvoiceSinglePayloadItemInput;
	};
	'suppliers.create': {
		Supplier?: FortnoxFortnoxLfSupplierSinglePayloadItemInput;
	};
	'suppliers.get': {
		/** Supplier number of supplier to show */
		SupplierNumber: string;
	};
	'suppliers.list': {
		/** filter on supplier number */
		suppliernumber?: string;
		/** filter on name */
		name?: string;
		/** filter on organisation number */
		organisationnumber?: string;
		/** filter on phone */
		phone?: string;
		/** filter on zip code */
		zipcode?: string;
		/** filter on city */
		city?: string;
		/** filter on email */
		email?: string;
		/** filter on last modified date */
		lastmodified?: string;
		/** Page number starting at one. */
		page?: number;
		/** Maximum records per page. */
		limit?: number;
	};
	'suppliers.update': {
		/** Supplier number of supplier to update */
		SupplierNumber: string;
		Supplier?: FortnoxFortnoxLfSupplierSinglePayloadItemInput;
	};
	'units.create': {
		Unit: FortnoxFortnoxUnitSinglePayloadItemInput;
	};
	'units.delete': {
		/** identifies the unit */
		Code: string;
	};
	'units.get': {
		/** identifies the unit */
		Code: string;
	};
	'units.list': Record<string, never>;
	'units.update': {
		/** identifies the unit */
		Code: string;
		Unit: FortnoxFortnoxUnitSinglePayloadItemInput;
	};
	'vouchers.create': {
		/** Financial year id, used to determine which financial year the voucher is created in */
		financialyear?: number;
		Voucher?: FortnoxFortnoxBfVoucherSinglePayloadItemInput;
	};
	'vouchers.get': {
		/** Voucher series of vouchers to list */
		VoucherSeries: string;
		/** filter on cost center */
		costcenter?: string;
		/** filter on last modified date */
		lastmodified?: string;
		/** filter on from date */
		fromdate?: string;
		/** filter on to date */
		todate?: string;
		/** filter on financial year */
		financialyear?: number;
		/** Page number starting at one. */
		page?: number;
		/** Maximum records per page. */
		limit?: number;
	};
	'vouchers.list': {
		/** filter on cost center */
		costcenter?: string;
		/** filter on last modified date */
		lastmodified?: string;
		/** filter on from date */
		fromdate?: string;
		/** filter on to date */
		todate?: string;
		/** filter on voucher series */
		voucherseries?: string;
		/** filter on financial year */
		financialyear?: number;
		/** Page number starting at one. */
		page?: number;
		/** Maximum records per page. */
		limit?: number;
	};
};

export type FortnoxOperationOutputs = {
	'accounts.create': FortnoxFortnoxBfAccountSingleItemWrap;
	'accounts.delete': {
		/** Fortnox accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.get': FortnoxFortnoxBfAccountSingleItemWrap;
	'accounts.list': FortnoxFortnoxBfAccountListItemWrap;
	'accounts.update': FortnoxFortnoxBfAccountSingleItemWrap;
	'articles.calculateBundlePrices': {
		BundlePriceCalculation: BundlePriceCalculation;
	};
	'articles.create': FortnoxFortnoxArticleV2SingleItemWrap;
	'articles.delete': {
		/** Fortnox accepted the call; it answered with no body. */
		success: true;
	};
	'articles.get': FortnoxFortnoxArticleV2SingleItemWrap;
	'articles.list': FortnoxFortnoxArticleV2ListItemWrap;
	'articles.update': FortnoxFortnoxArticleV2SingleItemWrap;
	'companyInformation.get': FortnoxFortnoxCompanyInformationSingleItemWrap;
	'costCenters.create': FortnoxFortnoxCostCenterSingleItemWrap;
	'costCenters.delete': {
		/** Fortnox accepted the call; it answered with no body. */
		success: true;
	};
	'costCenters.get': FortnoxFortnoxCostCenterSingleItemWrap;
	'costCenters.list': FortnoxFortnoxCostCenterListItemWrap;
	'costCenters.update': FortnoxFortnoxCostCenterSingleItemWrap;
	'currencies.create': FortnoxFortnoxCurrencySingleItemWrap;
	'currencies.delete': {
		/** Fortnox accepted the call; it answered with no body. */
		success: true;
	};
	'currencies.get': FortnoxFortnoxCurrencySingleItemWrap;
	'currencies.list': FortnoxFortnoxCurrencyListItemWrap;
	'currencies.update': FortnoxFortnoxCurrencySingleItemWrap;
	'customers.create': FortnoxFortnoxKfCustomerSingleItemWrap;
	'customers.delete': {
		/** Fortnox accepted the call; it answered with no body. */
		success: true;
	};
	'customers.get': FortnoxFortnoxKfCustomerSingleItemWrap;
	'customers.list': FortnoxFortnoxKfCustomerListItemWrap;
	'customers.update': FortnoxFortnoxKfCustomerSingleItemWrap;
	'financialYears.create': FortnoxFortnoxBfFinancialYearSingleItemWrap;
	'financialYears.get': FortnoxFortnoxBfFinancialYearSingleItemWrap;
	'financialYears.list': FortnoxFortnoxBfFinancialYearListItemWrap;
	'invoicePayments.bookkeep': FortnoxFortnoxKfInvoicePaymentSingleItemWrap;
	'invoicePayments.create': FortnoxFortnoxKfInvoicePaymentSingleItemWrap;
	'invoicePayments.delete': {
		/** Fortnox accepted the call; it answered with no body. */
		success: true;
	};
	'invoicePayments.get': FortnoxFortnoxKfInvoicePaymentSingleItemWrap;
	'invoicePayments.list': FortnoxFortnoxKfInvoicePaymentListItemWrap;
	'invoicePayments.update': FortnoxFortnoxKfInvoicePaymentSingleItemWrap;
	'invoices.bookkeep': FortnoxFortnoxKfInvoiceV2ResponseWrap;
	'invoices.cancel': FortnoxFortnoxKfInvoiceV2ResponseWrap;
	'invoices.create': FortnoxFortnoxKfInvoiceV2ResponseWrap;
	'invoices.credit': FortnoxFortnoxKfInvoiceV2ResponseWrap;
	'invoices.get': FortnoxFortnoxKfInvoiceV2ResponseWrap;
	'invoices.list': FortnoxFortnoxKfInvoiceV2ListResponseWrap;
	'invoices.markSent': FortnoxFortnoxKfInvoiceV2ResponseWrap;
	'invoices.markWarehouseReady': FortnoxFortnoxKfInvoiceV2ResponseWrap;
	'invoices.sendElectronic': FortnoxFortnoxKfInvoiceV2ResponseWrap;
	'invoices.sendEmail': FortnoxFortnoxKfInvoiceV2ResponseWrap;
	'invoices.update': FortnoxFortnoxKfInvoiceV2ResponseWrap;
	'offers.cancel': FortnoxFortnoxOfferOfferV2ResponseWrap;
	'offers.create': FortnoxFortnoxOfferOfferV2ResponseWrap;
	'offers.createInvoice': FortnoxFortnoxOfferOfferV2ResponseWrap;
	'offers.createOrder': FortnoxFortnoxOfferOfferV2ResponseWrap;
	'offers.get': FortnoxFortnoxOfferOfferV2ResponseWrap;
	'offers.list': FortnoxFortnoxOfferOfferV2ListResponseWrap;
	'offers.markSent': FortnoxFortnoxOfferOfferV2ResponseWrap;
	'offers.sendEmail': FortnoxFortnoxOfferOfferV2ResponseWrap;
	'offers.update': FortnoxFortnoxOfferOfferV2ResponseWrap;
	'orders.cancel': FortnoxFortnoxOrderOrderV2ResponseWrap;
	'orders.create': FortnoxFortnoxOrderOrderV2ResponseWrap;
	'orders.createInvoice': FortnoxFortnoxOrderOrderV2ResponseWrap;
	'orders.get': FortnoxFortnoxOrderOrderV2ResponseWrap;
	'orders.list': FortnoxFortnoxOrderOrderV2ListResponseWrap;
	'orders.markSent': FortnoxFortnoxOrderOrderV2ResponseWrap;
	'orders.sendEmail': FortnoxFortnoxOrderOrderV2ResponseWrap;
	'orders.update': FortnoxFortnoxOrderOrderV2ResponseWrap;
	'projects.create': FortnoxFortnoxProjectProjectSingleItemWrap;
	'projects.delete': {
		/** Fortnox accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': FortnoxFortnoxProjectProjectSingleItemWrap;
	'projects.list': FortnoxFortnoxProjectProjectListItemWrap;
	'projects.update': FortnoxFortnoxProjectProjectSingleItemWrap;
	'supplierInvoicePayments.bookkeep': FortnoxFortnoxLfSupplierInvoicePaymentSingleItemWrap;
	'supplierInvoicePayments.create': FortnoxFortnoxLfSupplierInvoicePaymentSingleItemWrap;
	'supplierInvoicePayments.delete': {
		/** Fortnox accepted the call; it answered with no body. */
		success: true;
	};
	'supplierInvoicePayments.get': FortnoxFortnoxLfSupplierInvoicePaymentSingleItemWrap;
	'supplierInvoicePayments.list': FortnoxFortnoxLfSupplierInvoicePaymentListItemWrap;
	'supplierInvoicePayments.update': FortnoxFortnoxLfSupplierInvoicePaymentSingleItemWrap;
	'supplierInvoices.addComment': FortnoxFortnoxLfSupplierInvoiceCommentLogSingleItemWrap;
	'supplierInvoices.approveBookkeeping': FortnoxFortnoxLfSupplierInvoiceSingleItemWrap;
	'supplierInvoices.approvePayment': FortnoxFortnoxLfSupplierInvoiceSingleItemWrap;
	'supplierInvoices.bookkeep': FortnoxFortnoxLfSupplierInvoiceSingleItemWrap;
	'supplierInvoices.cancel': FortnoxFortnoxLfSupplierInvoiceSingleItemWrap;
	'supplierInvoices.create': FortnoxFortnoxLfSupplierInvoiceSingleItemWrap;
	'supplierInvoices.credit': FortnoxFortnoxLfSupplierInvoiceSingleItemWrap;
	'supplierInvoices.deleteComment': {
		/** Fortnox accepted the call; it answered with no body. */
		success: true;
	};
	'supplierInvoices.get': FortnoxFortnoxLfSupplierInvoiceSingleItemWrap;
	'supplierInvoices.list': FortnoxFortnoxLfSupplierInvoiceListItemWrap;
	'supplierInvoices.listComments': FortnoxFortnoxLfSupplierInvoiceCommentLogListItemWrap;
	'supplierInvoices.update': FortnoxFortnoxLfSupplierInvoiceSingleItemWrap;
	'suppliers.create': FortnoxFortnoxLfSupplierSingleItemWrap;
	'suppliers.get': FortnoxFortnoxLfSupplierSingleItemWrap;
	'suppliers.list': FortnoxFortnoxLfSupplierListItemWrap;
	'suppliers.update': FortnoxFortnoxLfSupplierSingleItemWrap;
	'units.create': FortnoxFortnoxUnitSingleItemWrap;
	'units.delete': {
		/** Fortnox accepted the call; it answered with no body. */
		success: true;
	};
	'units.get': FortnoxFortnoxUnitSingleItemWrap;
	'units.list': FortnoxFortnoxUnitListItemWrap;
	'units.update': FortnoxFortnoxUnitSingleItemWrap;
	'vouchers.create': FortnoxFortnoxBfVoucherSingleItemWrap;
	'vouchers.get': FortnoxFortnoxBfVoucherListItemWrap;
	'vouchers.list': FortnoxFortnoxBfVoucherListItemWrap;
};
