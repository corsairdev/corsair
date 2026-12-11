// Generated from MYOB Business references (https://developer.myob.com/apis/business/v2/,
// fetched 2026-12-11); myob-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type MyobJsonValue =
	| null
	| boolean
	| number
	| string
	| MyobJsonValue[]
	| { [key: string]: MyobJsonValue | undefined };

export const MYOB_OPERATION_IDS = [
	'accounts.create',
	'accounts.delete',
	'accounts.get',
	'accounts.list',
	'accounts.update',
	'companyFiles.get',
	'companyFiles.list',
	'customers.create',
	'customers.delete',
	'customers.get',
	'customers.list',
	'customers.update',
	'itemBills.create',
	'itemBills.delete',
	'itemBills.get',
	'itemBills.list',
	'itemBills.update',
	'itemInvoices.create',
	'itemInvoices.delete',
	'itemInvoices.get',
	'itemInvoices.list',
	'itemInvoices.update',
	'items.create',
	'items.delete',
	'items.get',
	'items.list',
	'items.update',
	'serviceBills.create',
	'serviceBills.delete',
	'serviceBills.get',
	'serviceBills.list',
	'serviceBills.update',
	'serviceInvoices.create',
	'serviceInvoices.delete',
	'serviceInvoices.get',
	'serviceInvoices.list',
	'serviceInvoices.update',
	'suppliers.create',
	'suppliers.delete',
	'suppliers.get',
	'suppliers.list',
	'suppliers.update',
	'taxCodes.create',
	'taxCodes.delete',
	'taxCodes.get',
	'taxCodes.list',
	'taxCodes.update',
] as const;

export type MyobOperationId = (typeof MYOB_OPERATION_IDS)[number];

export type MyobOperationInputs = {
	'accounts.create': {
		companyId: string;
		Created?: string | null;
		ETag?: string;
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
		CurrencyExchangeRate?: number | null;
		DisplayID?: string;
		Name: string;
		Classification:
			| 'Asset'
			| 'Liability'
			| 'Equity'
			| 'Income'
			| 'CostOfSales'
			| 'Expense'
			| 'OtherIncome'
			| 'OtherExpense';
		Number: number;
		Description?: string;
		ParentAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		IsActive?: boolean;
		TaxCode?: {
			UID: string;
			Code?: string;
		};
		Type:
			| 'Bank'
			| 'AccountReceivable'
			| 'OtherCurrentAsset'
			| 'FixedAsset'
			| 'OtherAsset'
			| 'CreditCard'
			| 'AccountsPayable'
			| 'OtherCurrentLiability'
			| 'LongTermLiability'
			| 'OtherLiability'
			| 'Equity'
			| 'Income'
			| 'CostOfSales'
			| 'Expense'
			| 'OtherIncome'
			| 'OtherExpense';
		OpeningBalance?: number;
		IsHeader?: boolean;
	};
	'accounts.delete': {
		companyId: string;
		recordId: string;
	};
	'accounts.get': {
		companyId: string;
		recordId: string;
	};
	'accounts.list': {
		companyId: string;
		top?: number;
		skip?: number;
	};
	'accounts.update': {
		companyId: string;
		recordId: string;
		RowVersion: string;
		Created?: string | null;
		ETag?: string;
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
		CurrencyExchangeRate?: number | null;
		DisplayID?: string;
		Name?: string;
		Classification?:
			| 'Asset'
			| 'Liability'
			| 'Equity'
			| 'Income'
			| 'CostOfSales'
			| 'Expense'
			| 'OtherIncome'
			| 'OtherExpense';
		Number?: number;
		Description?: string;
		ParentAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		IsActive?: boolean;
		TaxCode?: {
			UID: string;
			Code?: string;
		};
		Type?:
			| 'Bank'
			| 'AccountReceivable'
			| 'OtherCurrentAsset'
			| 'FixedAsset'
			| 'OtherAsset'
			| 'CreditCard'
			| 'AccountsPayable'
			| 'OtherCurrentLiability'
			| 'LongTermLiability'
			| 'OtherLiability'
			| 'Equity'
			| 'Income'
			| 'CostOfSales'
			| 'Expense'
			| 'OtherIncome'
			| 'OtherExpense';
		OpeningBalance?: number;
		IsHeader?: boolean;
		LastReconciledDate?: MyobJsonValue;
	};
	'companyFiles.get': {
		companyId: string;
	};
	'companyFiles.list': Record<string, never>;
	'customers.create': {
		companyId: string;
		Created?: string | null;
		ETag?: string;
		CompanyName?: string;
		LastName?: string;
		FirstName?: string;
		IsIndividual: boolean;
		DisplayID?: string;
		IsActive?: boolean;
		Notes?: string;
		Tags?: string;
		Addresses?: Array<{
			Location?: number;
			Street?: string;
			City?: string;
			State?: string;
			PostCode?: string;
			Country?: string;
			Phone1?: string;
			Phone2?: string;
			Phone3?: string;
			Fax?: string;
			Email?: string;
			Website?: string;
			ContactName?: string;
			Salutation?: string;
		}>;
		Identifiers?: Array<{
			Label?: string;
			Value?: string;
		}>;
		CustomList1?: {
			Label?: string;
			Value?: string;
		};
		CustomList2?: {
			Label?: string;
			Value?: string;
		};
		CustomList3?: {
			Label?: string;
			Value?: string;
		};
		CustomField1?: {
			Label?: string;
			Value?: string;
		};
		CustomField2?: {
			Label?: string;
			Value?: string;
		};
		CustomField3?: {
			Label?: string;
			Value?: string;
		};
		Type?: 'Customer' | 'Supplier' | 'Employee' | 'Personal' | null;
		SellingDetails?: {
			SaleLayout?:
				| 'NoDefault'
				| 'Service'
				| 'Item'
				| 'Professional'
				| 'TimeBilling'
				| 'Miscellaneous'
				| 'PreConversion';
			InvoiceDelivery?: 'Nothing' | 'Print' | 'Email' | 'PrintAndEmail' | null;
			PrintedForm?: string;
			ItemPriceLevel?: string;
			IncomeAccount?: {
				UID: string;
				Name?: string;
				DisplayID?: string;
			};
			ReceiptMemo?: string;
			SalesPerson?: {
				UID: string;
				Name?: string;
				DisplayID?: string;
			};
			SaleComment?: string;
			ShippingMethod?: string;
			HourlyBillingRate?: number;
			ABN?: string;
			ABNBranch?: string;
			TaxCode?: {
				UID: string;
				Code?: string;
			};
			FreightTaxCode?: {
				UID: string;
				Code?: string;
			};
			UseCustomerTaxCode?: boolean;
			Terms?: {
				PaymentIsDue?:
					| 'CashOnDelivery'
					| 'Prepaid'
					| 'InAGivenNumberOfDays'
					| 'OnADayOfTheMonth'
					| 'NumberOfDaysAfterEOM'
					| 'DayOfMonthAfterEOM';
				DiscountDate?: number;
				BalanceDueDate?: number;
				DiscountForEarlyPayment?: number;
				MonthlyChargeForLatePayment?: number;
				VolumeDiscount?: number;
			};
			Credit?: {
				Limit?: number;
				Available?: number;
				PastDue?: number;
				OnHold?: boolean;
			};
			TaxIdNumber?: string;
			Memo?: string;
		};
		PaymentDetails?: {
			Method?: string;
			NameOnCard?: string;
			BankAccountName?: string;
			Notes?: string;
		};
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
	};
	'customers.delete': {
		companyId: string;
		recordId: string;
	};
	'customers.get': {
		companyId: string;
		recordId: string;
	};
	'customers.list': {
		companyId: string;
		top?: number;
		skip?: number;
	};
	'customers.update': {
		companyId: string;
		recordId: string;
		RowVersion: string;
		Created?: string | null;
		ETag?: string;
		CompanyName?: string;
		LastName?: string;
		FirstName?: string;
		IsIndividual?: boolean;
		DisplayID?: string;
		IsActive?: boolean;
		Notes?: string;
		Tags?: string;
		Addresses?: Array<{
			Location?: number;
			Street?: string;
			City?: string;
			State?: string;
			PostCode?: string;
			Country?: string;
			Phone1?: string;
			Phone2?: string;
			Phone3?: string;
			Fax?: string;
			Email?: string;
			Website?: string;
			ContactName?: string;
			Salutation?: string;
		}>;
		Identifiers?: Array<{
			Label?: string;
			Value?: string;
		}>;
		CustomList1?: {
			Label?: string;
			Value?: string;
		};
		CustomList2?: {
			Label?: string;
			Value?: string;
		};
		CustomList3?: {
			Label?: string;
			Value?: string;
		};
		CustomField1?: {
			Label?: string;
			Value?: string;
		};
		CustomField2?: {
			Label?: string;
			Value?: string;
		};
		CustomField3?: {
			Label?: string;
			Value?: string;
		};
		Type?: 'Customer' | 'Supplier' | 'Employee' | 'Personal' | null;
		SellingDetails?: {
			SaleLayout?:
				| 'NoDefault'
				| 'Service'
				| 'Item'
				| 'Professional'
				| 'TimeBilling'
				| 'Miscellaneous'
				| 'PreConversion';
			InvoiceDelivery?: 'Nothing' | 'Print' | 'Email' | 'PrintAndEmail' | null;
			PrintedForm?: string;
			ItemPriceLevel?: string;
			IncomeAccount?: {
				UID: string;
				Name?: string;
				DisplayID?: string;
			};
			ReceiptMemo?: string;
			SalesPerson?: {
				UID: string;
				Name?: string;
				DisplayID?: string;
			};
			SaleComment?: string;
			ShippingMethod?: string;
			HourlyBillingRate?: number;
			ABN?: string;
			ABNBranch?: string;
			TaxCode?: {
				UID: string;
				Code?: string;
			};
			FreightTaxCode?: {
				UID: string;
				Code?: string;
			};
			UseCustomerTaxCode?: boolean;
			Terms?: {
				PaymentIsDue?:
					| 'CashOnDelivery'
					| 'Prepaid'
					| 'InAGivenNumberOfDays'
					| 'OnADayOfTheMonth'
					| 'NumberOfDaysAfterEOM'
					| 'DayOfMonthAfterEOM';
				DiscountDate?: number;
				BalanceDueDate?: number;
				DiscountForEarlyPayment?: number;
				MonthlyChargeForLatePayment?: number;
				VolumeDiscount?: number;
			};
			Credit?: {
				Limit?: number;
				Available?: number;
				PastDue?: number;
				OnHold?: boolean;
			};
			TaxIdNumber?: string;
			Memo?: string;
		};
		PaymentDetails?: {
			Method?: string;
			NameOnCard?: string;
			BankAccountName?: string;
			Notes?: string;
		};
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
	};
	'itemBills.create': {
		companyId: string;
		Created?: string | null;
		ETag?: string;
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
		CurrencyExchangeRate?: number | null;
		Number?: string;
		Date: string;
		SupplierInvoiceNumber?: string;
		Supplier: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		ShipToAddress?: string;
		Terms?: {
			PaymentIsDue?:
				| 'CashOnDelivery'
				| 'Prepaid'
				| 'InAGivenNumberOfDays'
				| 'OnADayOfTheMonth'
				| 'NumberOfDaysAfterEOM'
				| 'DayOfMonthAfterEOM';
			DiscountDate?: number;
			BalanceDueDate?: number;
			DiscountForEarlyPayment?: number;
			MonthlyChargeForLatePayment?: number;
			DiscountExpiryDate?: string | null;
			Discount?: number | null;
			DiscountForeign?: number | null;
			DueDate?: string | null;
			FinanceCharge?: number | null;
			FinanceChargeForeign?: number | null;
		};
		IsTaxInclusive?: boolean;
		IsReportable?: boolean | null;
		SubtotalForeign?: number | null;
		TotalTaxForeign?: number | null;
		TotalAmount?: number;
		TotalAmountForeign?: number | null;
		Comment?: string;
		ShippingMethod?: string;
		PromisedDate?: string | null;
		JournalMemo?: string;
		BillDeliveryStatus?: 'Nothing' | 'Print' | 'Email' | 'PrintAndEmail';
		AppliedToDateForeign?: number | null;
		BalanceDueAmountForeign?: number | null;
		Status?: 'Unknown' | 'Open' | 'Closed' | 'Debit';
		BillType?:
			| 'Service'
			| 'Item'
			| 'Professional'
			| 'Miscellaneous'
			| 'PreConversion';
		Category?: {
			UID: string;
			DisplayID?: string;
			Name?: string;
		};
		Freight?: number | null;
		FreightForeign?: number | null;
		FreightTaxCode?: {
			UID: string;
			Code?: string;
		};
		Order?: MyobJsonValue;
		Lines: Array<{
			Type?: string;
			Description?: string;
			BillQuantity?: number;
			ReceivedQuantity?: number;
			BackorderQuantity?: number;
			Total?: number;
			UnitPrice?: number;
			Job?: MyobJsonValue;
			DiscountPercent?: number;
			TaxCode?: {
				UID?: string;
			};
			Item?: {
				UID?: string;
			};
		}>;
	};
	'itemBills.delete': {
		companyId: string;
		recordId: string;
	};
	'itemBills.get': {
		companyId: string;
		recordId: string;
	};
	'itemBills.list': {
		companyId: string;
		top?: number;
		skip?: number;
	};
	'itemBills.update': {
		companyId: string;
		recordId: string;
		RowVersion: string;
		Created?: string | null;
		ETag?: string;
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
		CurrencyExchangeRate?: number | null;
		Number?: string;
		Date?: string;
		SupplierInvoiceNumber?: string;
		Supplier?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		ShipToAddress?: string;
		Terms?: {
			PaymentIsDue?:
				| 'CashOnDelivery'
				| 'Prepaid'
				| 'InAGivenNumberOfDays'
				| 'OnADayOfTheMonth'
				| 'NumberOfDaysAfterEOM'
				| 'DayOfMonthAfterEOM';
			DiscountDate?: number;
			BalanceDueDate?: number;
			DiscountForEarlyPayment?: number;
			MonthlyChargeForLatePayment?: number;
			DiscountExpiryDate?: string | null;
			Discount?: number | null;
			DiscountForeign?: number | null;
			DueDate?: string | null;
			FinanceCharge?: number | null;
			FinanceChargeForeign?: number | null;
		};
		IsTaxInclusive?: boolean;
		IsReportable?: boolean | null;
		SubtotalForeign?: number | null;
		TotalTaxForeign?: number | null;
		TotalAmount?: number;
		TotalAmountForeign?: number | null;
		Comment?: string;
		ShippingMethod?: string;
		PromisedDate?: string | null;
		JournalMemo?: string;
		BillDeliveryStatus?: 'Nothing' | 'Print' | 'Email' | 'PrintAndEmail';
		AppliedToDateForeign?: number | null;
		BalanceDueAmountForeign?: number | null;
		Status?: 'Unknown' | 'Open' | 'Closed' | 'Debit';
		BillType?:
			| 'Service'
			| 'Item'
			| 'Professional'
			| 'Miscellaneous'
			| 'PreConversion';
		Category?: {
			UID: string;
			DisplayID?: string;
			Name?: string;
		};
		Freight?: number | null;
		FreightForeign?: number | null;
		FreightTaxCode?: {
			UID: string;
			Code?: string;
		};
		Order?: MyobJsonValue;
		Lines?: Array<{
			RowID?: number;
			Type?: string;
			Description?: string;
			BillQuantity?: number;
			ReceivedQuantity?: number;
			BackorderQuantity?: number;
			Total?: number;
			UnitPrice?: number;
			Job?: MyobJsonValue;
			DiscountPercent?: number;
			TaxCode?: {
				UID?: string;
			};
			Item?: {
				UID?: string;
			};
			RowVersion?: string;
		}>;
	};
	'itemInvoices.create': {
		companyId: string;
		Created?: string | null;
		ETag?: string;
		Number?: string;
		Date: string;
		CustomerPurchaseOrderNumber?: string;
		Customer: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		PromisedDate?: string | null;
		BalanceDueAmountForeign?: number | null;
		Status?: 'Unknown' | 'Open' | 'Closed' | 'Credit';
		InvoiceType?:
			| 'NoDefault'
			| 'Service'
			| 'Item'
			| 'Professional'
			| 'TimeBilling'
			| 'Miscellaneous'
			| 'PreConversion'
			| null;
		ShipToAddress?: string;
		Terms?: {
			PaymentIsDue?:
				| 'CashOnDelivery'
				| 'Prepaid'
				| 'InAGivenNumberOfDays'
				| 'OnADayOfTheMonth'
				| 'NumberOfDaysAfterEOM'
				| 'DayOfMonthAfterEOM';
			DiscountDate?: number;
			BalanceDueDate?: number;
			DiscountForEarlyPayment?: number;
			MonthlyChargeForLatePayment?: number;
			DiscountExpiryDate?: string | null;
			Discount?: number | null;
			DiscountForeign?: number | null;
			DueDate?: string | null;
			FinanceCharge?: number | null;
			FinanceChargeForeign?: number | null;
		};
		IsTaxInclusive?: boolean;
		SubtotalForeign?: number | null;
		Freight?: number;
		FreightForeign?: number | null;
		FreightTaxCode?: {
			UID: string;
			Code?: string;
		};
		TotalTaxForeign?: number | null;
		TotalAmount?: number;
		TotalAmountForeign?: number | null;
		Category?: {
			UID: string;
			DisplayID?: string;
			Name?: string;
		};
		Salesperson?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		Comment?: string;
		ShippingMethod?: string;
		JournalMemo?: string;
		ReferralSource?: string;
		InvoiceDeliveryStatus?: 'Nothing' | 'Print' | 'Email' | 'PrintAndEmail';
		Order?: {
			UID: string;
			Number?: string;
		};
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
		CurrencyExchangeRate?: number | null;
		CanApplySurcharge?: boolean;
		CanApplyBPay?: boolean | null;
		OnlinePaymentMethod?: string;
		Lines: Array<{
			RowID?: number;
			Type?: 'Transaction' | 'Header' | 'SubTotal';
			Description?: string;
			Total?: number;
			TotalForeign?: number | null;
			Job?: {
				UID: string;
				Number?: string;
				Name?: string;
			};
			TaxCode?: {
				UID: string;
				Code?: string;
			};
			RowVersion?: string;
			ShipQuantity?: number;
			UnitPrice?: number;
			UnitPriceForeign?: number | null;
			DiscountPercent?: number;
			Item?: {
				UID: string;
				Number?: string;
				Name?: string;
			};
			Location?: {
				UID: string;
				Identifier?: string;
				Name?: string;
			};
			UnitOfMeasure?: string;
			UnitCount?: number | null;
			Account?: {
				UID: string;
				Name?: string;
				DisplayID?: string;
			};
		}>;
	};
	'itemInvoices.delete': {
		companyId: string;
		recordId: string;
	};
	'itemInvoices.get': {
		companyId: string;
		recordId: string;
	};
	'itemInvoices.list': {
		companyId: string;
		top?: number;
		skip?: number;
	};
	'itemInvoices.update': {
		companyId: string;
		recordId: string;
		RowVersion: string;
		Created?: string | null;
		ETag?: string;
		Number?: string;
		Date?: string;
		CustomerPurchaseOrderNumber?: string;
		Customer?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		PromisedDate?: string | null;
		BalanceDueAmountForeign?: number | null;
		Status?: 'Unknown' | 'Open' | 'Closed' | 'Credit';
		InvoiceType?:
			| 'NoDefault'
			| 'Service'
			| 'Item'
			| 'Professional'
			| 'TimeBilling'
			| 'Miscellaneous'
			| 'PreConversion'
			| null;
		ShipToAddress?: string;
		Terms?: {
			PaymentIsDue?:
				| 'CashOnDelivery'
				| 'Prepaid'
				| 'InAGivenNumberOfDays'
				| 'OnADayOfTheMonth'
				| 'NumberOfDaysAfterEOM'
				| 'DayOfMonthAfterEOM';
			DiscountDate?: number;
			BalanceDueDate?: number;
			DiscountForEarlyPayment?: number;
			MonthlyChargeForLatePayment?: number;
			DiscountExpiryDate?: string | null;
			Discount?: number | null;
			DiscountForeign?: number | null;
			DueDate?: string | null;
			FinanceCharge?: number | null;
			FinanceChargeForeign?: number | null;
		};
		IsTaxInclusive?: boolean;
		SubtotalForeign?: number | null;
		Freight?: number;
		FreightForeign?: number | null;
		FreightTaxCode?: {
			UID: string;
			Code?: string;
		};
		TotalTaxForeign?: number | null;
		TotalAmount?: number;
		TotalAmountForeign?: number | null;
		Category?: {
			UID: string;
			DisplayID?: string;
			Name?: string;
		};
		Salesperson?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		Comment?: string;
		ShippingMethod?: string;
		JournalMemo?: string;
		ReferralSource?: string;
		InvoiceDeliveryStatus?: 'Nothing' | 'Print' | 'Email' | 'PrintAndEmail';
		Order?: {
			UID: string;
			Number?: string;
		};
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
		CurrencyExchangeRate?: number | null;
		CanApplySurcharge?: boolean;
		CanApplyBPay?: boolean | null;
		OnlinePaymentMethod?: string;
		Lines?: Array<{
			RowID?: number;
			Type?: 'Transaction' | 'Header' | 'SubTotal';
			Description?: string;
			Total?: number;
			TotalForeign?: number | null;
			Job?: {
				UID: string;
				Number?: string;
				Name?: string;
			};
			TaxCode?: {
				UID: string;
				Code?: string;
			};
			RowVersion?: string;
			ShipQuantity?: number;
			UnitPrice?: number;
			UnitPriceForeign?: number | null;
			DiscountPercent?: number;
			Item?: {
				UID: string;
				Number?: string;
				Name?: string;
			};
			Location?: {
				UID: string;
				Identifier?: string;
				Name?: string;
			};
			UnitOfMeasure?: string;
			UnitCount?: number | null;
			Account?: {
				UID: string;
				Name?: string;
				DisplayID?: string;
			};
		}>;
	};
	'items.create': {
		companyId: string;
		Created?: string | null;
		ETag?: string;
		Number: string;
		Name: string;
		IsActive?: boolean;
		Description?: string;
		UseDescription?: boolean;
		CustomList1?: {
			Label?: string;
			Value?: string;
		};
		CustomList2?: {
			Label?: string;
			Value?: string;
		};
		CustomList3?: {
			Label?: string;
			Value?: string;
		};
		CustomField1?: {
			Label?: string;
			Value?: string;
		};
		CustomField2?: {
			Label?: string;
			Value?: string;
		};
		CustomField3?: {
			Label?: string;
			Value?: string;
		};
		BaseSellingPrice?: number;
		IsBought?: boolean;
		IsSold?: boolean;
		IsInventoried?: boolean;
		ExpenseAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		CostOfSalesAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		IncomeAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		AssetAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		BuyingDetails?: {
			TaxCode?: {
				UID?: string;
			};
		};
		SellingDetails?: {
			TaxCode?: {
				UID?: string;
			};
		};
		LocationDetails?: Array<MyobJsonValue>;
		DefaultSellLocation?: {
			UID: string;
			Identifier?: string;
			Name?: string;
		};
		DefaultReceiveLocation?: {
			UID: string;
			Identifier?: string;
			Name?: string;
		};
		BillOfMaterials?: MyobJsonValue;
		Location?: {
			UID: string;
			Identifier?: string;
			Name?: string;
		};
		LastPurchasePrice?: number;
		StandardCost?: number;
		StandardCostTaxInclusive?: boolean | null;
		BuyingUnitOfMeasure?: string;
		ItemsPerBuyingUnit?: number | null;
		TaxCode?: {
			UID: string;
			Code?: string;
		};
		RestockingInformation?: MyobJsonValue;
		MinimumLevelForRestockingAlert?: number | null;
		Supplier?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		SupplierItemNumber?: string;
		DefaultOrderQuantity?: number;
		SellingUnitOfMeasure?: string;
		ItemsPerSellingUnit?: number | null;
		IsTaxInclusive?: boolean;
		CalculateSalesTaxOn?:
			| 'ActualSellingPrice'
			| 'BaseSellingPrice'
			| 'LevelA'
			| 'LevelB'
			| 'LevelC'
			| 'LevelD'
			| 'LevelE'
			| 'LevelF'
			| null;
		PriceMatrixURI?: string;
		Quantity?: number;
		Item?: {
			UID: string;
			Number?: string;
			Name?: string;
		};
		Items?: Array<MyobJsonValue>;
	};
	'items.delete': {
		companyId: string;
		recordId: string;
	};
	'items.get': {
		companyId: string;
		recordId: string;
	};
	'items.list': {
		companyId: string;
		top?: number;
		skip?: number;
	};
	'items.update': {
		companyId: string;
		recordId: string;
		RowVersion: string;
		Created?: string | null;
		ETag?: string;
		Number?: string;
		Name?: string;
		IsActive?: boolean;
		Description?: string;
		UseDescription?: boolean;
		CustomList1?: {
			Label?: string;
			Value?: string;
		};
		CustomList2?: {
			Label?: string;
			Value?: string;
		};
		CustomList3?: {
			Label?: string;
			Value?: string;
		};
		CustomField1?: {
			Label?: string;
			Value?: string;
		};
		CustomField2?: {
			Label?: string;
			Value?: string;
		};
		CustomField3?: {
			Label?: string;
			Value?: string;
		};
		BaseSellingPrice?: number;
		IsBought?: boolean;
		IsSold?: boolean;
		IsInventoried?: boolean;
		ExpenseAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		CostOfSalesAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		IncomeAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		AssetAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		BuyingDetails?: MyobJsonValue;
		SellingDetails?: MyobJsonValue;
		LocationDetails?: Array<MyobJsonValue>;
		DefaultSellLocation?: {
			UID: string;
			Identifier?: string;
			Name?: string;
		};
		DefaultReceiveLocation?: {
			UID: string;
			Identifier?: string;
			Name?: string;
		};
		BillOfMaterials?: MyobJsonValue;
		Location?: {
			UID: string;
			Identifier?: string;
			Name?: string;
		};
		LastPurchasePrice?: number;
		StandardCost?: number;
		StandardCostTaxInclusive?: boolean | null;
		BuyingUnitOfMeasure?: string;
		ItemsPerBuyingUnit?: number | null;
		TaxCode?: {
			UID: string;
			Code?: string;
		};
		RestockingInformation?: MyobJsonValue;
		MinimumLevelForRestockingAlert?: number | null;
		Supplier?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		SupplierItemNumber?: string;
		DefaultOrderQuantity?: number;
		SellingUnitOfMeasure?: string;
		ItemsPerSellingUnit?: number | null;
		IsTaxInclusive?: boolean;
		CalculateSalesTaxOn?:
			| 'ActualSellingPrice'
			| 'BaseSellingPrice'
			| 'LevelA'
			| 'LevelB'
			| 'LevelC'
			| 'LevelD'
			| 'LevelE'
			| 'LevelF'
			| null;
		PriceMatrixURI?: string;
		Quantity?: number;
		Item?: {
			UID: string;
			Number?: string;
			Name?: string;
		};
		Items?: Array<MyobJsonValue>;
	};
	'serviceBills.create': {
		companyId: string;
		Created?: string | null;
		ETag?: string;
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
		CurrencyExchangeRate?: number | null;
		Number?: string;
		Date: string;
		SupplierInvoiceNumber?: string;
		Supplier: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		ShipToAddress?: string;
		Terms?: {
			PaymentIsDue?:
				| 'CashOnDelivery'
				| 'Prepaid'
				| 'InAGivenNumberOfDays'
				| 'OnADayOfTheMonth'
				| 'NumberOfDaysAfterEOM'
				| 'DayOfMonthAfterEOM';
			DiscountDate?: number;
			BalanceDueDate?: number;
			DiscountForEarlyPayment?: number;
			MonthlyChargeForLatePayment?: number;
			DiscountExpiryDate?: string | null;
			Discount?: number | null;
			DiscountForeign?: number | null;
			DueDate?: string | null;
			FinanceCharge?: number | null;
			FinanceChargeForeign?: number | null;
		};
		IsTaxInclusive?: boolean;
		IsReportable?: boolean | null;
		SubtotalForeign?: number | null;
		TotalTaxForeign?: number | null;
		TotalAmount?: number;
		TotalAmountForeign?: number | null;
		Comment?: string;
		ShippingMethod?: string;
		PromisedDate?: string | null;
		JournalMemo?: string;
		BillDeliveryStatus?: 'Nothing' | 'Print' | 'Email' | 'PrintAndEmail';
		AppliedToDateForeign?: number | null;
		BalanceDueAmountForeign?: number | null;
		Status?: 'Unknown' | 'Open' | 'Closed' | 'Debit';
		BillType?:
			| 'Service'
			| 'Item'
			| 'Professional'
			| 'Miscellaneous'
			| 'PreConversion';
		Category?: {
			UID: string;
			DisplayID?: string;
			Name?: string;
		};
		Freight?: number | null;
		FreightForeign?: number | null;
		FreightTaxCode?: {
			UID: string;
			Code?: string;
		};
		Order?: MyobJsonValue;
		Lines: Array<{
			Type?: string;
			Description?: string;
			Account?: {
				UID?: string;
			};
			Total?: number;
			Job?: MyobJsonValue;
			TaxCode?: {
				UID?: string;
			};
		}>;
	};
	'serviceBills.delete': {
		companyId: string;
		recordId: string;
	};
	'serviceBills.get': {
		companyId: string;
		recordId: string;
	};
	'serviceBills.list': {
		companyId: string;
		top?: number;
		skip?: number;
	};
	'serviceBills.update': {
		companyId: string;
		recordId: string;
		RowVersion: string;
		Created?: string | null;
		ETag?: string;
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
		CurrencyExchangeRate?: number | null;
		Number?: string;
		Date?: string;
		SupplierInvoiceNumber?: string;
		Supplier?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		ShipToAddress?: string;
		Terms?: {
			PaymentIsDue?:
				| 'CashOnDelivery'
				| 'Prepaid'
				| 'InAGivenNumberOfDays'
				| 'OnADayOfTheMonth'
				| 'NumberOfDaysAfterEOM'
				| 'DayOfMonthAfterEOM';
			DiscountDate?: number;
			BalanceDueDate?: number;
			DiscountForEarlyPayment?: number;
			MonthlyChargeForLatePayment?: number;
			DiscountExpiryDate?: string | null;
			Discount?: number | null;
			DiscountForeign?: number | null;
			DueDate?: string | null;
			FinanceCharge?: number | null;
			FinanceChargeForeign?: number | null;
		};
		IsTaxInclusive?: boolean;
		IsReportable?: boolean | null;
		SubtotalForeign?: number | null;
		TotalTaxForeign?: number | null;
		TotalAmount?: number;
		TotalAmountForeign?: number | null;
		Comment?: string;
		ShippingMethod?: string;
		PromisedDate?: string | null;
		JournalMemo?: string;
		BillDeliveryStatus?: 'Nothing' | 'Print' | 'Email' | 'PrintAndEmail';
		AppliedToDateForeign?: number | null;
		BalanceDueAmountForeign?: number | null;
		Status?: 'Unknown' | 'Open' | 'Closed' | 'Debit';
		BillType?:
			| 'Service'
			| 'Item'
			| 'Professional'
			| 'Miscellaneous'
			| 'PreConversion';
		Category?: {
			UID: string;
			DisplayID?: string;
			Name?: string;
		};
		Freight?: number | null;
		FreightForeign?: number | null;
		FreightTaxCode?: {
			UID: string;
			Code?: string;
		};
		Order?: MyobJsonValue;
		Lines?: Array<{
			RowID?: number;
			Type?: string;
			Description?: string;
			Account?: {
				UID?: string;
			};
			Total?: number;
			Job?: MyobJsonValue;
			TaxCode?: {
				UID?: string;
			};
			RowVersion?: string;
		}>;
	};
	'serviceInvoices.create': {
		companyId: string;
		Created?: string | null;
		ETag?: string;
		Number?: string;
		Date: string;
		CustomerPurchaseOrderNumber?: string;
		Customer: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		PromisedDate?: string | null;
		BalanceDueAmountForeign?: number | null;
		Status?: 'Unknown' | 'Open' | 'Closed' | 'Credit';
		InvoiceType?:
			| 'NoDefault'
			| 'Service'
			| 'Item'
			| 'Professional'
			| 'TimeBilling'
			| 'Miscellaneous'
			| 'PreConversion'
			| null;
		ShipToAddress?: string;
		Terms?: {
			PaymentIsDue?:
				| 'CashOnDelivery'
				| 'Prepaid'
				| 'InAGivenNumberOfDays'
				| 'OnADayOfTheMonth'
				| 'NumberOfDaysAfterEOM'
				| 'DayOfMonthAfterEOM';
			DiscountDate?: number;
			BalanceDueDate?: number;
			DiscountForEarlyPayment?: number;
			MonthlyChargeForLatePayment?: number;
			DiscountExpiryDate?: string | null;
			Discount?: number | null;
			DiscountForeign?: number | null;
			DueDate?: string | null;
			FinanceCharge?: number | null;
			FinanceChargeForeign?: number | null;
		};
		IsTaxInclusive?: boolean;
		SubtotalForeign?: number | null;
		Freight?: number;
		FreightForeign?: number | null;
		FreightTaxCode?: {
			UID: string;
			Code?: string;
		};
		TotalTaxForeign?: number | null;
		TotalAmount?: number;
		TotalAmountForeign?: number | null;
		Category?: {
			UID: string;
			DisplayID?: string;
			Name?: string;
		};
		Salesperson?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		Comment?: string;
		ShippingMethod?: string;
		JournalMemo?: string;
		ReferralSource?: string;
		InvoiceDeliveryStatus?: 'Nothing' | 'Print' | 'Email' | 'PrintAndEmail';
		Order?: {
			UID: string;
			Number?: string;
		};
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
		CurrencyExchangeRate?: number | null;
		CanApplySurcharge?: boolean;
		CanApplyBPay?: boolean | null;
		OnlinePaymentMethod?: string;
		Lines: Array<{
			RowID?: number;
			Type?: 'Transaction' | 'Header' | 'SubTotal';
			Description?: string;
			Total?: number;
			TotalForeign?: number | null;
			Job?: {
				UID: string;
				Number?: string;
				Name?: string;
			};
			TaxCode?: {
				UID: string;
				Code?: string;
			};
			RowVersion?: string;
			Date?: string | null;
			Account?: {
				UID: string;
				Name?: string;
				DisplayID?: string;
			};
			UnitOfMeasure?: string;
			UnitCount?: number | null;
			UnitPrice?: number | null;
			UnitPriceForeign?: number | null;
			DiscountPercent?: number | null;
		}>;
	};
	'serviceInvoices.delete': {
		companyId: string;
		recordId: string;
	};
	'serviceInvoices.get': {
		companyId: string;
		recordId: string;
	};
	'serviceInvoices.list': {
		companyId: string;
		top?: number;
		skip?: number;
	};
	'serviceInvoices.update': {
		companyId: string;
		recordId: string;
		RowVersion: string;
		Created?: string | null;
		ETag?: string;
		Number?: string;
		Date?: string;
		CustomerPurchaseOrderNumber?: string;
		Customer?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		PromisedDate?: string | null;
		BalanceDueAmountForeign?: number | null;
		Status?: 'Unknown' | 'Open' | 'Closed' | 'Credit';
		InvoiceType?:
			| 'NoDefault'
			| 'Service'
			| 'Item'
			| 'Professional'
			| 'TimeBilling'
			| 'Miscellaneous'
			| 'PreConversion'
			| null;
		ShipToAddress?: string;
		Terms?: {
			PaymentIsDue?:
				| 'CashOnDelivery'
				| 'Prepaid'
				| 'InAGivenNumberOfDays'
				| 'OnADayOfTheMonth'
				| 'NumberOfDaysAfterEOM'
				| 'DayOfMonthAfterEOM';
			DiscountDate?: number;
			BalanceDueDate?: number;
			DiscountForEarlyPayment?: number;
			MonthlyChargeForLatePayment?: number;
			DiscountExpiryDate?: string | null;
			Discount?: number | null;
			DiscountForeign?: number | null;
			DueDate?: string | null;
			FinanceCharge?: number | null;
			FinanceChargeForeign?: number | null;
		};
		IsTaxInclusive?: boolean;
		SubtotalForeign?: number | null;
		Freight?: number;
		FreightForeign?: number | null;
		FreightTaxCode?: {
			UID: string;
			Code?: string;
		};
		TotalTaxForeign?: number | null;
		TotalAmount?: number;
		TotalAmountForeign?: number | null;
		Category?: {
			UID: string;
			DisplayID?: string;
			Name?: string;
		};
		Salesperson?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		Comment?: string;
		ShippingMethod?: string;
		JournalMemo?: string;
		ReferralSource?: string;
		InvoiceDeliveryStatus?: 'Nothing' | 'Print' | 'Email' | 'PrintAndEmail';
		Order?: {
			UID: string;
			Number?: string;
		};
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
		CurrencyExchangeRate?: number | null;
		CanApplySurcharge?: boolean;
		CanApplyBPay?: boolean | null;
		OnlinePaymentMethod?: string;
		Lines?: Array<{
			RowID?: number;
			Type?: 'Transaction' | 'Header' | 'SubTotal';
			Description?: string;
			Total?: number;
			TotalForeign?: number | null;
			Job?: {
				UID: string;
				Number?: string;
				Name?: string;
			};
			TaxCode?: {
				UID: string;
				Code?: string;
			};
			RowVersion?: string;
			Date?: string | null;
			Account?: {
				UID: string;
				Name?: string;
				DisplayID?: string;
			};
			UnitOfMeasure?: string;
			UnitCount?: number | null;
			UnitPrice?: number | null;
			UnitPriceForeign?: number | null;
			DiscountPercent?: number | null;
		}>;
	};
	'suppliers.create': {
		companyId: string;
		Created?: string | null;
		ETag?: string;
		CompanyName?: string;
		LastName?: string;
		FirstName?: string;
		IsIndividual: boolean;
		DisplayID?: string;
		IsActive?: boolean;
		Notes?: string;
		Tags?: string;
		Addresses?: Array<{
			Location?: number;
			Street?: string;
			City?: string;
			State?: string;
			PostCode?: string;
			Country?: string;
			Phone1?: string;
			Phone2?: string;
			Phone3?: string;
			Fax?: string;
			Email?: string;
			Website?: string;
			ContactName?: string;
			Salutation?: string;
		}>;
		Identifiers?: Array<{
			Label?: string;
			Value?: string;
		}>;
		CustomList1?: {
			Label?: string;
			Value?: string;
		};
		CustomList2?: {
			Label?: string;
			Value?: string;
		};
		CustomList3?: {
			Label?: string;
			Value?: string;
		};
		CustomField1?: {
			Label?: string;
			Value?: string;
		};
		CustomField2?: {
			Label?: string;
			Value?: string;
		};
		CustomField3?: {
			Label?: string;
			Value?: string;
		};
		Type?: 'Customer' | 'Supplier' | 'Employee' | 'Personal' | null;
		BuyingDetails?: {
			PurchaseLayout?:
				| 'NoDefault'
				| 'Service'
				| 'Item'
				| 'Professional'
				| 'Miscellaneous';
			PrintedForm?: string;
			PurchaseOrderDelivery?:
				| 'Nothing'
				| 'Print'
				| 'Email'
				| 'PrintAndEmail'
				| null;
			ExpenseAccount?: {
				UID: string;
				Name?: string;
				DisplayID?: string;
			};
			PaymentMemo?: string;
			PurchaseComment?: string;
			SupplierBillingRate?: number;
			ShippingMethod?: string;
			IsReportable?: boolean;
			CostPerHour?: number;
			Credit?: {
				Limit?: number;
				Available?: number;
				PastDue?: number;
			};
			ABN?: string;
			ABNBranch?: string;
			TaxIdNumber?: string;
			TaxCode?: {
				UID: string;
				Code?: string;
			};
			FreightTaxCode?: {
				UID: string;
				Code?: string;
			};
			UseSupplierTaxCode?: boolean;
			Terms?: {
				PaymentIsDue?:
					| 'CashOnDelivery'
					| 'Prepaid'
					| 'InAGivenNumberOfDays'
					| 'OnADayOfTheMonth'
					| 'NumberOfDaysAfterEOM'
					| 'DayOfMonthAfterEOM';
				DiscountDate?: number;
				BalanceDueDate?: number;
				DiscountForEarlyPayment?: number;
				VolumeDiscount?: number;
			};
		};
		PaymentDetails?: {
			BankAccountName?: string;
			StatementText?: string;
			StatementCode?: string;
			StatementReference?: string;
			Refund?: {
				PaymentMethod?: string;
				NameOnCard?: string;
				Notes?: string;
			};
		};
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
	};
	'suppliers.delete': {
		companyId: string;
		recordId: string;
	};
	'suppliers.get': {
		companyId: string;
		recordId: string;
	};
	'suppliers.list': {
		companyId: string;
		top?: number;
		skip?: number;
	};
	'suppliers.update': {
		companyId: string;
		recordId: string;
		RowVersion: string;
		Created?: string | null;
		ETag?: string;
		CompanyName?: string;
		LastName?: string;
		FirstName?: string;
		IsIndividual?: boolean;
		DisplayID?: string;
		IsActive?: boolean;
		Notes?: string;
		Tags?: string;
		Addresses?: Array<{
			Location?: number;
			Street?: string;
			City?: string;
			State?: string;
			PostCode?: string;
			Country?: string;
			Phone1?: string;
			Phone2?: string;
			Phone3?: string;
			Fax?: string;
			Email?: string;
			Website?: string;
			ContactName?: string;
			Salutation?: string;
		}>;
		Identifiers?: Array<{
			Label?: string;
			Value?: string;
		}>;
		CustomList1?: {
			Label?: string;
			Value?: string;
		};
		CustomList2?: {
			Label?: string;
			Value?: string;
		};
		CustomList3?: {
			Label?: string;
			Value?: string;
		};
		CustomField1?: {
			Label?: string;
			Value?: string;
		};
		CustomField2?: {
			Label?: string;
			Value?: string;
		};
		CustomField3?: {
			Label?: string;
			Value?: string;
		};
		Type?: 'Customer' | 'Supplier' | 'Employee' | 'Personal' | null;
		BuyingDetails?: {
			PurchaseLayout?:
				| 'NoDefault'
				| 'Service'
				| 'Item'
				| 'Professional'
				| 'Miscellaneous';
			PrintedForm?: string;
			PurchaseOrderDelivery?:
				| 'Nothing'
				| 'Print'
				| 'Email'
				| 'PrintAndEmail'
				| null;
			ExpenseAccount?: {
				UID: string;
				Name?: string;
				DisplayID?: string;
			};
			PaymentMemo?: string;
			PurchaseComment?: string;
			SupplierBillingRate?: number;
			ShippingMethod?: string;
			IsReportable?: boolean;
			CostPerHour?: number;
			Credit?: {
				Limit?: number;
				Available?: number;
				PastDue?: number;
			};
			ABN?: string;
			ABNBranch?: string;
			TaxIdNumber?: string;
			TaxCode?: {
				UID: string;
				Code?: string;
			};
			FreightTaxCode?: {
				UID: string;
				Code?: string;
			};
			UseSupplierTaxCode?: boolean;
			Terms?: {
				PaymentIsDue?:
					| 'CashOnDelivery'
					| 'Prepaid'
					| 'InAGivenNumberOfDays'
					| 'OnADayOfTheMonth'
					| 'NumberOfDaysAfterEOM'
					| 'DayOfMonthAfterEOM';
				DiscountDate?: number;
				BalanceDueDate?: number;
				DiscountForEarlyPayment?: number;
				VolumeDiscount?: number;
			};
		};
		PaymentDetails?: {
			BankAccountName?: string;
			StatementText?: string;
			StatementCode?: string;
			StatementReference?: string;
			Refund?: {
				PaymentMethod?: string;
				NameOnCard?: string;
				Notes?: string;
			};
		};
		ForeignCurrency?: {
			UID: string;
			Code?: string;
			Name?: string;
		};
	};
	'taxCodes.create': {
		companyId: string;
		Created?: string | null;
		ETag?: string;
		Code: string;
		Description?: string;
		Type:
			| 'Consolidated'
			| 'ImportDuty'
			| 'SalesTax'
			| 'GST_VAT'
			| 'InputTaxed'
			| 'QST'
			| 'LuxuryCarTax'
			| 'WithholdingsTax'
			| 'NoABN_TFN'
			| 'ECPurchVAT'
			| 'ECSalesVAT';
		Rate: number;
		IsRateNegative?: boolean;
		TaxCollectedAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		TaxPaidAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		WithholdingCreditAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		WithholdingPayableAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		ImportDutyPayableAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		LinkedSupplier?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		LuxuryCarTaxThreshold?: number;
	};
	'taxCodes.delete': {
		companyId: string;
		recordId: string;
	};
	'taxCodes.get': {
		companyId: string;
		recordId: string;
	};
	'taxCodes.list': {
		companyId: string;
		top?: number;
		skip?: number;
	};
	'taxCodes.update': {
		companyId: string;
		recordId: string;
		RowVersion: string;
		Created?: string | null;
		ETag?: string;
		Code?: string;
		Description?: string;
		Type?:
			| 'Consolidated'
			| 'ImportDuty'
			| 'SalesTax'
			| 'GST_VAT'
			| 'InputTaxed'
			| 'QST'
			| 'LuxuryCarTax'
			| 'WithholdingsTax'
			| 'NoABN_TFN'
			| 'ECPurchVAT'
			| 'ECSalesVAT';
		Rate?: number;
		IsRateNegative?: boolean;
		TaxCollectedAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		TaxPaidAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		WithholdingCreditAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		WithholdingPayableAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		ImportDutyPayableAccount?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		LinkedSupplier?: {
			UID: string;
			Name?: string;
			DisplayID?: string;
		};
		LuxuryCarTaxThreshold?: number;
	};
};

export type MyobOperationOutputs = {
	'accounts.create': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.delete': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.get': {
		UID?: string | null;
		URI?: string | null;
		RowVersion?: string | null;
		Created?: string | null;
		LastModified?: string | null;
		ETag?: string | null;
		ForeignCurrency?: {
			UID?: string | null;
			URI?: string | null;
			Code?: string | null;
			Name?: string | null;
		} | null;
		CurrencyExchangeRate?: number | null;
		DisplayID?: string | null;
		Name?: string | null;
		Classification?: string | null;
		Number?: number | null;
		Description?: string | null;
		ParentAccount?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		IsActive?: boolean | null;
		TaxCode?: {
			UID?: string | null;
			URI?: string | null;
			Code?: string | null;
		} | null;
		Level?: number | null;
		Type?: string | null;
		OpeningBalance?: number | null;
		CurrentBalance?: number | null;
		IsHeader?: boolean | null;
	};
	'accounts.list': {
		Items?: Array<{
			UID?: string | null;
			URI?: string | null;
			RowVersion?: string | null;
			Created?: string | null;
			LastModified?: string | null;
			ETag?: string | null;
			ForeignCurrency?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
				Name?: string | null;
			} | null;
			CurrencyExchangeRate?: number | null;
			DisplayID?: string | null;
			Name?: string | null;
			Classification?: string | null;
			Number?: number | null;
			Description?: string | null;
			ParentAccount?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			IsActive?: boolean | null;
			TaxCode?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
			} | null;
			Level?: number | null;
			Type?: string | null;
			OpeningBalance?: number | null;
			CurrentBalance?: number | null;
			IsHeader?: boolean | null;
		}> | null;
		NextPageLink?: string | null;
		Count?: number | null;
	};
	'accounts.update': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'companyFiles.get': {
		Id?: string | null;
		Name?: string | null;
		URI?: string | null;
		ProductVersion?: string | null;
		ProductLevel?: string | null;
		UIAccessFlags?: number | null;
	};
	'companyFiles.list': Array<{
		Id?: string | null;
		Name?: string | null;
		URI?: string | null;
		ProductVersion?: string | null;
		ProductLevel?: string | null;
		UIAccessFlags?: number | null;
	}>;
	'customers.create': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'customers.delete': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'customers.get': {
		UID?: string | null;
		URI?: string | null;
		RowVersion?: string | null;
		Created?: string | null;
		LastModified?: string | null;
		ETag?: string | null;
		CompanyName?: string | null;
		LastName?: string | null;
		FirstName?: string | null;
		IsIndividual?: boolean | null;
		DisplayID?: string | null;
		IsActive?: boolean | null;
		Notes?: string | null;
		Tags?: string | null;
		CurrentBalance?: number | null;
		Addresses?: Array<{
			Location?: number | null;
			Street?: string | null;
			City?: string | null;
			State?: string | null;
			PostCode?: string | null;
			Country?: string | null;
			Phone1?: string | null;
			Phone2?: string | null;
			Phone3?: string | null;
			Fax?: string | null;
			Email?: string | null;
			Website?: string | null;
			ContactName?: string | null;
			Salutation?: string | null;
		}> | null;
		Identifiers?: Array<{
			Label?: string | null;
			Value?: string | null;
		}> | null;
		CustomList1?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomList2?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomList3?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomField1?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomField2?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomField3?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		Type?: string | null;
		PhotoURI?: string | null;
		SellingDetails?: {
			SaleLayout?: string | null;
			InvoiceDelivery?: string | null;
			PrintedForm?: string | null;
			ItemPriceLevel?: string | null;
			IncomeAccount?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			ReceiptMemo?: string | null;
			SalesPerson?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			SaleComment?: string | null;
			ShippingMethod?: string | null;
			HourlyBillingRate?: number | null;
			ABN?: string | null;
			ABNBranch?: string | null;
			TaxCode?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
			} | null;
			FreightTaxCode?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
			} | null;
			UseCustomerTaxCode?: boolean | null;
			Terms?: {
				PaymentIsDue?: string | null;
				DiscountDate?: number | null;
				BalanceDueDate?: number | null;
				DiscountForEarlyPayment?: number | null;
				MonthlyChargeForLatePayment?: number | null;
				VolumeDiscount?: number | null;
			} | null;
			Credit?: {
				Limit?: number | null;
				Available?: number | null;
				PastDue?: number | null;
				OnHold?: boolean | null;
			} | null;
			TaxIdNumber?: string | null;
			Memo?: string | null;
		} | null;
		PaymentDetails?: {
			Method?: string | null;
			NameOnCard?: string | null;
			BankAccountName?: string | null;
			Notes?: string | null;
		} | null;
		ForeignCurrency?: {
			UID?: string | null;
			URI?: string | null;
			Code?: string | null;
			Name?: string | null;
		} | null;
	};
	'customers.list': {
		Items?: Array<{
			UID?: string | null;
			URI?: string | null;
			RowVersion?: string | null;
			Created?: string | null;
			LastModified?: string | null;
			ETag?: string | null;
			CompanyName?: string | null;
			LastName?: string | null;
			FirstName?: string | null;
			IsIndividual?: boolean | null;
			DisplayID?: string | null;
			IsActive?: boolean | null;
			Notes?: string | null;
			Tags?: string | null;
			CurrentBalance?: number | null;
			Addresses?: Array<{
				Location?: number | null;
				Street?: string | null;
				City?: string | null;
				State?: string | null;
				PostCode?: string | null;
				Country?: string | null;
				Phone1?: string | null;
				Phone2?: string | null;
				Phone3?: string | null;
				Fax?: string | null;
				Email?: string | null;
				Website?: string | null;
				ContactName?: string | null;
				Salutation?: string | null;
			}> | null;
			Identifiers?: Array<{
				Label?: string | null;
				Value?: string | null;
			}> | null;
			CustomList1?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomList2?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomList3?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomField1?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomField2?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomField3?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			Type?: string | null;
			PhotoURI?: string | null;
			SellingDetails?: {
				SaleLayout?: string | null;
				InvoiceDelivery?: string | null;
				PrintedForm?: string | null;
				ItemPriceLevel?: string | null;
				IncomeAccount?: {
					UID?: string | null;
					URI?: string | null;
					Name?: string | null;
					DisplayID?: string | null;
				} | null;
				ReceiptMemo?: string | null;
				SalesPerson?: {
					UID?: string | null;
					URI?: string | null;
					Name?: string | null;
					DisplayID?: string | null;
				} | null;
				SaleComment?: string | null;
				ShippingMethod?: string | null;
				HourlyBillingRate?: number | null;
				ABN?: string | null;
				ABNBranch?: string | null;
				TaxCode?: {
					UID?: string | null;
					URI?: string | null;
					Code?: string | null;
				} | null;
				FreightTaxCode?: {
					UID?: string | null;
					URI?: string | null;
					Code?: string | null;
				} | null;
				UseCustomerTaxCode?: boolean | null;
				Terms?: {
					PaymentIsDue?: string | null;
					DiscountDate?: number | null;
					BalanceDueDate?: number | null;
					DiscountForEarlyPayment?: number | null;
					MonthlyChargeForLatePayment?: number | null;
					VolumeDiscount?: number | null;
				} | null;
				Credit?: {
					Limit?: number | null;
					Available?: number | null;
					PastDue?: number | null;
					OnHold?: boolean | null;
				} | null;
				TaxIdNumber?: string | null;
				Memo?: string | null;
			} | null;
			PaymentDetails?: {
				Method?: string | null;
				NameOnCard?: string | null;
				BankAccountName?: string | null;
				Notes?: string | null;
			} | null;
			ForeignCurrency?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
				Name?: string | null;
			} | null;
		}> | null;
		NextPageLink?: string | null;
		Count?: number | null;
	};
	'customers.update': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'itemBills.create': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'itemBills.delete': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'itemBills.get': {
		UID?: string | null;
		URI?: string | null;
		RowVersion?: string | null;
		Created?: string | null;
		LastModified?: string | null;
		ETag?: string | null;
		ForeignCurrency?: {
			UID?: string | null;
			URI?: string | null;
			Code?: string | null;
			Name?: string | null;
		} | null;
		CurrencyExchangeRate?: number | null;
		Number?: string | null;
		Date?: string | null;
		SupplierInvoiceNumber?: string | null;
		Supplier?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		ShipToAddress?: string | null;
		Terms?: {
			PaymentIsDue?: string | null;
			DiscountDate?: number | null;
			BalanceDueDate?: number | null;
			DiscountForEarlyPayment?: number | null;
			MonthlyChargeForLatePayment?: number | null;
			DiscountExpiryDate?: string | null;
			Discount?: number | null;
			DiscountForeign?: number | null;
			DueDate?: string | null;
			FinanceCharge?: number | null;
			FinanceChargeForeign?: number | null;
		} | null;
		IsTaxInclusive?: boolean | null;
		IsReportable?: boolean | null;
		Subtotal?: number | null;
		SubtotalForeign?: number | null;
		TotalTax?: number | null;
		TotalTaxForeign?: number | null;
		TotalAmount?: number | null;
		TotalAmountForeign?: number | null;
		Comment?: string | null;
		ShippingMethod?: string | null;
		PromisedDate?: string | null;
		JournalMemo?: string | null;
		BillDeliveryStatus?: string | null;
		AppliedToDate?: number | null;
		AppliedToDateForeign?: number | null;
		BalanceDueAmount?: number | null;
		BalanceDueAmountForeign?: number | null;
		Status?: string | null;
		LastPaymentDate?: string | null;
		BillType?: string | null;
		Category?: {
			UID?: string | null;
			URI?: string | null;
			DisplayID?: string | null;
			Name?: string | null;
		} | null;
		Freight?: number | null;
		FreightForeign?: number | null;
		FreightTaxCode?: {
			UID?: string | null;
			URI?: string | null;
			Code?: string | null;
		} | null;
		Order?: MyobJsonValue | null;
		Lines?: Array<MyobJsonValue> | null;
	};
	'itemBills.list': {
		Items?: Array<{
			UID?: string | null;
			URI?: string | null;
			RowVersion?: string | null;
			Created?: string | null;
			LastModified?: string | null;
			ETag?: string | null;
			ForeignCurrency?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
				Name?: string | null;
			} | null;
			CurrencyExchangeRate?: number | null;
			Number?: string | null;
			Date?: string | null;
			SupplierInvoiceNumber?: string | null;
			Supplier?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			ShipToAddress?: string | null;
			Terms?: {
				PaymentIsDue?: string | null;
				DiscountDate?: number | null;
				BalanceDueDate?: number | null;
				DiscountForEarlyPayment?: number | null;
				MonthlyChargeForLatePayment?: number | null;
				DiscountExpiryDate?: string | null;
				Discount?: number | null;
				DiscountForeign?: number | null;
				DueDate?: string | null;
				FinanceCharge?: number | null;
				FinanceChargeForeign?: number | null;
			} | null;
			IsTaxInclusive?: boolean | null;
			IsReportable?: boolean | null;
			Subtotal?: number | null;
			SubtotalForeign?: number | null;
			TotalTax?: number | null;
			TotalTaxForeign?: number | null;
			TotalAmount?: number | null;
			TotalAmountForeign?: number | null;
			Comment?: string | null;
			ShippingMethod?: string | null;
			PromisedDate?: string | null;
			JournalMemo?: string | null;
			BillDeliveryStatus?: string | null;
			AppliedToDate?: number | null;
			AppliedToDateForeign?: number | null;
			BalanceDueAmount?: number | null;
			BalanceDueAmountForeign?: number | null;
			Status?: string | null;
			LastPaymentDate?: string | null;
			BillType?: string | null;
			Category?: {
				UID?: string | null;
				URI?: string | null;
				DisplayID?: string | null;
				Name?: string | null;
			} | null;
			Freight?: number | null;
			FreightForeign?: number | null;
			FreightTaxCode?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
			} | null;
			Order?: MyobJsonValue | null;
			Lines?: Array<MyobJsonValue> | null;
		}> | null;
		NextPageLink?: string | null;
		Count?: number | null;
	};
	'itemBills.update': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'itemInvoices.create': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'itemInvoices.delete': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'itemInvoices.get': {
		UID?: string | null;
		URI?: string | null;
		RowVersion?: string | null;
		Created?: string | null;
		LastModified?: string | null;
		ETag?: string | null;
		Number?: string | null;
		Date?: string | null;
		CustomerPurchaseOrderNumber?: string | null;
		Customer?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		PromisedDate?: string | null;
		BalanceDueAmount?: number | null;
		BalanceDueAmountForeign?: number | null;
		Status?: string | null;
		InvoiceType?: string | null;
		ShipToAddress?: string | null;
		Terms?: {
			PaymentIsDue?: string | null;
			DiscountDate?: number | null;
			BalanceDueDate?: number | null;
			DiscountForEarlyPayment?: number | null;
			MonthlyChargeForLatePayment?: number | null;
			DiscountExpiryDate?: string | null;
			Discount?: number | null;
			DiscountForeign?: number | null;
			DueDate?: string | null;
			FinanceCharge?: number | null;
			FinanceChargeForeign?: number | null;
		} | null;
		IsTaxInclusive?: boolean | null;
		Subtotal?: number | null;
		SubtotalForeign?: number | null;
		Freight?: number | null;
		FreightForeign?: number | null;
		FreightTaxCode?: {
			UID?: string | null;
			URI?: string | null;
			Code?: string | null;
		} | null;
		TotalTax?: number | null;
		TotalTaxForeign?: number | null;
		TotalAmount?: number | null;
		TotalAmountForeign?: number | null;
		Category?: {
			UID?: string | null;
			URI?: string | null;
			DisplayID?: string | null;
			Name?: string | null;
		} | null;
		Salesperson?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		Comment?: string | null;
		ShippingMethod?: string | null;
		JournalMemo?: string | null;
		ReferralSource?: string | null;
		LastPaymentDate?: string | null;
		InvoiceDeliveryStatus?: string | null;
		Order?: {
			UID?: string | null;
			URI?: string | null;
			Number?: string | null;
		} | null;
		ForeignCurrency?: {
			UID?: string | null;
			URI?: string | null;
			Code?: string | null;
			Name?: string | null;
		} | null;
		CurrencyExchangeRate?: number | null;
		CanApplySurcharge?: boolean | null;
		CanApplyBPay?: boolean | null;
		OnlinePaymentMethod?: string | null;
		Lines?: Array<{
			RowID?: number | null;
			Type?: string | null;
			Description?: string | null;
			Total?: number | null;
			TotalForeign?: number | null;
			Job?: {
				UID?: string | null;
				URI?: string | null;
				Number?: string | null;
				Name?: string | null;
			} | null;
			TaxCode?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
			} | null;
			RowVersion?: string | null;
			ShipQuantity?: number | null;
			UnitPrice?: number | null;
			UnitPriceForeign?: number | null;
			DiscountPercent?: number | null;
			CostOfGoodsSold?: number | null;
			Item?: {
				UID?: string | null;
				URI?: string | null;
				Number?: string | null;
				Name?: string | null;
			} | null;
			Location?: {
				UID?: string | null;
				URI?: string | null;
				Identifier?: string | null;
				Name?: string | null;
			} | null;
			UnitOfMeasure?: string | null;
			UnitCount?: number | null;
			Account?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
		}> | null;
	};
	'itemInvoices.list': {
		Items?: Array<{
			UID?: string | null;
			URI?: string | null;
			RowVersion?: string | null;
			Created?: string | null;
			LastModified?: string | null;
			ETag?: string | null;
			Number?: string | null;
			Date?: string | null;
			CustomerPurchaseOrderNumber?: string | null;
			Customer?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			PromisedDate?: string | null;
			BalanceDueAmount?: number | null;
			BalanceDueAmountForeign?: number | null;
			Status?: string | null;
			InvoiceType?: string | null;
			ShipToAddress?: string | null;
			Terms?: {
				PaymentIsDue?: string | null;
				DiscountDate?: number | null;
				BalanceDueDate?: number | null;
				DiscountForEarlyPayment?: number | null;
				MonthlyChargeForLatePayment?: number | null;
				DiscountExpiryDate?: string | null;
				Discount?: number | null;
				DiscountForeign?: number | null;
				DueDate?: string | null;
				FinanceCharge?: number | null;
				FinanceChargeForeign?: number | null;
			} | null;
			IsTaxInclusive?: boolean | null;
			Subtotal?: number | null;
			SubtotalForeign?: number | null;
			Freight?: number | null;
			FreightForeign?: number | null;
			FreightTaxCode?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
			} | null;
			TotalTax?: number | null;
			TotalTaxForeign?: number | null;
			TotalAmount?: number | null;
			TotalAmountForeign?: number | null;
			Category?: {
				UID?: string | null;
				URI?: string | null;
				DisplayID?: string | null;
				Name?: string | null;
			} | null;
			Salesperson?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			Comment?: string | null;
			ShippingMethod?: string | null;
			JournalMemo?: string | null;
			ReferralSource?: string | null;
			LastPaymentDate?: string | null;
			InvoiceDeliveryStatus?: string | null;
			Order?: {
				UID?: string | null;
				URI?: string | null;
				Number?: string | null;
			} | null;
			ForeignCurrency?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
				Name?: string | null;
			} | null;
			CurrencyExchangeRate?: number | null;
			CanApplySurcharge?: boolean | null;
			CanApplyBPay?: boolean | null;
			OnlinePaymentMethod?: string | null;
			Lines?: Array<{
				RowID?: number | null;
				Type?: string | null;
				Description?: string | null;
				Total?: number | null;
				TotalForeign?: number | null;
				Job?: {
					UID?: string | null;
					URI?: string | null;
					Number?: string | null;
					Name?: string | null;
				} | null;
				TaxCode?: {
					UID?: string | null;
					URI?: string | null;
					Code?: string | null;
				} | null;
				RowVersion?: string | null;
				ShipQuantity?: number | null;
				UnitPrice?: number | null;
				UnitPriceForeign?: number | null;
				DiscountPercent?: number | null;
				CostOfGoodsSold?: number | null;
				Item?: {
					UID?: string | null;
					URI?: string | null;
					Number?: string | null;
					Name?: string | null;
				} | null;
				Location?: {
					UID?: string | null;
					URI?: string | null;
					Identifier?: string | null;
					Name?: string | null;
				} | null;
				UnitOfMeasure?: string | null;
				UnitCount?: number | null;
				Account?: {
					UID?: string | null;
					URI?: string | null;
					Name?: string | null;
					DisplayID?: string | null;
				} | null;
			}> | null;
		}> | null;
		NextPageLink?: string | null;
		Count?: number | null;
	};
	'itemInvoices.update': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'items.create': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'items.delete': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'items.get': {
		UID?: string | null;
		URI?: string | null;
		RowVersion?: string | null;
		Created?: string | null;
		LastModified?: string | null;
		ETag?: string | null;
		Number?: string | null;
		Name?: string | null;
		IsActive?: boolean | null;
		Description?: string | null;
		UseDescription?: boolean | null;
		CustomList1?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomList2?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomList3?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomField1?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomField2?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomField3?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		QuantityOnHand?: number | null;
		QuantityCommitted?: number | null;
		QuantityOnOrder?: number | null;
		QuantityAvailable?: number | null;
		AverageCost?: number | null;
		CurrentValue?: number | null;
		BaseSellingPrice?: number | null;
		IsBought?: boolean | null;
		IsSold?: boolean | null;
		IsInventoried?: boolean | null;
		ExpenseAccount?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		CostOfSalesAccount?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		IncomeAccount?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		AssetAccount?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		BuyingDetails?: {
			LastPurchasePrice?: number | null;
			StandardCost?: number | null;
			BuyingUnitOfMeasure?: string | null;
			ItemsPerBuyingUnit?: MyobJsonValue | null;
			TaxCode?: {
				UID?: string | null;
				Code?: string | null;
				URI?: string | null;
			} | null;
			RestockingInformation?: {
				MinimumLevelForRestockingAlert?: MyobJsonValue | null;
				Supplier?: MyobJsonValue | null;
				SupplierItemNumber?: string | null;
				DefaultOrderQuantity?: number | null;
			} | null;
		} | null;
		SellingDetails?: {
			BaseSellingPrice?: number | null;
			SellingUnitOfMeasure?: string | null;
			ItemsPerSellingUnit?: MyobJsonValue | null;
			TaxCode?: {
				UID?: string | null;
				Code?: string | null;
				URI?: string | null;
			} | null;
			IsTaxInclusive?: boolean | null;
			CalculateSalesTaxOn?: string | null;
			PriceMatrixURI?: string | null;
		} | null;
		PhotoURI?: string | null;
		LocationDetails?: Array<MyobJsonValue> | null;
		DefaultSellLocation?: {
			UID?: string | null;
			URI?: string | null;
			Identifier?: string | null;
			Name?: string | null;
		} | null;
		DefaultReceiveLocation?: {
			UID?: string | null;
			URI?: string | null;
			Identifier?: string | null;
			Name?: string | null;
		} | null;
		BillOfMaterials?: MyobJsonValue | null;
		Location?: {
			UID?: string | null;
			URI?: string | null;
			Identifier?: string | null;
			Name?: string | null;
		} | null;
		LastPurchasePrice?: number | null;
		StandardCost?: number | null;
		StandardCostTaxInclusive?: boolean | null;
		BuyingUnitOfMeasure?: string | null;
		ItemsPerBuyingUnit?: number | null;
		TaxCode?: {
			UID?: string | null;
			URI?: string | null;
			Code?: string | null;
		} | null;
		RestockingInformation?: MyobJsonValue | null;
		MinimumLevelForRestockingAlert?: number | null;
		Supplier?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		SupplierItemNumber?: string | null;
		DefaultOrderQuantity?: number | null;
		SellingUnitOfMeasure?: string | null;
		ItemsPerSellingUnit?: number | null;
		IsTaxInclusive?: boolean | null;
		CalculateSalesTaxOn?: string | null;
		PriceMatrixURI?: string | null;
		Quantity?: number | null;
		Item?: {
			UID?: string | null;
			URI?: string | null;
			Number?: string | null;
			Name?: string | null;
		} | null;
		Items?: Array<MyobJsonValue> | null;
	};
	'items.list': {
		Items?: Array<{
			UID?: string | null;
			URI?: string | null;
			RowVersion?: string | null;
			Created?: string | null;
			LastModified?: string | null;
			ETag?: string | null;
			Number?: string | null;
			Name?: string | null;
			IsActive?: boolean | null;
			Description?: string | null;
			UseDescription?: boolean | null;
			CustomList1?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomList2?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomList3?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomField1?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomField2?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomField3?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			QuantityOnHand?: number | null;
			QuantityCommitted?: number | null;
			QuantityOnOrder?: number | null;
			QuantityAvailable?: number | null;
			AverageCost?: number | null;
			CurrentValue?: number | null;
			BaseSellingPrice?: number | null;
			IsBought?: boolean | null;
			IsSold?: boolean | null;
			IsInventoried?: boolean | null;
			ExpenseAccount?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			CostOfSalesAccount?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			IncomeAccount?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			AssetAccount?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			BuyingDetails?: {
				LastPurchasePrice?: number | null;
				StandardCost?: number | null;
				BuyingUnitOfMeasure?: string | null;
				ItemsPerBuyingUnit?: MyobJsonValue | null;
				TaxCode?: {
					UID?: string | null;
					Code?: string | null;
					URI?: string | null;
				} | null;
				RestockingInformation?: {
					MinimumLevelForRestockingAlert?: MyobJsonValue | null;
					Supplier?: MyobJsonValue | null;
					SupplierItemNumber?: string | null;
					DefaultOrderQuantity?: number | null;
				} | null;
			} | null;
			SellingDetails?: {
				BaseSellingPrice?: number | null;
				SellingUnitOfMeasure?: string | null;
				ItemsPerSellingUnit?: MyobJsonValue | null;
				TaxCode?: {
					UID?: string | null;
					Code?: string | null;
					URI?: string | null;
				} | null;
				IsTaxInclusive?: boolean | null;
				CalculateSalesTaxOn?: string | null;
				PriceMatrixURI?: string | null;
			} | null;
			PhotoURI?: string | null;
			LocationDetails?: Array<MyobJsonValue> | null;
			DefaultSellLocation?: {
				UID?: string | null;
				URI?: string | null;
				Identifier?: string | null;
				Name?: string | null;
			} | null;
			DefaultReceiveLocation?: {
				UID?: string | null;
				URI?: string | null;
				Identifier?: string | null;
				Name?: string | null;
			} | null;
			BillOfMaterials?: MyobJsonValue | null;
			Location?: {
				UID?: string | null;
				URI?: string | null;
				Identifier?: string | null;
				Name?: string | null;
			} | null;
			LastPurchasePrice?: number | null;
			StandardCost?: number | null;
			StandardCostTaxInclusive?: boolean | null;
			BuyingUnitOfMeasure?: string | null;
			ItemsPerBuyingUnit?: number | null;
			TaxCode?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
			} | null;
			RestockingInformation?: MyobJsonValue | null;
			MinimumLevelForRestockingAlert?: number | null;
			Supplier?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			SupplierItemNumber?: string | null;
			DefaultOrderQuantity?: number | null;
			SellingUnitOfMeasure?: string | null;
			ItemsPerSellingUnit?: number | null;
			IsTaxInclusive?: boolean | null;
			CalculateSalesTaxOn?: string | null;
			PriceMatrixURI?: string | null;
			Quantity?: number | null;
			Item?: {
				UID?: string | null;
				URI?: string | null;
				Number?: string | null;
				Name?: string | null;
			} | null;
			Items?: Array<MyobJsonValue> | null;
		}> | null;
		NextPageLink?: string | null;
		Count?: number | null;
	};
	'items.update': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'serviceBills.create': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'serviceBills.delete': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'serviceBills.get': {
		UID?: string | null;
		URI?: string | null;
		RowVersion?: string | null;
		Created?: string | null;
		LastModified?: string | null;
		ETag?: string | null;
		ForeignCurrency?: {
			UID?: string | null;
			URI?: string | null;
			Code?: string | null;
			Name?: string | null;
		} | null;
		CurrencyExchangeRate?: number | null;
		Number?: string | null;
		Date?: string | null;
		SupplierInvoiceNumber?: string | null;
		Supplier?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		ShipToAddress?: string | null;
		Terms?: {
			PaymentIsDue?: string | null;
			DiscountDate?: number | null;
			BalanceDueDate?: number | null;
			DiscountForEarlyPayment?: number | null;
			MonthlyChargeForLatePayment?: number | null;
			DiscountExpiryDate?: string | null;
			Discount?: number | null;
			DiscountForeign?: number | null;
			DueDate?: string | null;
			FinanceCharge?: number | null;
			FinanceChargeForeign?: number | null;
		} | null;
		IsTaxInclusive?: boolean | null;
		IsReportable?: boolean | null;
		Subtotal?: number | null;
		SubtotalForeign?: number | null;
		TotalTax?: number | null;
		TotalTaxForeign?: number | null;
		TotalAmount?: number | null;
		TotalAmountForeign?: number | null;
		Comment?: string | null;
		ShippingMethod?: string | null;
		PromisedDate?: string | null;
		JournalMemo?: string | null;
		BillDeliveryStatus?: string | null;
		AppliedToDate?: number | null;
		AppliedToDateForeign?: number | null;
		BalanceDueAmount?: number | null;
		BalanceDueAmountForeign?: number | null;
		Status?: string | null;
		LastPaymentDate?: string | null;
		BillType?: string | null;
		Category?: {
			UID?: string | null;
			URI?: string | null;
			DisplayID?: string | null;
			Name?: string | null;
		} | null;
		Freight?: number | null;
		FreightForeign?: number | null;
		FreightTaxCode?: {
			UID?: string | null;
			URI?: string | null;
			Code?: string | null;
		} | null;
		Order?: {
			UID?: string | null;
			Number?: string | null;
			URI?: string | null;
		} | null;
		Lines?: Array<{
			RowID?: number | null;
			Type?: string | null;
			Description?: string | null;
			UnitOfMeasure?: MyobJsonValue | null;
			UnitCount?: MyobJsonValue | null;
			UnitPrice?: MyobJsonValue | null;
			UnitPriceForeign?: MyobJsonValue | null;
			DiscountPercent?: MyobJsonValue | null;
			Total?: number | null;
			TotalForeign?: MyobJsonValue | null;
			Account?: {
				UID?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
				URI?: string | null;
			} | null;
			Job?: MyobJsonValue | null;
			TaxCode?: {
				UID?: string | null;
				Code?: string | null;
				URI?: string | null;
			} | null;
			RowVersion?: string | null;
		}> | null;
	};
	'serviceBills.list': {
		Items?: Array<{
			UID?: string | null;
			URI?: string | null;
			RowVersion?: string | null;
			Created?: string | null;
			LastModified?: string | null;
			ETag?: string | null;
			ForeignCurrency?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
				Name?: string | null;
			} | null;
			CurrencyExchangeRate?: number | null;
			Number?: string | null;
			Date?: string | null;
			SupplierInvoiceNumber?: string | null;
			Supplier?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			ShipToAddress?: string | null;
			Terms?: {
				PaymentIsDue?: string | null;
				DiscountDate?: number | null;
				BalanceDueDate?: number | null;
				DiscountForEarlyPayment?: number | null;
				MonthlyChargeForLatePayment?: number | null;
				DiscountExpiryDate?: string | null;
				Discount?: number | null;
				DiscountForeign?: number | null;
				DueDate?: string | null;
				FinanceCharge?: number | null;
				FinanceChargeForeign?: number | null;
			} | null;
			IsTaxInclusive?: boolean | null;
			IsReportable?: boolean | null;
			Subtotal?: number | null;
			SubtotalForeign?: number | null;
			TotalTax?: number | null;
			TotalTaxForeign?: number | null;
			TotalAmount?: number | null;
			TotalAmountForeign?: number | null;
			Comment?: string | null;
			ShippingMethod?: string | null;
			PromisedDate?: string | null;
			JournalMemo?: string | null;
			BillDeliveryStatus?: string | null;
			AppliedToDate?: number | null;
			AppliedToDateForeign?: number | null;
			BalanceDueAmount?: number | null;
			BalanceDueAmountForeign?: number | null;
			Status?: string | null;
			LastPaymentDate?: string | null;
			BillType?: string | null;
			Category?: {
				UID?: string | null;
				URI?: string | null;
				DisplayID?: string | null;
				Name?: string | null;
			} | null;
			Freight?: number | null;
			FreightForeign?: number | null;
			FreightTaxCode?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
			} | null;
			Order?: {
				UID?: string | null;
				Number?: string | null;
				URI?: string | null;
			} | null;
			Lines?: Array<{
				RowID?: number | null;
				Type?: string | null;
				Description?: string | null;
				UnitOfMeasure?: MyobJsonValue | null;
				UnitCount?: MyobJsonValue | null;
				UnitPrice?: MyobJsonValue | null;
				UnitPriceForeign?: MyobJsonValue | null;
				DiscountPercent?: MyobJsonValue | null;
				Total?: number | null;
				TotalForeign?: MyobJsonValue | null;
				Account?: {
					UID?: string | null;
					Name?: string | null;
					DisplayID?: string | null;
					URI?: string | null;
				} | null;
				Job?: MyobJsonValue | null;
				TaxCode?: {
					UID?: string | null;
					Code?: string | null;
					URI?: string | null;
				} | null;
				RowVersion?: string | null;
			}> | null;
		}> | null;
		NextPageLink?: string | null;
		Count?: number | null;
	};
	'serviceBills.update': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'serviceInvoices.create': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'serviceInvoices.delete': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'serviceInvoices.get': {
		UID?: string | null;
		URI?: string | null;
		RowVersion?: string | null;
		Created?: string | null;
		LastModified?: string | null;
		ETag?: string | null;
		Number?: string | null;
		Date?: string | null;
		CustomerPurchaseOrderNumber?: string | null;
		Customer?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		PromisedDate?: string | null;
		BalanceDueAmount?: number | null;
		BalanceDueAmountForeign?: number | null;
		Status?: string | null;
		InvoiceType?: string | null;
		ShipToAddress?: string | null;
		Terms?: {
			PaymentIsDue?: string | null;
			DiscountDate?: number | null;
			BalanceDueDate?: number | null;
			DiscountForEarlyPayment?: number | null;
			MonthlyChargeForLatePayment?: number | null;
			DiscountExpiryDate?: string | null;
			Discount?: number | null;
			DiscountForeign?: number | null;
			DueDate?: string | null;
			FinanceCharge?: number | null;
			FinanceChargeForeign?: number | null;
		} | null;
		IsTaxInclusive?: boolean | null;
		Subtotal?: number | null;
		SubtotalForeign?: number | null;
		Freight?: number | null;
		FreightForeign?: number | null;
		FreightTaxCode?: {
			UID?: string | null;
			URI?: string | null;
			Code?: string | null;
		} | null;
		TotalTax?: number | null;
		TotalTaxForeign?: number | null;
		TotalAmount?: number | null;
		TotalAmountForeign?: number | null;
		Category?: {
			UID?: string | null;
			URI?: string | null;
			DisplayID?: string | null;
			Name?: string | null;
		} | null;
		Salesperson?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		Comment?: string | null;
		ShippingMethod?: string | null;
		JournalMemo?: string | null;
		ReferralSource?: string | null;
		LastPaymentDate?: string | null;
		InvoiceDeliveryStatus?: string | null;
		Order?: {
			UID?: string | null;
			URI?: string | null;
			Number?: string | null;
		} | null;
		ForeignCurrency?: {
			UID?: string | null;
			URI?: string | null;
			Code?: string | null;
			Name?: string | null;
		} | null;
		CurrencyExchangeRate?: number | null;
		CanApplySurcharge?: boolean | null;
		CanApplyBPay?: boolean | null;
		OnlinePaymentMethod?: string | null;
		Lines?: Array<{
			RowID?: number | null;
			Type?: string | null;
			Description?: string | null;
			Total?: number | null;
			TotalForeign?: number | null;
			Job?: {
				UID?: string | null;
				URI?: string | null;
				Number?: string | null;
				Name?: string | null;
			} | null;
			TaxCode?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
			} | null;
			RowVersion?: string | null;
			Date?: string | null;
			Account?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			UnitOfMeasure?: string | null;
			UnitCount?: number | null;
			UnitPrice?: number | null;
			UnitPriceForeign?: number | null;
			DiscountPercent?: number | null;
		}> | null;
	};
	'serviceInvoices.list': {
		Items?: Array<{
			UID?: string | null;
			URI?: string | null;
			RowVersion?: string | null;
			Created?: string | null;
			LastModified?: string | null;
			ETag?: string | null;
			Number?: string | null;
			Date?: string | null;
			CustomerPurchaseOrderNumber?: string | null;
			Customer?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			PromisedDate?: string | null;
			BalanceDueAmount?: number | null;
			BalanceDueAmountForeign?: number | null;
			Status?: string | null;
			InvoiceType?: string | null;
			ShipToAddress?: string | null;
			Terms?: {
				PaymentIsDue?: string | null;
				DiscountDate?: number | null;
				BalanceDueDate?: number | null;
				DiscountForEarlyPayment?: number | null;
				MonthlyChargeForLatePayment?: number | null;
				DiscountExpiryDate?: string | null;
				Discount?: number | null;
				DiscountForeign?: number | null;
				DueDate?: string | null;
				FinanceCharge?: number | null;
				FinanceChargeForeign?: number | null;
			} | null;
			IsTaxInclusive?: boolean | null;
			Subtotal?: number | null;
			SubtotalForeign?: number | null;
			Freight?: number | null;
			FreightForeign?: number | null;
			FreightTaxCode?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
			} | null;
			TotalTax?: number | null;
			TotalTaxForeign?: number | null;
			TotalAmount?: number | null;
			TotalAmountForeign?: number | null;
			Category?: {
				UID?: string | null;
				URI?: string | null;
				DisplayID?: string | null;
				Name?: string | null;
			} | null;
			Salesperson?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			Comment?: string | null;
			ShippingMethod?: string | null;
			JournalMemo?: string | null;
			ReferralSource?: string | null;
			LastPaymentDate?: string | null;
			InvoiceDeliveryStatus?: string | null;
			Order?: {
				UID?: string | null;
				URI?: string | null;
				Number?: string | null;
			} | null;
			ForeignCurrency?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
				Name?: string | null;
			} | null;
			CurrencyExchangeRate?: number | null;
			CanApplySurcharge?: boolean | null;
			CanApplyBPay?: boolean | null;
			OnlinePaymentMethod?: string | null;
			Lines?: Array<{
				RowID?: number | null;
				Type?: string | null;
				Description?: string | null;
				Total?: number | null;
				TotalForeign?: number | null;
				Job?: {
					UID?: string | null;
					URI?: string | null;
					Number?: string | null;
					Name?: string | null;
				} | null;
				TaxCode?: {
					UID?: string | null;
					URI?: string | null;
					Code?: string | null;
				} | null;
				RowVersion?: string | null;
				Date?: string | null;
				Account?: {
					UID?: string | null;
					URI?: string | null;
					Name?: string | null;
					DisplayID?: string | null;
				} | null;
				UnitOfMeasure?: string | null;
				UnitCount?: number | null;
				UnitPrice?: number | null;
				UnitPriceForeign?: number | null;
				DiscountPercent?: number | null;
			}> | null;
		}> | null;
		NextPageLink?: string | null;
		Count?: number | null;
	};
	'serviceInvoices.update': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'suppliers.create': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'suppliers.delete': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'suppliers.get': {
		UID?: string | null;
		URI?: string | null;
		RowVersion?: string | null;
		Created?: string | null;
		LastModified?: string | null;
		ETag?: string | null;
		CompanyName?: string | null;
		LastName?: string | null;
		FirstName?: string | null;
		IsIndividual?: boolean | null;
		DisplayID?: string | null;
		IsActive?: boolean | null;
		Notes?: string | null;
		Tags?: string | null;
		CurrentBalance?: number | null;
		Addresses?: Array<{
			Location?: number | null;
			Street?: string | null;
			City?: string | null;
			State?: string | null;
			PostCode?: string | null;
			Country?: string | null;
			Phone1?: string | null;
			Phone2?: string | null;
			Phone3?: string | null;
			Fax?: string | null;
			Email?: string | null;
			Website?: string | null;
			ContactName?: string | null;
			Salutation?: string | null;
		}> | null;
		Identifiers?: Array<{
			Label?: string | null;
			Value?: string | null;
		}> | null;
		CustomList1?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomList2?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomList3?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomField1?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomField2?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		CustomField3?: {
			Label?: string | null;
			Value?: string | null;
		} | null;
		Type?: string | null;
		PhotoURI?: string | null;
		BuyingDetails?: {
			PurchaseLayout?: string | null;
			PrintedForm?: string | null;
			PurchaseOrderDelivery?: string | null;
			ExpenseAccount?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			PaymentMemo?: string | null;
			PurchaseComment?: string | null;
			SupplierBillingRate?: number | null;
			ShippingMethod?: string | null;
			IsReportable?: boolean | null;
			CostPerHour?: number | null;
			Credit?: {
				Limit?: number | null;
				Available?: number | null;
				PastDue?: number | null;
			} | null;
			ABN?: string | null;
			ABNBranch?: string | null;
			TaxIdNumber?: string | null;
			TaxCode?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
			} | null;
			FreightTaxCode?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
			} | null;
			UseSupplierTaxCode?: boolean | null;
			Terms?: {
				PaymentIsDue?: string | null;
				DiscountDate?: number | null;
				BalanceDueDate?: number | null;
				DiscountForEarlyPayment?: number | null;
				VolumeDiscount?: number | null;
			} | null;
		} | null;
		PaymentDetails?: {
			BankAccountName?: string | null;
			StatementText?: string | null;
			StatementCode?: string | null;
			StatementReference?: string | null;
			Refund?: {
				PaymentMethod?: string | null;
				NameOnCard?: string | null;
				Notes?: string | null;
			} | null;
		} | null;
		ForeignCurrency?: {
			UID?: string | null;
			URI?: string | null;
			Code?: string | null;
			Name?: string | null;
		} | null;
	};
	'suppliers.list': {
		Items?: Array<{
			UID?: string | null;
			URI?: string | null;
			RowVersion?: string | null;
			Created?: string | null;
			LastModified?: string | null;
			ETag?: string | null;
			CompanyName?: string | null;
			LastName?: string | null;
			FirstName?: string | null;
			IsIndividual?: boolean | null;
			DisplayID?: string | null;
			IsActive?: boolean | null;
			Notes?: string | null;
			Tags?: string | null;
			CurrentBalance?: number | null;
			Addresses?: Array<{
				Location?: number | null;
				Street?: string | null;
				City?: string | null;
				State?: string | null;
				PostCode?: string | null;
				Country?: string | null;
				Phone1?: string | null;
				Phone2?: string | null;
				Phone3?: string | null;
				Fax?: string | null;
				Email?: string | null;
				Website?: string | null;
				ContactName?: string | null;
				Salutation?: string | null;
			}> | null;
			Identifiers?: Array<{
				Label?: string | null;
				Value?: string | null;
			}> | null;
			CustomList1?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomList2?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomList3?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomField1?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomField2?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			CustomField3?: {
				Label?: string | null;
				Value?: string | null;
			} | null;
			Type?: string | null;
			PhotoURI?: string | null;
			BuyingDetails?: {
				PurchaseLayout?: string | null;
				PrintedForm?: string | null;
				PurchaseOrderDelivery?: string | null;
				ExpenseAccount?: {
					UID?: string | null;
					URI?: string | null;
					Name?: string | null;
					DisplayID?: string | null;
				} | null;
				PaymentMemo?: string | null;
				PurchaseComment?: string | null;
				SupplierBillingRate?: number | null;
				ShippingMethod?: string | null;
				IsReportable?: boolean | null;
				CostPerHour?: number | null;
				Credit?: {
					Limit?: number | null;
					Available?: number | null;
					PastDue?: number | null;
				} | null;
				ABN?: string | null;
				ABNBranch?: string | null;
				TaxIdNumber?: string | null;
				TaxCode?: {
					UID?: string | null;
					URI?: string | null;
					Code?: string | null;
				} | null;
				FreightTaxCode?: {
					UID?: string | null;
					URI?: string | null;
					Code?: string | null;
				} | null;
				UseSupplierTaxCode?: boolean | null;
				Terms?: {
					PaymentIsDue?: string | null;
					DiscountDate?: number | null;
					BalanceDueDate?: number | null;
					DiscountForEarlyPayment?: number | null;
					VolumeDiscount?: number | null;
				} | null;
			} | null;
			PaymentDetails?: {
				BankAccountName?: string | null;
				StatementText?: string | null;
				StatementCode?: string | null;
				StatementReference?: string | null;
				Refund?: {
					PaymentMethod?: string | null;
					NameOnCard?: string | null;
					Notes?: string | null;
				} | null;
			} | null;
			ForeignCurrency?: {
				UID?: string | null;
				URI?: string | null;
				Code?: string | null;
				Name?: string | null;
			} | null;
		}> | null;
		NextPageLink?: string | null;
		Count?: number | null;
	};
	'suppliers.update': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'taxCodes.create': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'taxCodes.delete': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
	'taxCodes.get': {
		UID?: string | null;
		URI?: string | null;
		RowVersion?: string | null;
		Created?: string | null;
		LastModified?: string | null;
		ETag?: string | null;
		Code?: string | null;
		Description?: string | null;
		Type?: string | null;
		Rate?: number | null;
		IsRateNegative?: boolean | null;
		TaxCollectedAccount?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		TaxPaidAccount?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		WithholdingCreditAccount?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		WithholdingPayableAccount?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		ImportDutyPayableAccount?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		LinkedSupplier?: {
			UID?: string | null;
			URI?: string | null;
			Name?: string | null;
			DisplayID?: string | null;
		} | null;
		LuxuryCarTaxThreshold?: number | null;
	};
	'taxCodes.list': {
		Items?: Array<{
			UID?: string | null;
			URI?: string | null;
			RowVersion?: string | null;
			Created?: string | null;
			LastModified?: string | null;
			ETag?: string | null;
			Code?: string | null;
			Description?: string | null;
			Type?: string | null;
			Rate?: number | null;
			IsRateNegative?: boolean | null;
			TaxCollectedAccount?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			TaxPaidAccount?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			WithholdingCreditAccount?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			WithholdingPayableAccount?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			ImportDutyPayableAccount?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			LinkedSupplier?: {
				UID?: string | null;
				URI?: string | null;
				Name?: string | null;
				DisplayID?: string | null;
			} | null;
			LuxuryCarTaxThreshold?: number | null;
		}> | null;
		NextPageLink?: string | null;
		Count?: number | null;
	};
	'taxCodes.update': {
		/** Myob accepted the call; it answered with no body. */
		success: true;
	};
};
