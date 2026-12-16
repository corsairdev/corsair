// Generated from Reloadly's OpenAPI spec (https://docs.reloadly.com/assets/api/airtime.json,
// fetched 2026-12-11); reloadly-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type ReloadlyJsonValue =
	| null
	| boolean
	| number
	| string
	| ReloadlyJsonValue[]
	| { [key: string]: ReloadlyJsonValue | undefined };

export const RELOADLY_OPERATION_IDS = [
	'airtime.detectOperator',
	'airtime.getBalance',
	'airtime.getCommission',
	'airtime.getCountry',
	'airtime.getFxRate',
	'airtime.getNumberPortability',
	'airtime.getOperator',
	'airtime.getPromotion',
	'airtime.getTopupStatus',
	'airtime.getTransaction',
	'airtime.listCommissions',
	'airtime.listCountries',
	'airtime.listOperators',
	'airtime.listOperatorsForCountry',
	'airtime.listPromotions',
	'airtime.listPromotionsForCountry',
	'airtime.listPromotionsForOperator',
	'airtime.listTransactions',
	'airtime.lookupNumberPortability',
	'airtime.sendTopup',
	'airtime.sendTopupAsync',
	'giftCards.createOrder',
	'giftCards.getBalance',
	'giftCards.getCountry',
	'giftCards.getDiscount',
	'giftCards.getFxRate',
	'giftCards.getProduct',
	'giftCards.getRedeemInstructions',
	'giftCards.getTransaction',
	'giftCards.listCategories',
	'giftCards.listCountries',
	'giftCards.listDiscounts',
	'giftCards.listProducts',
	'giftCards.listProductsForCountry',
	'giftCards.listRedeemInstructions',
	'giftCards.listTransactions',
	'utilities.getBalance',
	'utilities.getTransaction',
	'utilities.listBillers',
	'utilities.listTransactions',
	'utilities.payBill',
] as const;

export type ReloadlyOperationId = (typeof RELOADLY_OPERATION_IDS)[number];

export type ReloadlyAirtimeAccountsBalanceResponse200 = {
	/** The account balance retrieved */
	balance?: number | null;
	/** The currency abbreviation of the account */
	currencyCode?: string | null;
	/** The currency denomination of the account */
	currencyName?: string | null;
	/** The last time a transaction was made on the account */
	updatedAt?: string | null;
};

export type ReloadlyAirtimeAutoDetectAnOperatorResponse200 = {
	/** The operator's identification number. */
	id?: number | null;
	/** The operator's identification number. */
	operatorId?: number | null;
	/** The operator's name. */
	name?: string | null;
	/** This indicates if the operator has any existing bundle plans. */
	bundle?: boolean | null;
	/** This indicates if the operator has any existing data plans. */
	data?: boolean | null;
	/** This indicates whether the operator is offering a combination product */
	comboProduct?: boolean | null;
	/** This indicates if the operator supports PIN transactions. */
	pin?: boolean | null;
	/** This indicates if the operator can make top-ups in local amounts. */
	supportsLocalAmounts?: boolean | null;
	/** This indicates if the operator makes top-ups through a fixed amount or a range of amounts. Options include FIXED and RANGE. */
	denominationType?: string | null;
	/** This indicates the currency code of the account where the top-up is being made from. */
	senderCurrencyCode?: string | null;
	/** This indicates the currency symbol of the account where the top-up is being made from. */
	senderCurrencySymbol?: string | null;
	/** This indicates the currency code of the mobile number where the top-up is being sent to. */
	destinationCurrencyCode?: string | null;
	/** This indicates the currency symbol of the mobile number where the top-up is being sent to. */
	destinationCurrencySymbol?: string | null;
	/** This indicates if the operator offers a commission or discount. */
	commission?: number | null;
	/** This indicates if the operator offers a discount for top-ups made to foreign numbers. */
	internationalDiscount?: number | null;
	/** This indicates if the operator offers a discount for top-ups made to local numbers. */
	localDiscount?: number | null;
	/** This indicates the amount that is often used to make a top-up. */
	mostPopularAmount?: number | null;
	/** This indicates the minimum amount that can be used to make a top-up. */
	minAmount?: number | null;
	/** This indicates the maximum amount that can be used to make a top-up. */
	maxAmount?: number | null;
	/** This indicates the minimum amount that can be used to make a top-up locally. */
	localMinAmount?: number | null;
	/** This indicates the maximum amount that can be used to make a top-up locally. */
	localMaxAmount?: number | null;
	country?: {
		/** This indicates the country's ISO code. */
		isoName?: string | null;
		/** This indicates the country's name. */
		name?: string | null;
	} | null;
	fx?: {
		/** This indicates the FX rate at which the top-up will be made. */
		rate?: number | null;
		/** This indicates the code of the currency at which the top-up will be made. */
		currencyCode?: string | null;
	} | null;
	/** These are links to SVG images of the operator's logos. */
	logoUrls?: Array<ReloadlyJsonValue> | null;
	/** This indicates the fixed amounts that a top-up can be made in with the operator. */
	fixedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the descriptions for the operator's fixed amounts. */
	fixedAmountsDescriptions?: Array<ReloadlyJsonValue> | null;
	/** This indicates the local fixed amounts that a top-up can be made in with the operator. */
	localFixedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the descriptions for the operator's local fixed amounts. */
	localFixedAmountsDescriptions?: Array<ReloadlyJsonValue> | null;
	/** This indicates the suggested amounts that can be used to make a top-up with the operator. */
	suggestedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the suggested amounts that can be mapped through. */
	suggestedAmountsMap?:
		| (Array<ReloadlyJsonValue> | Record<string, number>)
		| null;
	/** This indicates the promotions currently offered by the operator. */
	promotions?: Array<ReloadlyJsonValue> | null;
	/** This describes the fees charged by the operator. */
	fees?: {
		/** This indicates the internation fee. */
		international?: number | null;
		/** This indicates the internation fee percentage. */
		internationalPercentage?: number | null;
		/** This indicates the local fee. */
		local?: number | null;
		/** This indicates the local fee percentage. */
		localPercentage?: number | null;
	} | null;
};

export type ReloadlyAirtimeFxRateResponse200 = {
	/** This indicates the identification number of the operator. */
	id?: number | null;
	/** This indicates the operator's name. */
	name?: string | null;
	/** This indicates the exchange rate of the operator's currency to your account's currency. For example, if your account is in Indian Rupees( INR ) and you are making a top-up to a number registered to Natcom Haiti, the exchange rate returned will be 1.16 ( 1 INR = 1.16 HTG ). */
	fxRate?: number | null;
	/** This indicates the currency symbol of the country where the operator is registered. */
	currencyCode?: string | null;
};

export type ReloadlyAirtimeGetAllCommissionsResponse200 = {
	/** An array containing details of every discount accessible via Reloadly. */
	content?: Array<{
		operator?: {
			/** This indicates the operator's identification number. */
			operatorId?: number | null;
			/** This indicates the operator's name. */
			name?: string | null;
			/** This indicates the ISO code of the country where the operator is registered. */
			countryCode?: string | null;
			/** This indicates if the operator has any existing discounts. */
			status?: boolean | null;
			/** This indicates if the operator has any existing data discounts. */
			data?: boolean | null;
			/** This indicates if the operator has any existing bundle discounts. */
			bundle?: boolean | null;
		} | null;
		/** This indicates the percentage discount for every top-up. */
		percentage?: number | null;
		/** This indicates the percentage discount for international top-ups. */
		internationalPercentage?: number | null;
		/** This indicates the percentage discount for local top-ups. */
		localPercentage?: number | null;
		/** This indicates the time the discount was first created by the operator. */
		updatedAt?: (number | string) | null;
	}> | null;
};

export type ReloadlyAirtimeGetAllCountriesResponse200 = Array<{
	/** This indicates the ISO code of the country */
	isoName?: string | null;
	/** This indicates the country's name */
	name?: string | null;
	/** This indicates the name of the continent where the country is located */
	continent?: string | null;
	/** This indicates the code of the country's currency */
	currencyCode?: string | null;
	/** This indicates the name of the country's currency */
	currencyName?: string | null;
	/** This indicates the symbol of the country's currency */
	currencySymbol?: string | null;
	/** This is a link to an SVG image of the country's flag */
	flag?: string | null;
	callingCodes?: Array<string> | null;
}>;

export type ReloadlyAirtimeGetAllOperatorsResponse200 = {
	/** An array containing details of every operator accessible via Reloadly. */
	content?: Array<{
		/** The operator's identification number. */
		id?: number | null;
		/** The operator's identification number. */
		operatorId?: number | null;
		/** The operator's name. */
		name?: string | null;
		/** This indicates if the operator has any existing bundle plans. */
		bundle?: boolean | null;
		/** This indicates if the operator has any existing data plans. */
		data?: boolean | null;
		/** This indicates whether the operator is offering a combination product */
		comboProduct?: boolean | null;
		/** This indicates if the operator supports PIN transactions. */
		pin?: boolean | null;
		/** This indicates if the operator can make top-ups in local amounts. */
		supportsLocalAmounts?: boolean | null;
		/** This indicates if the operator makes top-ups through a fixed amount or a range of amounts. Options include FIXED and RANGE. */
		denominationType?: string | null;
		/** This indicates the currency code of the account where the top-up is being made from. */
		senderCurrencyCode?: string | null;
		/** This indicates the currency symbol of the account where the top-up is being made from. */
		senderCurrencySymbol?: string | null;
		/** This indicates the currency code of the mobile number where the top-up is being sent to. */
		destinationCurrencyCode?: string | null;
		/** This indicates the currency symbol of the mobile number where the top-up is being sent to. */
		destinationCurrencySymbol?: string | null;
		/** This indicates if the operator offers a commission or discount. */
		commission?: number | null;
		/** This indicates if the operator offers a discount for top-ups made to foreign numbers. */
		internationalDiscount?: number | null;
		/** This indicates if the operator offers a discount for top-ups made to local numbers. */
		localDiscount?: number | null;
		/** This indicates the amount that is often used to make a top-up. */
		mostPopularAmount?: number | null;
		/** This indicates the minimum amount that can be used to make a top-up. */
		minAmount?: number | null;
		/** This indicates the maximum amount that can be used to make a top-up. */
		maxAmount?: number | null;
		/** This indicates the minimum amount that can be used to make a top-up locally. */
		localMinAmount?: number | null;
		/** This indicates the maximum amount that can be used to make a top-up locally. */
		localMaxAmount?: number | null;
		country?: {
			/** This indicates the country's ISO code. */
			isoName?: string | null;
			/** This indicates the country's name. */
			name?: string | null;
		} | null;
		fx?: {
			/** This indicates the FX rate at which the top-up will be made. */
			rate?: number | null;
			/** This indicates the code of the currency at which the top-up will be made. */
			currencyCode?: string | null;
		} | null;
		/** These are links to SVG images of the operator's logos. */
		logoUrls?: Array<ReloadlyJsonValue> | null;
		/** This indicates the fixed amounts that a top-up can be made in with the operator. */
		fixedAmounts?: Array<ReloadlyJsonValue> | null;
		/** This indicates the descriptions for the operator's fixed amounts. */
		fixedAmountsDescriptions?: Array<ReloadlyJsonValue> | null;
		/** This indicates the local fixed amounts that a top-up can be made in with the operator. */
		localFixedAmounts?: Array<ReloadlyJsonValue> | null;
		/** This indicates the descriptions for the operator's local fixed amounts. */
		localFixedAmountsDescriptions?: Array<ReloadlyJsonValue> | null;
		/** This indicates the suggested amounts that can be used to make a top-up with the operator. */
		suggestedAmounts?: Array<ReloadlyJsonValue> | null;
		/** This indicates the suggested amounts that can be mapped through. */
		suggestedAmountsMap?:
			| (Array<ReloadlyJsonValue> | Record<string, number>)
			| null;
		/** This indicates the promotions currently offered by the operator. */
		promotions?: Array<ReloadlyJsonValue> | null;
		/** This describes the fees charged by the operator. */
		fees?: {
			/** This indicates the internation fee. */
			international?: number | null;
			/** This indicates the internation fee percentage. */
			internationalPercentage?: number | null;
			/** This indicates the local fee. */
			local?: number | null;
			/** This indicates the local fee percentage. */
			localPercentage?: number | null;
		} | null;
	}> | null;
};

export type ReloadlyAirtimeGetAllPromotionsResponse200 = {
	/** An array containing details of every promotion accessible via Reloadly. */
	content?: Array<{
		/** This is a unique identifier for the ongoing promotion. */
		promotionId?: number | null;
		/** This indicates the identification number of the operator offering the promotion. */
		operatorId?: number | null;
		/** This indicates the duration of the promotion and the name of the operator offering it. */
		title1?: string | null;
		/** This indicates additional information on the promotion. */
		title2?: string | null;
		/** This indicates a summary of what the promotion is about. */
		description?: string | null;
		/** The date the promotion begins. */
		startDate?: string | null;
		/** The date the promotion ends. */
		endDate?: string | null;
		/** This indicates the top-up amounts that are eligible for the promotion. */
		denominations?: string | null;
		/** This indicates the local top-up amounts in the destination's currency that are eligible for the promotion. */
		localDenominations?: string | null;
	}> | null;
};

export type ReloadlyAirtimeGetAllTransactionsResponse200 = {
	content?: Array<{
		/** This indicates the unique identification number of a top-up */
		transactionId?: number | null;
		/** This indicates the status of a transaction. */
		status?: string | null;
		/** This indicates the transaction identification number assigned by the operator of the receiving mobile number. */
		operatorTransactionId?: string | null;
		/** This is the top-up's reference that is to be assigned by the sender. */
		customIdentifier?: string | null;
		/** This indicates the top-up receiver's mobile number. */
		recipientPhone?: (string | number) | null;
		/** This indicates the sender's mobile number. */
		senderPhone?: (string | number) | null;
		/** The ISO country code for the airtime transaction. */
		countryCode?: string | null;
		/** The identification number of the receiving mobile number's operator. */
		operatorId?: number | null;
		/** The name of the receiving mobile number's operator. */
		operatorName?: string | null;
		/** This indicates if there was a discount on the top-up made and at what rate. */
		discount?: number | null;
		/** This indicates the currency code of the receiving mobile number. */
		discountCurrencyCode?: string | null;
		/** This indicates the top-up amount sent by the originating account. */
		requestedAmount?: number | null;
		/** This indicates the currency code of the originating account. */
		requestedAmountCurrencyCode?: string | null;
		/** This indicates the top-up amount received by the receiving mobile number. */
		deliveredAmount?: number | null;
		/** This indicates the currency in which the top-up was delivered. */
		deliveredAmountCurrencyCode?: string | null;
		/** This indicates the date and time the top-up was made. */
		transactionDate?: string | null;
		/** This contains information of the top-up sender's account balance. */
		balanceInfo?: {
			/** This indicates the balance of your account before the top-up. */
			oldBalance?: number | null;
			/** This indicates the balance of your account after the top-up. */
			newBalance?: number | null;
			/** This indicates the currency symbol of your account. */
			currencyCode?: string | null;
			/** This indicates the currency denomination of your account. */
			currencyName?: string | null;
			/** This indicates the time the top-up was made. */
			updatedAt?: string | null;
		} | null;
	}> | null;
};

export type ReloadlyAirtimeGetCommissionByIdResponse200 =
	| {
			/** An array containing details of every discount accessible via Reloadly. */
			content?: Array<{
				operator?: {
					/** This indicates the operator's identification number. */
					operatorId?: number | null;
					/** This indicates the operator's name. */
					name?: string | null;
					/** This indicates the ISO code of the country where the operator is registered. */
					countryCode?: string | null;
					/** This indicates if the operator has any existing discounts. */
					status?: boolean | null;
					/** This indicates if the operator has any existing data discounts. */
					data?: boolean | null;
					/** This indicates if the operator has any existing bundle discounts. */
					bundle?: boolean | null;
				} | null;
				/** This indicates the percentage discount for every top-up. */
				percentage?: number | null;
				/** This indicates the percentage discount for international top-ups. */
				internationalPercentage?: number | null;
				/** This indicates the percentage discount for local top-ups. */
				localPercentage?: number | null;
				/** This indicates the time the discount was first created by the operator. */
				updatedAt?: (number | string) | null;
			}> | null;
	  }
	| {
			operator?: {
				/** This indicates the operator's identification number. */
				operatorId?: number | null;
				/** This indicates the operator's name. */
				name?: string | null;
				/** This indicates the ISO code of the country where the operator is registered. */
				countryCode?: string | null;
				/** This indicates if the operator has any existing discounts. */
				status?: boolean | null;
				/** This indicates if the operator has any existing data discounts. */
				data?: boolean | null;
				/** This indicates if the operator has any existing bundle discounts. */
				bundle?: boolean | null;
			} | null;
			/** This indicates the percentage discount for every top-up. */
			percentage?: number | null;
			/** This indicates the percentage discount for international top-ups. */
			internationalPercentage?: number | null;
			/** This indicates the percentage discount for local top-ups. */
			localPercentage?: number | null;
			/** This indicates the time the discount was first created by the operator. */
			updatedAt?: (number | string) | null;
	  };

export type ReloadlyAirtimeGetCountryByIsoResponse200 = {
	/** This indicates the ISO code of the country. */
	isoName?: string | null;
	/** This indicates the country's name. */
	name?: string | null;
	/** This indicates the name of the continent where the country is located */
	continent?: string | null;
	/** This indicates the code of the country's currency. */
	currencyCode?: string | null;
	/** This indicates the name of the country's currency. */
	currencyName?: string | null;
	/** This indicates the symbol of the country's currency. */
	currencySymbol?: string | null;
	/** This is a link to an SVG image of the country's flag. */
	flag?: string | null;
	callingCodes?: Array<string> | null;
};

export type ReloadlyAirtimeGetOperatorByIdResponse200 = {
	/** The operator's identification number. */
	id?: number | null;
	/** The operator's identification number. */
	operatorId?: number | null;
	/** The operator's name. */
	name?: string | null;
	/** This indicates if the operator has any existing bundle plans. */
	bundle?: boolean | null;
	/** This indicates if the operator has any existing data plans. */
	data?: boolean | null;
	/** This indicates whether the operator is offering a combination product */
	comboProduct?: boolean | null;
	/** This indicates if the operator supports PIN transactions. */
	pin?: boolean | null;
	/** This indicates if the operator can make top-ups in local amounts. */
	supportsLocalAmounts?: boolean | null;
	/** This indicates if the operator makes top-ups through a fixed amount or a range of amounts. Options include FIXED and RANGE. */
	denominationType?: string | null;
	/** This indicates the currency code of the account where the top-up is being made from. */
	senderCurrencyCode?: string | null;
	/** This indicates the currency symbol of the account where the top-up is being made from. */
	senderCurrencySymbol?: string | null;
	/** This indicates the currency code of the mobile number where the top-up is being sent to. */
	destinationCurrencyCode?: string | null;
	/** This indicates the currency symbol of the mobile number where the top-up is being sent to. */
	destinationCurrencySymbol?: string | null;
	/** This indicates if the operator offers a commission or discount. */
	commission?: number | null;
	/** This indicates if the operator offers a discount for top-ups made to foreign numbers. */
	internationalDiscount?: number | null;
	/** This indicates if the operator offers a discount for top-ups made to local numbers. */
	localDiscount?: number | null;
	/** This indicates the amount that is often used to make a top-up. */
	mostPopularAmount?: number | null;
	/** This indicates the minimum amount that can be used to make a top-up. */
	minAmount?: number | null;
	/** This indicates the maximum amount that can be used to make a top-up. */
	maxAmount?: number | null;
	/** This indicates the minimum amount that can be used to make a top-up locally. */
	localMinAmount?: number | null;
	/** This indicates the maximum amount that can be used to make a top-up locally. */
	localMaxAmount?: number | null;
	country?: {
		/** This indicates the country's ISO code. */
		isoName?: string | null;
		/** This indicates the country's name. */
		name?: string | null;
	} | null;
	fx?: {
		/** This indicates the FX rate at which the top-up will be made. */
		rate?: number | null;
		/** This indicates the code of the currency at which the top-up will be made. */
		currencyCode?: string | null;
	} | null;
	/** These are links to SVG images of the operator's logos. */
	logoUrls?: Array<ReloadlyJsonValue> | null;
	/** This indicates the fixed amounts that a top-up can be made in with the operator. */
	fixedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the descriptions for the operator's fixed amounts. */
	fixedAmountsDescriptions?: Array<ReloadlyJsonValue> | null;
	/** This indicates the local fixed amounts that a top-up can be made in with the operator. */
	localFixedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the descriptions for the operator's local fixed amounts. */
	localFixedAmountsDescriptions?: Array<ReloadlyJsonValue> | null;
	/** This indicates the suggested amounts that can be used to make a top-up with the operator. */
	suggestedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the suggested amounts that can be mapped through. */
	suggestedAmountsMap?:
		| (Array<ReloadlyJsonValue> | Record<string, number>)
		| null;
	/** This indicates the promotions currently offered by the operator. */
	promotions?: Array<ReloadlyJsonValue> | null;
	/** This describes the fees charged by the operator. */
	fees?: {
		/** This indicates the internation fee. */
		international?: number | null;
		/** This indicates the internation fee percentage. */
		internationalPercentage?: number | null;
		/** This indicates the local fee. */
		local?: number | null;
		/** This indicates the local fee percentage. */
		localPercentage?: number | null;
	} | null;
};

export type ReloadlyAirtimeGetOperatorByIsoResponse200 = {
	/** The operator's identification number. */
	id?: number | null;
	/** The operator's identification number. */
	operatorId?: number | null;
	/** The operator's name. */
	name?: string | null;
	/** This indicates if the operator has any existing bundle plans. */
	bundle?: boolean | null;
	/** This indicates if the operator has any existing data plans. */
	data?: boolean | null;
	/** This indicates whether the operator is offering a combination product */
	comboProduct?: boolean | null;
	/** This indicates if the operator supports PIN transactions. */
	pin?: boolean | null;
	/** This indicates if the operator can make top-ups in local amounts. */
	supportsLocalAmounts?: boolean | null;
	/** This indicates if the operator makes top-ups through a fixed amount or a range of amounts. Options include FIXED and RANGE. */
	denominationType?: string | null;
	/** This indicates the currency code of the account where the top-up is being made from. */
	senderCurrencyCode?: string | null;
	/** This indicates the currency symbol of the account where the top-up is being made from. */
	senderCurrencySymbol?: string | null;
	/** This indicates the currency code of the mobile number where the top-up is being sent to. */
	destinationCurrencyCode?: string | null;
	/** This indicates the currency symbol of the mobile number where the top-up is being sent to. */
	destinationCurrencySymbol?: string | null;
	/** This indicates if the operator offers a commission or discount. */
	commission?: number | null;
	/** This indicates if the operator offers a discount for top-ups made to foreign numbers. */
	internationalDiscount?: number | null;
	/** This indicates if the operator offers a discount for top-ups made to local numbers. */
	localDiscount?: number | null;
	/** This indicates the amount that is often used to make a top-up. */
	mostPopularAmount?: number | null;
	/** This indicates the minimum amount that can be used to make a top-up. */
	minAmount?: number | null;
	/** This indicates the maximum amount that can be used to make a top-up. */
	maxAmount?: number | null;
	/** This indicates the minimum amount that can be used to make a top-up locally. */
	localMinAmount?: number | null;
	/** This indicates the maximum amount that can be used to make a top-up locally. */
	localMaxAmount?: number | null;
	country?: {
		/** This indicates the country's ISO code. */
		isoName?: string | null;
		/** This indicates the country's name. */
		name?: string | null;
	} | null;
	fx?: {
		/** This indicates the FX rate at which the top-up will be made. */
		rate?: number | null;
		/** This indicates the code of the currency at which the top-up will be made. */
		currencyCode?: string | null;
	} | null;
	/** These are links to SVG images of the operator's logos. */
	logoUrls?: Array<ReloadlyJsonValue> | null;
	/** This indicates the fixed amounts that a top-up can be made in with the operator. */
	fixedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the descriptions for the operator's fixed amounts. */
	fixedAmountsDescriptions?: Array<ReloadlyJsonValue> | null;
	/** This indicates the local fixed amounts that a top-up can be made in with the operator. */
	localFixedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the descriptions for the operator's local fixed amounts. */
	localFixedAmountsDescriptions?: Array<ReloadlyJsonValue> | null;
	/** This indicates the suggested amounts that can be used to make a top-up with the operator. */
	suggestedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the suggested amounts that can be mapped through. */
	suggestedAmountsMap?:
		| (Array<ReloadlyJsonValue> | Record<string, number>)
		| null;
	/** This indicates the promotions currently offered by the operator. */
	promotions?: Array<ReloadlyJsonValue> | null;
	/** This describes the fees charged by the operator. */
	fees?: {
		/** This indicates the internation fee. */
		international?: number | null;
		/** This indicates the internation fee percentage. */
		internationalPercentage?: number | null;
		/** This indicates the local fee. */
		local?: number | null;
		/** This indicates the local fee percentage. */
		localPercentage?: number | null;
	} | null;
};

export type ReloadlyAirtimeGetPromotionByIdResponse200 = {
	/** An array containing details of every promotion accessible via Reloadly. */
	content?:
		| (
				| Array<{
						/** This is a unique identifier for the ongoing promotion. */
						promotionId?: number | null;
						/** This indicates the identification number of the operator offering the promotion. */
						operatorId?: number | null;
						/** This indicates the duration of the promotion and the name of the operator offering it. */
						title1?: string | null;
						/** This indicates additional information on the promotion. */
						title2?: string | null;
						/** This indicates a summary of what the promotion is about. */
						description?: string | null;
						/** The date the promotion begins. */
						startDate?: string | null;
						/** The date the promotion ends. */
						endDate?: string | null;
						/** This indicates the top-up amounts that are eligible for the promotion. */
						denominations?: string | null;
						/** This indicates the local top-up amounts in the destination's currency that are eligible for the promotion. */
						localDenominations?: string | null;
				  }>
				| {
						/** This is a unique identifier for the ongoing promotion. */
						promotionId?: number | null;
						/** This indicates the identification number of the operator offering the promotion. */
						operatorId?: number | null;
						/** This indicates the duration of the promotion and the name of the operator offering it. */
						title1?: string | null;
						/** This indicates additional information on the promotion. */
						title2?: string | null;
						/** This indicates a summary of what the promotion is about. */
						description?: string | null;
						/** The date the promotion begins. */
						startDate?: string | null;
						/** The date the promotion ends. */
						endDate?: string | null;
						/** This indicates the top-up amounts that are eligible for the promotion. */
						denominations?: string | null;
						/** This indicates the local top-up amounts in the destination's currency that are eligible for the promotion. */
						localDenominations?: string | null;
				  }
		  )
		| null;
};

export type ReloadlyAirtimeGetPromotionByIsoResponse200 = {
	/** An array containing details of every promotion accessible via Reloadly. */
	content?: Array<{
		/** This is a unique identifier for the ongoing promotion. */
		promotionId?: number | null;
		/** This indicates the identification number of the operator offering the promotion. */
		operatorId?: number | null;
		/** This indicates the duration of the promotion and the name of the operator offering it. */
		title1?: string | null;
		/** This indicates additional information on the promotion. */
		title2?: string | null;
		/** This indicates a summary of what the promotion is about. */
		description?: string | null;
		/** The date the promotion begins. */
		startDate?: string | null;
		/** The date the promotion ends. */
		endDate?: string | null;
		/** This indicates the top-up amounts that are eligible for the promotion. */
		denominations?: string | null;
		/** This indicates the local top-up amounts in the destination's currency that are eligible for the promotion. */
		localDenominations?: string | null;
	}> | null;
};

export type ReloadlyAirtimeGetPromotionByOperatorIdResponse200 = {
	/** An array containing details of every promotion accessible via Reloadly. */
	content?: Array<{
		/** This is a unique identifier for the ongoing promotion. */
		promotionId?: number | null;
		/** This indicates the identification number of the operator offering the promotion. */
		operatorId?: number | null;
		/** This indicates the duration of the promotion and the name of the operator offering it. */
		title1?: string | null;
		/** This indicates additional information on the promotion. */
		title2?: string | null;
		/** This indicates a summary of what the promotion is about. */
		description?: string | null;
		/** The date the promotion begins. */
		startDate?: string | null;
		/** The date the promotion ends. */
		endDate?: string | null;
		/** This indicates the top-up amounts that are eligible for the promotion. */
		denominations?: string | null;
		/** This indicates the local top-up amounts in the destination's currency that are eligible for the promotion. */
		localDenominations?: string | null;
	}> | null;
};

export type ReloadlyAirtimeGetTransactionByIdResponse200 = {
	/** This indicates the unique identification number of a top-up */
	transactionId?: number | null;
	/** This indicates the status of a transaction. */
	status?: string | null;
	/** This indicates the transaction identification number assigned by the operator of the receiving mobile number. */
	operatorTransactionId?: string | null;
	/** This is the top-up's reference that is to be assigned by the sender. */
	customIdentifier?: string | null;
	/** This indicates the top-up receiver's mobile number. */
	recipientPhone?: (string | number) | null;
	/** This indicates the sender's mobile number. */
	senderPhone?: (string | number) | null;
	/** The ISO country code for the airtime transaction. */
	countryCode?: string | null;
	/** The identification number of the receiving mobile number's operator. */
	operatorId?: number | null;
	/** The name of the receiving mobile number's operator. */
	operatorName?: string | null;
	/** This indicates if there was a discount on the top-up made and at what rate. */
	discount?: number | null;
	/** This indicates the currency code of the receiving mobile number. */
	discountCurrencyCode?: string | null;
	/** This indicates the top-up amount sent by the originating account. */
	requestedAmount?: number | null;
	/** This indicates the currency code of the originating account. */
	requestedAmountCurrencyCode?: string | null;
	/** This indicates the top-up amount received by the receiving mobile number. */
	deliveredAmount?: number | null;
	/** This indicates the currency in which the top-up was delivered. */
	deliveredAmountCurrencyCode?: string | null;
	/** This indicates the date and time the top-up was made. */
	transactionDate?: string | null;
	/** This contains information of the top-up sender's account balance. */
	balanceInfo?: {
		/** This indicates the balance of your account before the top-up. */
		oldBalance?: number | null;
		/** This indicates the balance of your account after the top-up. */
		newBalance?: number | null;
		/** This indicates the currency symbol of your account. */
		currencyCode?: string | null;
		/** This indicates the currency denomination of your account. */
		currencyName?: string | null;
		/** This indicates the time the top-up was made. */
		updatedAt?: string | null;
	} | null;
};

export type ReloadlyAirtimeNumberLookupGetResponse200 = {
	/** The operator's identification number. */
	id?: number | null;
	/** The operator's identification number. */
	operatorId?: number | null;
	/** The operator's name. */
	name?: string | null;
	/** This indicates if the operator has any existing bundle plans. */
	bundle?: boolean | null;
	/** This indicates if the operator has any existing data plans. */
	data?: boolean | null;
	/** This indicates whether the operator is offering a combination product */
	comboProduct?: boolean | null;
	/** This indicates if the operator supports PIN transactions. */
	pin?: boolean | null;
	/** This indicates if the operator can make top-ups in local amounts. */
	supportsLocalAmounts?: boolean | null;
	/** This indicates if the operator makes top-ups through a fixed amount or a range of amounts. Options include FIXED and RANGE. */
	denominationType?: string | null;
	/** This indicates the currency code of the account where the top-up is being made from. */
	senderCurrencyCode?: string | null;
	/** This indicates the currency symbol of the account where the top-up is being made from. */
	senderCurrencySymbol?: string | null;
	/** This indicates the currency code of the mobile number where the top-up is being sent to. */
	destinationCurrencyCode?: string | null;
	/** This indicates the currency symbol of the mobile number where the top-up is being sent to. */
	destinationCurrencySymbol?: string | null;
	/** This indicates if the operator offers a commission or discount. */
	commission?: number | null;
	/** This indicates if the operator offers a discount for top-ups made to foreign numbers. */
	internationalDiscount?: number | null;
	/** This indicates if the operator offers a discount for top-ups made to local numbers. */
	localDiscount?: number | null;
	/** This indicates the amount that is often used to make a top-up. */
	mostPopularAmount?: number | null;
	/** This indicates the minimum amount that can be used to make a top-up. */
	minAmount?: number | null;
	/** This indicates the maximum amount that can be used to make a top-up. */
	maxAmount?: number | null;
	/** This indicates the minimum amount that can be used to make a top-up locally. */
	localMinAmount?: number | null;
	/** This indicates the maximum amount that can be used to make a top-up locally. */
	localMaxAmount?: number | null;
	/** The country for the mobile network operator. */
	country?: {
		/** This indicates the country's ISO code. */
		isoName?: string | null;
		/** This indicates the country's name. */
		name?: string | null;
	} | null;
	fx?: {
		/** This indicates the FX rate at which the top-up will be made. */
		rate?: number | null;
		/** This indicates the code of the currency at which the top-up will be made. */
		currencyCode?: string | null;
	} | null;
	/** These are links to SVG images of the operator's logos. */
	logoUrls?: Array<ReloadlyJsonValue> | null;
	/** This indicates the fixed amounts that a top-up can be made in with the operator. */
	fixedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the descriptions for the operator's fixed amounts. */
	fixedAmountsDescriptions?: Array<ReloadlyJsonValue> | null;
	/** This indicates the local fixed amounts that a top-up can be made in with the operator. */
	localFixedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the descriptions for the operator's local fixed amounts. */
	localFixedAmountsDescriptions?: Array<ReloadlyJsonValue> | null;
	/** This indicates the suggested amounts that can be used to make a top-up with the operator. */
	suggestedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the suggested amounts that can be mapped through. */
	suggestedAmountsMap?:
		| (Array<ReloadlyJsonValue> | Record<string, number>)
		| null;
	/** This indicates the promotions currently offered by the operator. */
	promotions?: Array<ReloadlyJsonValue> | null;
};

export type ReloadlyAirtimeNumberLookupPostResponse200 = {
	/** The operator's identification number. */
	id?: number | null;
	/** The operator's identification number. */
	operatorId?: number | null;
	/** The operator's name. */
	name?: string | null;
	/** This indicates if the operator has any existing bundle plans. */
	bundle?: boolean | null;
	/** This indicates if the operator has any existing data plans. */
	data?: boolean | null;
	/** This indicates whether the operator is offering a combination product */
	comboProduct?: boolean | null;
	/** This indicates if the operator supports PIN transactions. */
	pin?: boolean | null;
	/** This indicates if the operator can make top-ups in local amounts. */
	supportsLocalAmounts?: boolean | null;
	/** This indicates if the operator makes top-ups through a fixed amount or a range of amounts. Options include FIXED and RANGE. */
	denominationType?: string | null;
	/** This indicates the currency code of the account where the top-up is being made from. */
	senderCurrencyCode?: string | null;
	/** This indicates the currency symbol of the account where the top-up is being made from. */
	senderCurrencySymbol?: string | null;
	/** This indicates the currency code of the mobile number where the top-up is being sent to. */
	destinationCurrencyCode?: string | null;
	/** This indicates the currency symbol of the mobile number where the top-up is being sent to. */
	destinationCurrencySymbol?: string | null;
	/** This indicates if the operator offers a commission or discount. */
	commission?: number | null;
	/** This indicates if the operator offers a discount for top-ups made to foreign numbers. */
	internationalDiscount?: number | null;
	/** This indicates if the operator offers a discount for top-ups made to local numbers. */
	localDiscount?: number | null;
	/** This indicates the amount that is often used to make a top-up. */
	mostPopularAmount?: number | null;
	/** This indicates the minimum amount that can be used to make a top-up. */
	minAmount?: number | null;
	/** This indicates the maximum amount that can be used to make a top-up. */
	maxAmount?: number | null;
	/** This indicates the minimum amount that can be used to make a top-up locally. */
	localMinAmount?: number | null;
	/** This indicates the maximum amount that can be used to make a top-up locally. */
	localMaxAmount?: number | null;
	/** The country for the mobile network operator. */
	country?: {
		/** This indicates the country's ISO code. */
		isoName?: string | null;
		/** This indicates the country's name. */
		name?: string | null;
	} | null;
	fx?: {
		/** This indicates the FX rate at which the top-up will be made. */
		rate?: number | null;
		/** This indicates the code of the currency at which the top-up will be made. */
		currencyCode?: string | null;
	} | null;
	/** These are links to SVG images of the operator's logos. */
	logoUrls?: Array<ReloadlyJsonValue> | null;
	/** This indicates the fixed amounts that a top-up can be made in with the operator. */
	fixedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the descriptions for the operator's fixed amounts. */
	fixedAmountsDescriptions?: Array<ReloadlyJsonValue> | null;
	/** This indicates the local fixed amounts that a top-up can be made in with the operator. */
	localFixedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the descriptions for the operator's local fixed amounts. */
	localFixedAmountsDescriptions?: Array<ReloadlyJsonValue> | null;
	/** This indicates the suggested amounts that can be used to make a top-up with the operator. */
	suggestedAmounts?: Array<ReloadlyJsonValue> | null;
	/** This indicates the suggested amounts that can be mapped through. */
	suggestedAmountsMap?:
		| (Array<ReloadlyJsonValue> | Record<string, number>)
		| null;
	/** This indicates the promotions currently offered by the operator. */
	promotions?: Array<ReloadlyJsonValue> | null;
};

export type ReloadlyAirtimeTopUpsAsyncResponse200 = {
	/** This indicates the unique identification number of a top-up. */
	transactionId?: number | null;
};

export type ReloadlyAirtimeTopUpsResponse200 = {
	/** This indicates the unique identification number of a top-up */
	transactionId?: number | null;
	/** This indicates the status of a transaction. */
	status?: string | null;
	/** This indicates the transaction identification number assigned by the operator of the receiving mobile number. */
	operatorTransactionId?: string | null;
	/** This is the top-up's reference that is to be assigned by the sender. */
	customIdentifier?: string | null;
	/** This indicates the top-up receiver's mobile number. */
	recipientPhone?: number | null;
	/** This indicates the sender's mobile number. */
	senderPhone?: string | null;
	/** The ISO country code for the airtime transaction. */
	countryCode?: string | null;
	/** The identification number of the receiving mobile number's operator. */
	operatorId?: number | null;
	/** The name of the receiving mobile number's operator. */
	operatorName?: string | null;
	/** This indicates if there was a discount on the top-up made and at what rate. */
	discount?: number | null;
	/** This indicates the currency code of the receiving mobile number. */
	discountCurrencyCode?: string | null;
	/** This indicates the top-up amount sent by the originating account. */
	requestedAmount?: number | null;
	/** This indicates the currency code of the originating account. */
	requestedAmountCurrencyCode?: string | null;
	/** This indicates the top-up amount received by the receiving mobile number. */
	deliveredAmount?: number | null;
	/** This indicates the currency in which the top-up was delivered. */
	deliveredAmountCurrencyCode?: string | null;
	/** This indicates the date and time the top-up was made. */
	transactionDate?: string | null;
	/** This indicates the fee charged for the top-up. */
	fee?: number | null;
	/** This contains information on how to process the PIN on the physical SIM. Note that this is only for operators that support PIN top-up. */
	pinDetail?: {
		/** This indicates the serial code of the PIN top-up. */
		serial?: number | null;
		/** This indicates information on how to utilize the top-up. */
		info?: string | null;
		/** This indicates additional information on the PIN. */
		value?: string | null;
		/** This indicates the code that is to be used to activate the top-up. */
		code?: number | null;
		/** This indicates the number to call for an interactive voice response. */
		ivr?: string | null;
		/** This indicates the validity of the PIN. */
		validity?: string | null;
	} | null;
	/** This contains information of the top-up sender's account balance. */
	balanceInfo?: {
		/** This indicates the balance of your account before the top-up. */
		oldBalance?: number | null;
		/** This indicates the balance of your account after the top-up. */
		newBalance?: number | null;
		/** This indicates the currency symbol of your account. */
		currencyCode?: string | null;
		/** This indicates the currency denomination of your account. */
		currencyName?: string | null;
		/** This indicates the time the top-up was made. */
		updatedAt?: string | null;
	} | null;
};

export type ReloadlyAirtimeTopUpsStatusResponse200 = {
	/** This parameter represents the error code when the check status request fails. */
	code?: string | null;
	/** A friendly message elaborating on the error if an issue exists. */
	message?: string | null;
	/** Indicates the status of a top-up.<br> Note: <br><span class='code'>SUCCESSFUL</span>: This applies when the top up is successfully made.<br> <span class='code'>PROCESSING</span>: This applies while the top up is still being verified from the operator's end. <br><span… */
	status?: string | null;
	/** This contains the information about the transaction. */
	transaction?: {
		/** This indicates the unique identification number of a top-up */
		transactionId?: number | null;
		/** This indicates the transaction identification number assigned by the operator of the receiving mobile number. */
		operatorTransactionId?: string | null;
		/** This is the top-up's reference that is to be assigned by the sender. */
		customIdentifier?: string | null;
		/** This indicates the top-up receiver's mobile number. */
		recipientPhone?: (string | number) | null;
		/** This indicates the sender's mobile number. */
		senderPhone?: (string | number) | null;
		/** The ISO country code for the airtime transaction. */
		countryCode?: string | null;
		/** The identification number of the receiving mobile number's operator. */
		operatorId?: number | null;
		/** The name of the receiving mobile number's operator. */
		operatorName?: string | null;
		/** This indicates if there was a discount on the top-up made and at what rate. */
		discount?: number | null;
		/** This indicates the currency code of the receiving mobile number. */
		discountCurrencyCode?: string | null;
		/** This indicates the top-up amount sent by the originating account. */
		requestedAmount?: number | null;
		/** This indicates the currency code of the originating account. */
		requestedAmountCurrencyCode?: string | null;
		/** This indicates the top-up amount received by the receiving mobile number. */
		deliveredAmount?: number | null;
		/** This indicates the currency in which the top-up was delivered. */
		deliveredAmountCurrencyCode?: string | null;
		/** This indicates the date and time the top-up was made. */
		transactionDate?: string | null;
		/** This contains information of the top-up sender's account balance. */
		balanceInfo?: {
			/** This indicates the balance of your account before the top-up. */
			oldBalance?: number | null;
			/** This indicates the balance of your account after the top-up. */
			newBalance?: number | null;
			/** This indicates the currency symbol of your account. */
			currencyCode?: string | null;
			/** This indicates the currency denomination of your account. */
			currencyName?: string | null;
			/** This indicates the time the top-up was made. */
			updatedAt?: string | null;
		} | null;
	} | null;
};

export type ReloadlyGiftCardsAccountsBalanceResponse200 = {
	/** The account balance retrieved */
	balance?: number | null;
	/** The currency abbreviation of the account */
	currencyCode?: string | null;
	/** The currency denomination of the account */
	currencyName?: string | null;
	/** The last time a transaction was made on the account */
	updatedAt?: string | null;
};

export type ReloadlyGiftCardsFxRateResponse200 = {
	/** This indicates the currency code of the sender. */
	senderCurrency?: string | null;
	/** This indicates the amount the sender will be charged. */
	senderAmount?: number | null;
	/** This indicates the currency of the recipient. */
	recipientCurrency?: string | null;
	/** This indicates the amount the recipient will receive. */
	recipientAmount?: number | null;
};

export type ReloadlyGiftCardsGetAllCategoriesResponse200 = Array<{
	/** This indicates the unique identification number of the category */
	id?: number | null;
	/** This indicates the name of the category. */
	name?: string | null;
}>;

export type ReloadlyGiftCardsGetAllCountriesResponse200 = Array<{
	/** This indicates the ISO code of the country */
	isoName?: string | null;
	/** This indicates the country's name */
	name?: string | null;
	/** This indicates the name of the continent where the country is located */
	continent?: string | null;
	/** This indicates the code of the country's currency */
	currencyCode?: string | null;
	/** This indicates the name of the country's currency */
	currencyName?: string | null;
	/** This indicates the symbol of the country's currency */
	currencySymbol?: string | null;
	/** This is a link to an SVG image of the country's flag */
	flag?: string | null;
	callingCodes?: Array<string> | null;
}>;

export type ReloadlyGiftCardsGetAllDiscountsResponse200 = Array<{
	/** This is an object that contains details of the gift card product and its discount. */
	product?: {
		/** This indicates the identification number of the gift card product. */
		productId?: number | null;
		/** This indicates the gift card's name. */
		productName?: string | null;
		/** This indicates the ISO code of the country where a gift card can be used. */
		countryCode?: string | null;
		/** This indicates if the gift card is global or regional (country-specific). */
		global?: boolean | null;
	} | null;
	/** This indicates the percentage discount available for every purchase of the gift card. */
	discountPercentage?: number | null;
}>;

export type ReloadlyGiftCardsGetAllProductsResponse200 = Array<{
	/** This indicates the identification number of the gift card product. */
	productId?: number | null;
	/** This indicates the gift card's name. */
	productName?: string | null;
	/** This indicates if the gift card is global or regional (country-specific). */
	global?: boolean | null;
	/** This indicates the fee applied for every gift card purchase. Note that this fee is applied with the user's account currency. Universally, it is a flat fee of 0.5 USD. */
	senderFee?: number | null;
	/** This indicates the fee percentage applied for every gift card purchase. */
	senderFeePercentage?: number | null;
	/** This indicates the percentage discount available for every purchase of the gift card. */
	discountPercentage?: number | null;
	/** This indicates the price(s) for which the gift card can be purchased. Options are either FIXED or RANGE. */
	denominationType?: string | null;
	/** This indicates the currency the gift card product is delivered in. */
	recipientCurrencyCode?: string | null;
	/** The exchange rate applied when converting the recipient’s currency into the sender’s currency. This determines how much the sender pays in their local currency for the equivalent value in the recipient’s currency. */
	recipientCurrencyToSenderCurrencyExchangeRate?: number | null;
	/** This indicates the minimum amount for which a gift card can be purchased. It only applies to gift cards that have a denomination type of RANGE. */
	minRecipientDenomination?: number | null;
	/** This indicates the maximum amount for which a gift card can be purchased. It only applies to gift cards that have a denomination type of RANGE. */
	maxRecipientDenomination?: number | null;
	/** This indicates the currency of the user's account. */
	senderCurrencyCode?: string | null;
	/** This indicates the minimum amount for which a gift card can be purchased in the user's account currency. This only applies to gift cards that have a denomination type of RANGE. */
	minSenderDenomination?: number | null;
	/** This indicates the maximum amount for which a gift card can be purchased in the user's account currency. This only applies to gift cards that have a denomination type of RANGE */
	maxSenderDenomination?: number | null;
	/** This is an array that contains fixed amounts for which a gift card can be purchased. This only applies to gift cards that have a denomination type of FIXED. */
	fixedRecipientDenominations?: Array<ReloadlyJsonValue> | null;
	/** This is an array that contains fixed amounts for which a gift card can be purchased in the user's account currency. This only applies to gift cards that have a denomination type of FIXED. */
	fixedSenderDenominations?: Array<ReloadlyJsonValue> | null;
	/** This acts as a conversion map between the gift card's price and the value when converted to the user's account currency. This only applies to gift cards that have a denomination type of FIXED */
	fixedRecipientToSenderDenominationsMap?: Array<{
		object?: ReloadlyJsonValue | null;
	}> | null;
	/** This is a URL link to an image of the gift card. */
	logoUrls?: Array<ReloadlyJsonValue> | null;
	/** This is an object that contains details of the various brands that can be accessed in a gift card product. */
	brand?: {
		/** This indicates the identification number of a gift card's brand. */
		brandId?: number | null;
		/** This indicates that name of the gift card's brand. */
		brandName?: string | null;
	} | null;
	/** This contains the category information of the gift card product. */
	category?: {
		/** This is the category identifier. */
		id?: number | null;
		/** This indicates the name of the category. */
		name?: string | null;
	} | null;
	/** This contains all the details of the country where a gift card can be used. It only applies to gift cards that are not global. */
	country?: {
		/** This indicates the ISO code of the country where a gift card can be used. */
		isoName?: string | null;
		/** This indicates the name of the country where a gift card can be used. */
		name?: string | null;
		/** Indicates a URL link to an image of the country's flag. */
		flagUrl?: string | null;
	} | null;
	/** Indicates an object that contains instructions for redeeming a gift card. */
	redeemInstructions?: {
		/** Indicates a set of brief instructions for redeeming a gift card. */
		concise?: string | null;
		/** Indicates a set of lengthy and more detailed instructions for redeeming a gift card. */
		verbose?: string | null;
	} | null;
	/** This indicates if this particular gift card can be pre-ordered. */
	supportsPreOrder?: boolean | null;
	/** This object indicates additional information that may be required for some products. Only applicable to certain products */
	additionalRequirements?: {
		/** This indicates the user id of the customer that purchased the giftcard. Only applicable to certain products. */
		userIdRequired?: boolean | null;
	} | null;
	/** This indicates the status of the gift card product. */
	status?: string | null;
}>;

export type ReloadlyGiftCardsGetAllRedeemInstructionsResponse200 = Array<{
	/** This indicates the identification number of the gift card brand to be redeemed */
	brandId?: number | null;
	/** This indicates the name of the gift card brand to be redeemed */
	brandName?: string | null;
	/** Indicates a set of brief instructions for redeeming a gift card. */
	concise?: string | null;
	/** Indicates a set of lengthy instructions for redeeming a gift card. */
	verbose?: string | null;
}>;

export type ReloadlyGiftCardsGetAllTransactionsResponse200 = Array<{
	/** This indicates the unique identification number of a gift card transaction. */
	transactionId?: number | null;
	/** This indicates the amount deducted for the purchase of the gift card plus fees incurred */
	amount?: number | null;
	/** This indicates the discount applied, if there was any - at the point of purchasing the gift card */
	discount?: number | null;
	/** This is the currency denomination of the user's account */
	currencyCode?: string | null;
	/** This indicates the fee applied at the point of purchasing the gift card. This fee is applied in the currency denomination of the user's account. */
	fee?: number | null;
	/** This indicates the email address of the gift card's recipient. */
	recipientEmail?: string | null;
	/** This is a unique reference assigned to the gift card at the point of purchase. */
	customIdentifier?: string | null;
	/** This indicates the status of the transaction. */
	status?: string | null;
	/** This is an object that contains all the product details of the gift card transaction that was made. */
	product?: {
		/** This indicates the product ID of the gift card. */
		productId?: number | null;
		/** This indicates the gift card's name. */
		productName?: string | null;
		/** This indicates the ISO code of the country where the purchased gift card can be used. */
		countryCode?: string | null;
		/** This indicates the number of gift cards that were purchased in a single transaction. */
		quantity?: number | null;
		/** This indicates the gift card price. */
		unitPrice?: number | null;
		/** This indicates the total price at which the gift cards were purchased. */
		totalPrice?: number | null;
		/** This is the currency denomination in which the gift card was purchased. */
		currencyCode?: ReloadlyJsonValue | null;
		/** This is an object that contains all details of the gift card brand(s) purchased. */
		brand?: {
			/** This indicates the identification number of the gift card brand purchased. */
			brandId?: number | null;
			/** This indicates the name of the gift card brand purchased. */
			brandName?: string | null;
		} | null;
	} | null;
	/** This represents information related to balance update. */
	balaneInfo?: {
		/** The balance before the transaction. */
		oldBalance?: number | null;
		/** The balance after the transaction. */
		newBalance?: number | null;
		/** The cost associated with the transaction. */
		cost?: number | null;
		/** The currency code representing the currency in which the balances are denominated. */
		currencyCode?: string | null;
		/** The full name of the currency. */
		currencyName?: string | null;
		/** The timestamp when the balance was last updated. */
		updatedAt?: string | null;
	} | null;
	/** This indicates the SMS fee applied at the point of purchasing the gift card. This SMS fee is applied in the currency denomination of the user's account. */
	smsFee?: number | null;
	/** This indicates the total fee applied at the point of purchasing the gift card. This total fee is applied in the currency denomination of the user's account. */
	totalFee?: number | null;
	/** This indcates the mobile number of the recipient. */
	recipientPhone?: string | null;
	/** This indicates the date the transaction was made. */
	transactionCreatedTime?: string | null;
	/** This status will indicate whether the gift card order was placed as a pre-order. */
	preOrdered?: boolean | null;
}>;

export type ReloadlyGiftCardsGetCountryByIsoResponse200 = {
	/** This indicates the ISO code of the country. */
	isoName?: string | null;
	/** This indicates the country's name. */
	name?: string | null;
	/** This indicates the name of the continent where the country is located */
	continent?: string | null;
	/** This indicates the code of the country's currency. */
	currencyCode?: string | null;
	/** This indicates the name of the country's currency. */
	currencyName?: string | null;
	/** This indicates the symbol of the country's currency. */
	currencySymbol?: string | null;
	/** This is a link to an SVG image of the country's flag. */
	flag?: string | null;
	callingCodes?: Array<string> | null;
};

export type ReloadlyGiftCardsGetDiscountByProductIdResponse200 = {
	/** This is an object that contains details of the gift card product and its discount. */
	product?: {
		/** This indicates the identification number of the gift card product. */
		productId?: number | null;
		/** This indicates the gift card's name. */
		productName?: string | null;
		/** This indicates the ISO code of the country where a gift card can be used. */
		countryCode?: string | null;
		/** This indicates if the gift card is global or regional (country-specific). */
		global?: boolean | null;
	} | null;
	/** This indicates the percentage discount available for every purchase of the gift card. */
	discountPercentage?: number | null;
};

export type ReloadlyGiftCardsGetProductByIdResponse200 = {
	/** This indicates the product identification number of the gift card. */
	productId?: number | null;
	/** This indicates the gift card's name. */
	productName?: string | null;
	/** This indicates if the gift card is global or regional (country-specific). */
	global?: boolean | null;
	/** This indicates the fee applied for every gift card purchase. Note that this fee is applied with the user's account currency. Universally, it is a flat fee of 0.5 USD. */
	senderFee?: number | null;
	/** This indicates the fee percentage applied for every gift card purchase. */
	senderFeePercentage?: number | null;
	/** This indicates the percentage discount available for every purchase of the gift card. */
	discountPercentage?: number | null;
	/** This indicates the price(s) for which the gift card can be purchased. Options are either FIXED or RANGE. */
	denominationType?: string | null;
	/** This indicates the currency the gift card product is delivered in. */
	recipientCurrencyCode?: string | null;
	/** The exchange rate applied when converting the recipient’s currency into the sender’s currency. This determines how much the sender pays in their local currency for the equivalent value in the recipient’s currency. */
	recipientCurrencyToSenderCurrencyExchangeRate?: number | null;
	/** This indicates the minimum amount for which a gift card can be purchased. It only applies to gift cards that have a denomination type of RANGE. */
	minRecipientDenomination?: number | null;
	/** This indicates the maximum amount for which a gift card can be purchased. It only applies to gift cards that have a denomination type of RANGE. */
	maxRecipientDenomination?: number | null;
	/** This indicates the currency of the user's account. */
	senderCurrencyCode?: string | null;
	/** This indicates the minimum amount for which a gift card can be purchased in the user's account currency. This only applies to gift cards that have a denomination type of RANGE. */
	minSenderDenomination?: number | null;
	/** This indicates the maximum amount for which a gift card can be purchased in the user's account currency. This only applies to gift cards that have a denomination type of RANGE */
	maxSenderDenomination?: number | null;
	/** This indicates an array of fixed amounts for which a gift card can be purchased. This only applies to gift cards that have a denomination type of FIXED. */
	fixedRecipientDenominations?: Array<ReloadlyJsonValue> | null;
	/** This indicates an array of fixed amounts for which a gift card can be purchased in the user's account currency. This only applies to gift cards that have a denomination type of FIXED. */
	fixedSenderDenominations?: Array<ReloadlyJsonValue> | null;
	/** This is an array that contains fixed amounts of the gift card's price and their values when converted to the user's account currency. This only applies to gift cards that have a denomination type of FIXED */
	fixedRecipientToSenderDenominationsMap?: Array<ReloadlyJsonValue> | null;
	/** This is a URL link to an image of the gift card. */
	logoUrls?: Array<ReloadlyJsonValue> | null;
	/** This is an object that contains details of the various brands that can be accessed in a gift card product. */
	brand?: {
		/** This indicates the identification number of a gift card's brand. */
		brandId?: number | null;
		/** This indicates that name of the gift card's brand. */
		brandName?: string | null;
	} | null;
	/** This contains the category information of the gift card product. */
	category?: {
		/** This is the category identifier. */
		id?: number | null;
		/** This indicates the name of the category. */
		name?: string | null;
	} | null;
	/** This is an object that contains all the details of the country where a gift card can be used. It only applies to gift cards that are not global. */
	country?: {
		/** This indicates the ISO code of the country where a gift card can be used. */
		isoName?: string | null;
		/** This indicates the name of the country where a gift card can be used. */
		name?: string | null;
		/** Indicates a URL link to an image of the country's flag. */
		flagUrl?: string | null;
	} | null;
	/** This indicates an object that contains instructions for redeeming a gift card. */
	redeemInstructions?: {
		/** Indicates a set of brief instructions for redeeming a gift card. */
		concise?: string | null;
		/** Indicates a set of lengthy instructions for redeeming a gift card. */
		verbose?: string | null;
	} | null;
	/** This object indicates additional information that may be required for some products. Only applicable to certain products */
	additionalRequirements?: {
		/** This indicates the user id of the customer that purchased the giftcard. Only applicable to certain products. */
		userIdRequired?: boolean | null;
	} | null;
	/** This indicates the status of the gift card product. */
	status?: string | null;
};

export type ReloadlyGiftCardsGetProductByIsoResponse200 = Array<{
	/** This indicates the product ID of the gift card. */
	productId?: number | null;
	/** This indicates the gift card's name. */
	productName?: string | null;
	/** This indicates if the gift card is global or regional (country-specific). */
	global?: boolean | null;
	/** This indicates the fee applied for every gift card purchase. Note that this fee is applied with the user's account currency. Universally, it is a flat fee of 0.5 USD. */
	senderFee?: number | null;
	/** This indicates the fee percentage applied for every gift card purchase. */
	senderFeePercentage?: number | null;
	/** This indicates the percentage discount available for every purchase of the gift card. */
	discountPercentage?: number | null;
	/** This indicates the price(s) for which the gift card can be purchased. Options are either FIXED or RANGE. */
	denominationType?: string | null;
	/** This indicates the currency the gift card product is delivered in. */
	recipientCurrencyCode?: string | null;
	/** The exchange rate applied when converting the recipient’s currency into the sender’s currency. This determines how much the sender pays in their local currency for the equivalent value in the recipient’s currency. */
	recipientCurrencyToSenderCurrencyExchangeRate?: number | null;
	/** This indicates the minimum amount for which a gift card can be purchased. It only applies to gift cards that have a denomination type of RANGE. */
	minRecipientDenomination?: number | null;
	/** This indicates the maximum amount for which a gift card can be purchased. It only applies to gift cards that have a denomination type of RANGE. */
	maxRecipientDenomination?: number | null;
	/** This indicates the currency of the user's account. */
	senderCurrencyCode?: string | null;
	/** This indicates the minimum amount for which a gift card can be purchased in the user's account currency. This only applies to gift cards that have a denomination type of RANGE. */
	minSenderDenomination?: number | null;
	/** This indicates the maximum amount for which a gift card can be purchased in the user's account currency. This only applies to gift cards that have a denomination type of RANGE */
	maxSenderDenomination?: number | null;
	/** This indicates an array of fixed amounts for which a gift card can be purchased. This only applies to gift cards that have a denomination type of FIXED. */
	fixedRecipientDenominations?: Array<ReloadlyJsonValue> | null;
	/** This indicates an array of fixed amounts for which a gift card can be purchased in the user's account currency. This only applies to gift cards that have a denomination type of FIXED. */
	fixedSenderDenominations?: Array<ReloadlyJsonValue> | null;
	/** This is an array that contains fixed amounts of the gift card's price and their values when converted to the user's account currency. This only applies to gift cards that have a denomination type of FIXED */
	fixedRecipientToSenderDenominationsMap?: Array<ReloadlyJsonValue> | null;
	/** This is a URL link to an image of the gift card. */
	logoUrls?: Array<ReloadlyJsonValue> | null;
	/** This is an object that contains details of the various brands that can be accessed in a gift card product. */
	brand?: {
		/** This indicates the identification number of a gift card's brand. */
		brandId?: number | null;
		/** This indicates that name of the gift card's brand. */
		brandName?: string | null;
	} | null;
	/** This contains the category information of the gift card product. */
	category?: {
		/** This is the category identifier. */
		id?: number | null;
		/** This indicates the name of the category. */
		name?: string | null;
	} | null;
	/** This is an object that contains all the details of the country where a gift card can be used. It only applies to gift cards that are not global. */
	country?: {
		/** This indicates the ISO code of the country where a gift card can be used. */
		isoName?: string | null;
		/** This indicates the name of the country where a gift card can be used. */
		name?: string | null;
		/** Indicates a URL link to an image of the country's flag. */
		flagUrl?: string | null;
	} | null;
	/** This indicates an object that contains instructions for redeeming a gift card. */
	redeemInstructions?: {
		/** Indicates a set of brief instructions for redeeming a gift card. */
		concise?: string | null;
		/** Indicates a set of lengthy instructions for redeeming a gift card. */
		verbose?: string | null;
	} | null;
	/** This object indicates additional information that may be required for some products. Only applicable to certain products */
	additionalRequirements?: {
		/** This indicates the user id of the customer that purchased the giftcard. Only applicable to certain products. */
		userIdRequired?: boolean | null;
	} | null;
	/** This indicates the status of the gift card product. */
	status?: string | null;
}>;

export type ReloadlyGiftCardsGetRedeemInstructionsByProductIdResponse200 = {
	/** This indicates the identification number of the gift card product to be redeemed */
	productId?: number | null;
	/** This indicates the name of the gift card product to be redeemed */
	productName?: string | null;
	/** Indicates a set of brief instructions for redeeming a gift card. */
	concise?: string | null;
	/** Indicates a set of lengthy instructions for redeeming a gift card. */
	verbose?: string | null;
};

export type ReloadlyGiftCardsGetTransactionByIdResponse200 =
	| {
			/** This indicates the unique identification number of a gift card transaction. */
			transactionId?: number | null;
			/** This indicates the amount deducted for the purchase of the gift card plus fees incurred */
			amount?: number | null;
			/** This indicates the discount applied, if there was any - at the point of purchasing the gift card */
			discount?: number | null;
			/** This is the currency denomination of the user's account */
			currencyCode?: string | null;
			/** This indicates the fee applied at the point of purchasing the gift card. This fee is applied in the currency denomination of the user's account. */
			fee?: number | null;
			/** This indicates the email address of the gift card's recipient. */
			recipientEmail?: string | null;
			/** This is a unique reference assigned to the gift card at the point of purchase. */
			customIdentifier?: string | null;
			/** This indicates the status of the transaction. */
			status?: string | null;
			/** This is an object that contains all the product details of the gift card transaction that was made. */
			product?: {
				/** This indicates the product ID of the gift card. */
				productId?: number | null;
				/** This indicates the gift card's name. */
				productName?: string | null;
				/** This indicates the ISO code of the country where the purchased gift card can be used. */
				countryCode?: string | null;
				/** This indicates the number of gift cards that were purchased in a single transaction. */
				quantity?: number | null;
				/** This indicates the gift card price. */
				unitPrice?: number | null;
				/** This indicates the total price at which the gift cards were purchased. */
				totalPrice?: number | null;
				/** This is the currency denomination in which the gift card was purchased. */
				currencyCode?: string | null;
				/** This is an object that contains all details of the gift card brand(s) purchased. */
				brand?: {
					/** This indicates the identification number of the gift card brand purchased. */
					brandId?: number | null;
					/** This indicates the name of the gift card brand purchased. */
					brandName?: string | null;
				} | null;
			} | null;
			/** This represents information related to balance update. */
			balaneInfo?: {
				/** The balance before the transaction. */
				oldBalance?: number | null;
				/** The balance after the transaction. */
				newBalance?: number | null;
				/** The cost associated with the transaction. */
				cost?: number | null;
				/** The currency code representing the currency in which the balances are denominated. */
				currencyCode?: string | null;
				/** The full name of the currency. */
				currencyName?: string | null;
				/** The timestamp when the balance was last updated. */
				updatedAt?: string | null;
			} | null;
			/** This indicates the SMS fee applied at the point of purchasing the gift card. This SMS fee is applied in the currency denomination of the user's account. */
			smsFee?: number | null;
			/** This indicates the total fee applied at the point of purchasing the gift card. This total fee is applied in the currency denomination of the user's account. */
			totalFee?: number | null;
			recipientPhone?: (string | number) | null;
			/** This indicates the date the transaction was made. */
			transactionCreatedTime?: string | null;
			/** This status will indicate whether the gift card order was placed as a pre-order. */
			preOrdered?: boolean | null;
			/** This represents information related to balance update. */
			balanceInfo?: {
				/** The balance before the transaction. */
				oldBalance?: number | null;
				/** The balance after the transaction. */
				newBalance?: number | null;
				/** The cost associated with the transaction. */
				cost?: number | null;
				/** The currency code representing the currency in which the balances are denominated. */
				currencyCode?: string | null;
				/** The full name of the currency. */
				currencyName?: string | null;
				/** The timestamp when the balance was last updated. */
				updatedAt?: string | null;
			} | null;
			receipientPhone?: (string | number) | null;
	  }
	| Array<{
			/** This indicates the unique identification number of a gift card transaction. */
			transactionId?: number | null;
			/** This indicates the amount deducted for the purchase of the gift card plus fees incurred */
			amount?: number | null;
			/** This indicates the discount applied, if there was any - at the point of purchasing the gift card */
			discount?: number | null;
			/** This is the currency denomination of the user's account */
			currencyCode?: string | null;
			/** This indicates the fee applied at the point of purchasing the gift card. This fee is applied in the currency denomination of the user's account. */
			fee?: number | null;
			/** This indicates the email address of the gift card's recipient. */
			recipientEmail?: string | null;
			/** This is a unique reference assigned to the gift card at the point of purchase. */
			customIdentifier?: string | null;
			/** This indicates the status of the transaction. */
			status?: string | null;
			/** This is an object that contains all the product details of the gift card transaction that was made. */
			product?: {
				/** This indicates the product ID of the gift card. */
				productId?: number | null;
				/** This indicates the gift card's name. */
				productName?: string | null;
				/** This indicates the ISO code of the country where the purchased gift card can be used. */
				countryCode?: string | null;
				/** This indicates the number of gift cards that were purchased in a single transaction. */
				quantity?: number | null;
				/** This indicates the gift card price. */
				unitPrice?: number | null;
				/** This indicates the total price at which the gift cards were purchased. */
				totalPrice?: number | null;
				/** This is the currency denomination in which the gift card was purchased. */
				currencyCode?: string | null;
				/** This is an object that contains all details of the gift card brand(s) purchased. */
				brand?: {
					/** This indicates the identification number of the gift card brand purchased. */
					brandId?: number | null;
					/** This indicates the name of the gift card brand purchased. */
					brandName?: string | null;
				} | null;
			} | null;
			/** This represents information related to balance update. */
			balaneInfo?: {
				/** The balance before the transaction. */
				oldBalance?: number | null;
				/** The balance after the transaction. */
				newBalance?: number | null;
				/** The cost associated with the transaction. */
				cost?: number | null;
				/** The currency code representing the currency in which the balances are denominated. */
				currencyCode?: string | null;
				/** The full name of the currency. */
				currencyName?: string | null;
				/** The timestamp when the balance was last updated. */
				updatedAt?: string | null;
			} | null;
			/** This indicates the SMS fee applied at the point of purchasing the gift card. This SMS fee is applied in the currency denomination of the user's account. */
			smsFee?: number | null;
			/** This indicates the total fee applied at the point of purchasing the gift card. This total fee is applied in the currency denomination of the user's account. */
			totalFee?: number | null;
			recipientPhone?: (string | number) | null;
			/** This indicates the date the transaction was made. */
			transactionCreatedTime?: string | null;
			/** This status will indicate whether the gift card order was placed as a pre-order. */
			preOrdered?: boolean | null;
			/** This represents information related to balance update. */
			balanceInfo?: {
				/** The balance before the transaction. */
				oldBalance?: number | null;
				/** The balance after the transaction. */
				newBalance?: number | null;
				/** The cost associated with the transaction. */
				cost?: number | null;
				/** The currency code representing the currency in which the balances are denominated. */
				currencyCode?: string | null;
				/** The full name of the currency. */
				currencyName?: string | null;
				/** The timestamp when the balance was last updated. */
				updatedAt?: string | null;
			} | null;
			receipientPhone?: (string | number) | null;
	  }>;

export type ReloadlyGiftCardsOrderAGiftCardResponse200 = {
	/** This indicates the unique identification number of the ordered gift card. */
	transactionId?: number | null;
	/** This indicates the amount deducted for the purchase of the gift card plus fees incurred */
	amount?: number | null;
	/** This indicates the discount applied, if there was any - at the point of purchasing the gift card */
	discount?: number | null;
	/** This is the currency denomination of the user's account */
	currencyCode?: string | null;
	/** This indicates the fee applied at the point of purchasing the gift card. This fee is applied in the currency denomination of the user's account. */
	fee?: number | null;
	/** This indicates the email address of the gift card's recipient. */
	recipientEmail?: string | null;
	/** This is a unique reference assigned to the gift card at the point of purchase. */
	customIdentifier?: string | null;
	/** This indicates the status of the transaction. */
	status?: string | null;
	/** This is an object that contains all the product details of the gift card transaction that was made. */
	product?: {
		/** This indicates the product ID of the gift card. */
		productId?: number | null;
		/** This indicates the gift card's name. */
		productName?: string | null;
		/** This indicates the ISO code of the country where the purchased gift card can be used. */
		countryCode?: string | null;
		/** This indicates the number of gift cards that were purchased in a single transaction. */
		quantity?: number | null;
		/** This indicates the gift card price. */
		unitPrice?: number | null;
		/** This indicates the total price at which the gift cards were purchased. */
		totalPrice?: number | null;
		/** This is the currency denomination in which the gift card was purchased. */
		currencyCode?: string | null;
		/** This is an object that contains all details of the gift card brand(s) purchased. */
		brand?: {
			/** This indicates the identification number of the gift card brand purchased. */
			brandId?: number | null;
			/** This indicates the name of the gift card brand purchased. */
			brandName?: string | null;
		} | null;
	} | null;
	/** This indicates the SMS fee applied at the point of purchasing the gift card. This SMS fee is applied in the currency denomination of the user's account. */
	smsFee?: number | null;
	/** This indicates the total fee applied at the point of purchasing the gift card. This total fee is applied in the currency denomination of the user's account. */
	totalFee?: number | null;
	/** This indcates the mobile number of the recipient. */
	recipientPhone?: string | null;
	/** This indicates the date the transaction was made. */
	transactionCreatedTime?: string | null;
	/** This status will indicate whether the gift card order was placed as a pre-order. */
	preOrdered?: boolean | null;
	/** This represents information related to balance update. */
	balaneInfo?: {
		/** The balance before the transaction. */
		oldBalance?: number | null;
		/** The balance after the transaction. */
		newBalance?: number | null;
		/** The cost associated with the transaction. */
		cost?: number | null;
		/** The currency code representing the currency in which the balances are denominated. */
		currencyCode?: string | null;
		/** The full name of the currency. */
		currencyName?: string | null;
		/** The timestamp when the balance was last updated. */
		updatedAt?: string | null;
	} | null;
};

export type ReloadlyUtilitiesAccountsBalanceResponse200 = {
	/** The account balance retrieved */
	balance?: number | null;
	/** The currency abbreviation of the account */
	currencyCode?: string | null;
	/** The currency denomination of the account */
	currencyName?: string | null;
	/** The last time a transaction was made on the account */
	updatedAt?: string | null;
};

export type ReloadlyUtilitiesGetAllBillersResponse200 = {
	/** An array containing details of every biller accessbile via Reloadly. */
	content?: Array<{
		/** This indicates the utility biller's identification number. */
		id?: number | null;
		/** This indicates the utility biller's name. */
		name?: string | null;
		/** This indicates the <a href="https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes">ISO code</a> of the biller's country of origin. */
		countryCode?: string | null;
		/** This indicates the name of the biller's country of origin. */
		countryName?: string | null;
		/** This indicates if the biller makes payment through a fixed amount or a range of amounts. Options include FIXED and RANGE. */
		denominationType?: string | null;
		/** This indicates the type of utility payment handled by the biller. */
		type?: string | null;
		/** This indicates the payment service type being rendered by the utility biller service. */
		serviceType?: string | null;
		/** This indicates if the biller supports transactions made in its country of origin's local currency. */
		localAmountSupported?: boolean | null;
		/** This indicates the currency denomination of the biller's country of origin. */
		localTransactionCurencyCode?: string | null;
		/** This indicates the lowest amount that can be made in a single transaction through the biller. (Value is measured in the local currency of the country where the biller is operating in). */
		minLocalTransactionAmount?: number | null;
		/** This indicates the highest amount that can be made in a single transaction through the biller. (Value is measured in the local currency of the country where the biller operates). */
		maxLocalTransactionAmount?: number | null;
		/** This indicates the fee charged per transaction made in the biller's local currency. */
		localTransactionFee?: number | null;
		/** This indicates the fee charged in percentage per transaction made in the biller's local currency. */
		localTransactionFeePercentage?: number | null;
		/** This indicates the currency denomination which the local transaction fee is charged in. */
		localTransactionFeeCurrencyCode?: string | null;
		/** This indicates the discount percentage applied to every transaction made in the biller's local currency. */
		localDiscountPercentage?: number | null;
		/** This indicates if foreign currencies can be used with the biller. */
		internationalAmountSupported?: boolean | null;
		/** This indicates the currency denomination of your account - if its a foreign currency. */
		internationalTransactionCurrencyCode?: string | null;
		/** This indicates the lowest amount that can be made in a single transaction if your account uses a foreign currency. */
		minInternationalTransactionAmount?: number | null;
		/** This indicates the highest amount that can be made in a single transaction if your account uses a foreign currency. */
		maxInternationalTransactionAmount?: number | null;
		/** This indicates the local fixed amounts that a payment can be made in with the biller. */
		localFixedAmounts?: Array<{
			/** This indicates the fixed amount's identification number. It is to be used as the amountId parameter when making a bill payment request for billers with FIXED denominationType. */
			id?: number | null;
			/** This indicates the amount to be paid. */
			amount?: number | null;
			/** This indicates more details of the fixed amount. */
			description?: string | null;
		}> | null;
		/** This indicates the foreign fixed amounts that a payment can be made in with the biller. */
		internationalFixedAmounts?: Array<{
			/** This indicates the fixed amount's identification number. It is to be used as the amountId parameter when making a bill payment request for billers with FIXED denominationType. */
			id?: number | null;
			/** This indicates the amount to be paid. */
			amount?: number | null;
			/** This indicates more details of the fixed amount. */
			description?: string | null;
		}> | null;
		/** This indicates the fee charged per transaction made if your account uses a foreign currency. */
		internationalTransactionFee?: number | null;
		/** This indicates the fee charged in percentage per transaction made if your account uses a foreign currency. */
		internationalTransactionFeePercentage?: number | null;
		/** This indicates the currency denomination which the international transaction fee is charged in. */
		internationalTransactionFeeCurrencyCode?: string | null;
		/** This indicates the fee charged per transaction made if you are using a foreign currency. */
		internationalDiscountPercentage?: number | null;
		fx?:
			| (
					| {
							/** This indicates the exchange rate between the biller's currency and your account's currency. */
							rate?: number | null;
							/** This indicates your account's currency code. */
							currencyCode?: string | null;
							/** This indicates your account's currency code. */
							curencyCode?: string | null;
					  }
					| Array<{
							/** This indicates the exchange rate between the biller's currency and your account's currency. */
							rate?: number | null;
							/** This indicates your account's currency code. */
							currencyCode?: string | null;
							/** This indicates your account's currency code. */
							curencyCode?: string | null;
					  }>
			  )
			| null;
		/** This indicates if the biller requires an invoice. */
		requiresInvoice?: boolean | null;
	}> | null;
};

export type ReloadlyUtilitiesGetAllTransactionsResponse200 =
	| {
			/** An array containing details of every utility payment transaction made on your account. */
			content?: Array<{
				/** A code pertaining to the current processing conditions if available. */
				code?: string | null;
				/** A descriptive human friendly message related to the code if available. */
				message?: string | null;
				/** An object that contains details of each transaction. */
				transaction?: {
					/** This indicates the unique identification number of the transaction. */
					id?: number | null;
					/** This indicates the status of the transaction. */
					status?: string | null;
					/** A unique reference identification number you may have inputted while making the transaction. */
					referenceId?: string | null;
					/** The transaction amount. */
					amount?: number | null;
					/** The transaction amount currency code. */
					amountCurrencyCode?: string | null;
					/** The final amount to be delivered to the subscriber. */
					deliveryAmount?: number | null;
					/** The delivery amount currency code. */
					deliveryAmountCurrencyCode?: string | null;
					/** The transaction fee. */
					fee?: number | null;
					/** The fee currency code */
					feeCurrencyCode?: string | null;
					/** The discount or commission earned on the transaction. */
					discount?: number | null;
					/** The commission currency code. */
					discountCurrencyCode?: string | null;
					/** The time instance when the transaction was submitted to Reloadly. */
					submittedAt?: string | null;
					/** Object containing your balance information. */
					balanceInfo?: {
						/** Your account balance before the transaction was placed. */
						oldBalance?: number | null;
						/** Your account balance after the transaction processes successfully. You are not charged for **FAILED** transactions. */
						newBalance?: number | null;
						/** The cost of the transaction. Your account will be debited by this amount. */
						cost?: number | null;
						/** The currency code of your account's balance. */
						currencyCode?: string | null;
						/** The currency denomination of your account. */
						currencyName?: string | null;
						/** The time instance when your account balance was updated. */
						updatedAt?: string | null;
					} | null;
					/** An object containing your utility bill payment details. */
					billDetails?: {
						/** The type of the bill payment that was made. */
						type?: string | null;
						/** The unique biller identificationn number. */
						billerId?: number | null;
						/** The biller name. */
						billerName?: string | null;
						/** The biller country code. */
						billerCountryCode?: string | null;
						/** The service type provided by the biller, e.g. **PREPAID** or **POSTPAID**. */
						serviceType?: string | null;
						/** The time instance the payment was processed by the biller. */
						completedAt?: string | null;
						/** An object containing the subscriber details. A subscriber is an entity who maintains an account with the utility company. The subscriber is the ultimate beneficiary of the utility payment. */
						subscriberDetails?: {
							/** The subscriber account number. */
							accountNumber?: string | null;
						} | null;
					} | null;
				} | null;
			}> | null;
	  }
	| Array<{
			/** A code pertaining to the current processing conditions if available. */
			code?: string | null;
			/** A descriptive human friendly message related to the code if available. */
			message?: string | null;
			/** An object that contains details of each transaction. */
			transaction?: {
				/** This indicates the unique identification number of the transaction. */
				id?: number | null;
				/** This indicates the status of the transaction. */
				status?: string | null;
				/** A unique reference identification number you may have inputted while making the transaction. */
				referenceId?: string | null;
				/** The transaction amount. */
				amount?: number | null;
				/** The transaction amount currency code. */
				amountCurrencyCode?: string | null;
				/** The final amount to be delivered to the subscriber. */
				deliveryAmount?: number | null;
				/** The delivery amount currency code. */
				deliveryAmountCurrencyCode?: string | null;
				/** The transaction fee. */
				fee?: number | null;
				/** The fee currency code */
				feeCurrencyCode?: string | null;
				/** The discount or commission earned on the transaction. */
				discount?: number | null;
				/** The commission currency code. */
				discountCurrencyCode?: string | null;
				/** The time instance when the transaction was submitted to Reloadly. */
				submittedAt?: string | null;
				/** Object containing your balance information. */
				balanceInfo?: {
					/** Your account balance before the transaction was placed. */
					oldBalance?: number | null;
					/** Your account balance after the transaction processes successfully. You are not charged for **FAILED** transactions. */
					newBalance?: number | null;
					/** The cost of the transaction. Your account will be debited by this amount. */
					cost?: number | null;
					/** The currency code of your account's balance. */
					currencyCode?: string | null;
					/** The currency denomination of your account. */
					currencyName?: string | null;
					/** The time instance when your account balance was updated. */
					updatedAt?: string | null;
				} | null;
				/** An object containing your utility bill payment details. */
				billDetails?: {
					/** The type of the bill payment that was made. */
					type?: string | null;
					/** The unique biller identificationn number. */
					billerId?: number | null;
					/** The biller name. */
					billerName?: string | null;
					/** The biller country code. */
					billerCountryCode?: string | null;
					/** The service type provided by the biller, e.g. **PREPAID** or **POSTPAID**. */
					serviceType?: string | null;
					/** The time instance the payment was processed by the biller. */
					completedAt?: string | null;
					/** An object containing the subscriber details. A subscriber is an entity who maintains an account with the utility company. The subscriber is the ultimate beneficiary of the utility payment. */
					subscriberDetails?: {
						/** The subscriber account number. */
						accountNumber?: string | null;
					} | null;
				} | null;
			} | null;
	  }>;

export type ReloadlyUtilitiesGetTransactionByIdResponse200 =
	| {
			/** A code pertaining to the current processing conditions if available. */
			code?: string | null;
			/** A descriptive human friendly message related to the code if available. */
			message?: string | null;
			/** An object that contains details of each transaction. */
			transaction?: {
				/** This indicates the unique identification number of the transaction. */
				id?: number | null;
				/** This indicates the status of the transaction. */
				status?: string | null;
				/** A unique reference identification number you may have inputted while making the transaction. */
				referenceId?: string | null;
				/** The transaction amount. */
				amount?: number | null;
				/** The transaction amount currency code. */
				amountCurrencyCode?: string | null;
				/** The final amount to be delivered to the subscriber. */
				deliveryAmount?: number | null;
				/** The delivery amount currency code. */
				deliveryAmountCurrencyCode?: string | null;
				/** The transaction fee. */
				fee?: number | null;
				/** The fee currency code */
				feeCurrencyCode?: string | null;
				/** The discount or commission earned on the transaction. */
				discount?: number | null;
				/** The commission currency code. */
				discountCurrencyCode?: string | null;
				/** The time instance when the transaction was submitted to Reloadly. */
				submittedAt?: string | null;
				/** Object containing your balance information. */
				balanceInfo?: {
					/** Your account balance before the transaction was placed. */
					oldBalance?: number | null;
					/** Your account balance after the transaction processes successfully. You are not charged for **FAILED** transactions. */
					newBalance?: number | null;
					/** The cost of the transaction. Your account will be debited by this amount. */
					cost?: number | null;
					/** The currency code of your account's balance. */
					currencyCode?: string | null;
					/** The currency denomination of your account. */
					currencyName?: string | null;
					/** The time instance when your account balance was updated. */
					updatedAt?: string | null;
				} | null;
				/** An object containing your utility bill payment details. */
				billDetails?: {
					/** The type of the bill payment that was made. */
					type?: string | null;
					/** The unique biller identificationn number. */
					billerId?: number | null;
					/** The biller name. */
					billerName?: string | null;
					/** The biller country code. */
					billerCountryCode?: string | null;
					/** The service type provided by the biller, e.g. **PREPAID** or **POSTPAID**. */
					serviceType?: string | null;
					/** The time instance the payment was processed by the biller. */
					completedAt?: string | null;
					/** An object containing the subscriber details. A subscriber is an entity who maintains an account with the utility company. The subscriber is the ultimate beneficiary of the utility payment. */
					subscriberDetails?: {
						/** The subscriber account number. */
						accountNumber?: string | null;
					} | null;
				} | null;
			} | null;
	  }
	| Array<{
			/** A code pertaining to the current processing conditions if available. */
			code?: string | null;
			/** A descriptive human friendly message related to the code if available. */
			message?: string | null;
			/** An object that contains details of each transaction. */
			transaction?: {
				/** This indicates the unique identification number of the transaction. */
				id?: number | null;
				/** This indicates the status of the transaction. */
				status?: string | null;
				/** A unique reference identification number you may have inputted while making the transaction. */
				referenceId?: string | null;
				/** The transaction amount. */
				amount?: number | null;
				/** The transaction amount currency code. */
				amountCurrencyCode?: string | null;
				/** The final amount to be delivered to the subscriber. */
				deliveryAmount?: number | null;
				/** The delivery amount currency code. */
				deliveryAmountCurrencyCode?: string | null;
				/** The transaction fee. */
				fee?: number | null;
				/** The fee currency code */
				feeCurrencyCode?: string | null;
				/** The discount or commission earned on the transaction. */
				discount?: number | null;
				/** The commission currency code. */
				discountCurrencyCode?: string | null;
				/** The time instance when the transaction was submitted to Reloadly. */
				submittedAt?: string | null;
				/** Object containing your balance information. */
				balanceInfo?: {
					/** Your account balance before the transaction was placed. */
					oldBalance?: number | null;
					/** Your account balance after the transaction processes successfully. You are not charged for **FAILED** transactions. */
					newBalance?: number | null;
					/** The cost of the transaction. Your account will be debited by this amount. */
					cost?: number | null;
					/** The currency code of your account's balance. */
					currencyCode?: string | null;
					/** The currency denomination of your account. */
					currencyName?: string | null;
					/** The time instance when your account balance was updated. */
					updatedAt?: string | null;
				} | null;
				/** An object containing your utility bill payment details. */
				billDetails?: {
					/** The type of the bill payment that was made. */
					type?: string | null;
					/** The unique biller identificationn number. */
					billerId?: number | null;
					/** The biller name. */
					billerName?: string | null;
					/** The biller country code. */
					billerCountryCode?: string | null;
					/** The service type provided by the biller, e.g. **PREPAID** or **POSTPAID**. */
					serviceType?: string | null;
					/** The time instance the payment was processed by the biller. */
					completedAt?: string | null;
					/** An object containing the subscriber details. A subscriber is an entity who maintains an account with the utility company. The subscriber is the ultimate beneficiary of the utility payment. */
					subscriberDetails?: {
						/** The subscriber account number. */
						accountNumber?: string | null;
					} | null;
				} | null;
			} | null;
	  }>;

export type ReloadlyUtilitiesPayBillResponse200 = {
	/** The unique transaction identification number for this payment. */
	id?: number | null;
	/** The current status of the transaction. Possible values are **PROCESSING**, **SUCCESSFUL**, **FAILED** and **REFUNDED**. */
	status?: string | null;
	/** The reference identification used to uniquley identify each utility payment request. */
	referenceId?: ReloadlyJsonValue | null;
	/** A message code if available. A message code is related to the current processing conditions the transaction is going through. */
	code?: string | null;
	/** A human friendly message associated with the code if available. */
	message?: string | null;
	/** The time instant at which the payment was submitted to Reloadly. */
	submittedAt?: string | null;
	/** A SLA promised by Reloadly. A final status for the transaction will be provided at or before this time instant. Most utility payments are successful within seconds. */
	finalStatusAvailabilityAt?: string | null;
};

export type ReloadlyOperationInputs = {
	'airtime.detectOperator': {
		/** The mobile number whose details are to be retrieved. */
		phone: number;
		/** The ISO code of the country where the mobile number is registered. */
		countryisocode: string;
		/** Indicates if this field should be returned as a response. Default value is false. */
		suggestedAmountsMap?: boolean;
		/** Indicates if this field should be returned as a response. Default value is false. */
		suggestedAmounts?: boolean;
	};
	'airtime.getBalance': Record<string, never>;
	'airtime.getCommission': {
		/** The operator's identification number. */
		operatorid: number;
	};
	'airtime.getCountry': {
		/** The country's ISO Code. */
		countrycode: string;
	};
	'airtime.getFxRate': {
		/** The operator's identification number. */
		operatorId: number;
		/** The amount to be converted. */
		amount: number;
	};
	'airtime.getNumberPortability': {
		/** This is the mobile number whose details are to be retrieved. */
		phone: number;
		/** This is the <a href="https://en.wikipedia.org/wiki/ISO_3166-1">ISO code</a> of the country where the mobile number is registered. */
		countryCode: string;
		/** Indicates if this field should be returned as a response. Default value is false. */
		suggestedAmountsMap?: boolean;
		/** Indicates if this field should be returned as a response. Default value is false. */
		suggestedAmounts?: boolean;
	};
	'airtime.getOperator': {
		/** The operator's identification number. */
		operatorid: number;
	};
	'airtime.getPromotion': {
		/** The promotion's identification number. */
		promotionid: number;
		/** This indicates the language you want the promotion information to be displayed in. The language code is to be specified in the <a href="https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes" target=__blank__>ISO 639-1</a> format. Choices are 'EN', 'ES', 'FR', 'IT', 'PT', 'ZH', 'AR', 'HI', 'HT',… */
		languageCode?: string;
	};
	'airtime.getTopupStatus': {
		/** The transaction identification number of a top-up */
		transactionId: number;
	};
	'airtime.getTransaction': {
		/** This indicates the identification number of the transaction to be retrieved. */
		transactionId: number;
	};
	'airtime.listCommissions': {
		/** This indicates the number of operators offering discounts to be retrieved on a page. Default value is 200. */
		size?: number;
		/** This indicates the page of the discounts list being retrieved. Default value is 1. */
		page?: number;
	};
	'airtime.listCountries': Record<string, never>;
	'airtime.listOperators': {
		/** Indicates if any airtime and data bundles being offered by the operator should be included in the API response. Default value is true. */
		includeBundles?: boolean;
		/** Indicates if any airtime or data plans being offered by the operator should be included in the API response. Default value is true. */
		includeData?: boolean;
		/** Indicates if this field should be returned as a response. Default value is false. */
		suggestedAmountsMap?: boolean;
		/** This indicates the number of operators to be retrieved on a page. Default value is 200. */
		size?: number;
		/** This indicates the page of the operator list being retrieved. Default value is 1. */
		page?: number;
		/** Indicates if any combo products being offered by the operator should be returned as a response. Default value is true. */
		includeCombo?: boolean;
		/** This adds a filter that only returns the available combo operators. Default value is false. */
		comboOnly?: boolean;
		/** This adds a filter that only returns the available bundle operators. Default value is false. */
		bundlesOnly?: boolean;
		/** This adds a filter that only returns the available data operators. Default value is false */
		dataOnly?: boolean;
		/** This adds a filter that only returns the available pin operators. Default value is false */
		pinOnly?: boolean;
	};
	'airtime.listOperatorsForCountry': {
		/** The ISO code of the country where the operator is registered. */
		countrycode: string;
		/** Indicates if this field should be returned as a response. Default value is false. */
		suggestedAmountsMap?: boolean;
		/** Indicates if this field should be returned as a response. Default value is false. */
		suggestedAmounts?: boolean;
		/** Indicates if PIN details if applicable to the operator, should be returned as a response. Default value is true. */
		includePin?: boolean;
		/** Indicates if any data plans being offered by the operator should be returned as a response. Default value is true. */
		includeData?: boolean;
		/** Indicates if any airtime and data bundles being offered by the operator should be returned as a response. Default value is true. */
		includeBundles?: boolean;
		/** Indicates if any combo products being offered by the operator should be returned as a response. Default value is true. */
		includeCombo?: boolean;
		/** This adds a filter that only returns the available combo operators. Default value is false. */
		comboOnly?: boolean;
		/** This adds a filter that only returns the available bundle operators. Default value is false. */
		bundlesOnly?: boolean;
		/** This adds a filter that only returns the available data operators. Default value is false */
		dataOnly?: boolean;
		/** This adds a filter that only returns the available pin operators. Default value is false */
		pinOnly?: boolean;
	};
	'airtime.listPromotions': {
		/** This indicates the number of promotions to be retrieved on a page. Default value is 200. */
		size?: number;
		/** This indicates the page of the promotions list being retrieved. Default value is 1. */
		page?: number;
		/** This indicates the language you want the promotion information to be displayed in. The language code is to be specified in the <a href="https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes" target=__blank__>ISO 639-1</a> format. Choices are 'EN', 'ES', 'FR', 'IT', 'PT', 'ZH', 'AR', 'HI', 'HT',… */
		languageCode?: string;
	};
	'airtime.listPromotionsForCountry': {
		/** The ISO code of the country whose promotions are to be retrieved. */
		countrycode: string;
		/** This indicates the language you want the promotion information to be displayed in. The language code is to be specified in the <a href="https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes" target=__blank__>ISO 639-1</a> format. Choices are 'EN', 'ES', 'FR', 'IT', 'PT', 'ZH', 'AR', 'HI', 'HT',… */
		languageCode?: string;
	};
	'airtime.listPromotionsForOperator': {
		/** The identification number of the operator whose promotions are to be retrieved. */
		operatorid: number;
		/** This indicates the language you want the promotion information to be displayed in. The language code is to be specified in the <a href="https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes" target=__blank__>ISO 639-1</a> format. Choices are 'EN', 'ES', 'FR', 'IT', 'PT', 'ZH', 'AR', 'HI', 'HT',… */
		languageCode?: string;
	};
	'airtime.listTransactions': {
		/** This indicates the number of transactions to be retrieved on a page. Default value is 200. */
		size?: number;
		/** This indicates the page of the transactions list being retrieved. Default value is 1. */
		page?: number;
		/** Indicates the ISO code of the country assigned to the top-up's receiver at the time the top-up transaction was made. */
		countryCode?: string;
		/** Indicates the operator identification number assigned to the top-up transaction at the time it was made. */
		operatorId?: string;
		/** Indicates the operator name assigned to the top-up transaction at the time it was made. */
		operatorName?: string;
		/** Indicates the unique reference assigned to the top-up transaction at the time it was made. */
		customIdentifier?: string;
		/** Indicates the beginning of the timeframe range for the transactions to be retrieved. */
		startDate?: string;
		/** Indicates the end of the timeframe range for the transactions to be retrieved. */
		endDate?: string;
	};
	'airtime.lookupNumberPortability': {
		/** This is the mobile number whose operator details are to be retrieved. */
		number?: string;
		/** This indicates the <a href="https://en.wikipedia.org/wiki/ISO_3166-1" target=__blank__>ISO code of the receiving mobile number's country. */
		countryCode?: string;
	};
	'airtime.sendTopup': {
		/** This indicates the operator's identification number. */
		operatorId: string;
		/** This indicates the amount of airtime or data that is to be recharged. */
		amount: string;
		/** This indicates if the recharge is to be made in the operator's local currency. Default is false. */
		useLocalAmount?: boolean;
		/** This indicates the transaction reference of the recharge. Note that each transaction reference is to be unique. Once a reference has been used for a top-up, it cannot be reused. <br> <br> _Ensure you change the sample custom identifier in the payload before making a request so as to avoid any… */
		customIdentifier?: string;
		/** This indicates the top-up receiver's email (only applicable to Nauta Cuba top-ups). */
		recipientEmail?: string;
		/** This contains information on the top-up recipient's phone details. */
		recipientPhone: {
			/** This indicates the ISO code of the receiving mobile number's country. */
			countryCode?: string;
			/** This indicates the mobile number receiving the top-up. */
			number?: string;
		};
		/** This contains information on the top-up sender's phone details. */
		senderPhone?: {
			/** This indicates the ISO code of the sender's country. */
			countryCode?: string;
			/** This indicates the mobile number of the top-up's sender. */
			number?: string;
		};
	};
	'airtime.sendTopupAsync': {
		/** This indicates the operator's identification number. */
		operatorId: string;
		/** This indicates the amount of airtime or data that is to be recharged. */
		amount: string;
		/** This indicates if the recharge is to be made in the operator's local currency. Default is false. */
		useLocalAmount?: boolean;
		/** This indicates the transaction reference of the recharge. Note that each transaction reference is to be unique. Once a reference has been used for a top-up, it cannot be reused. <br> <br> _Ensure you change the sample custom identifier in the payload before making a request so as to avoid any… */
		customIdentifier?: string;
		/** This indicates the top-up receiver's email (only applicable to Nauta Cuba top-ups). */
		recipientEmail?: string;
		/** This contains information on the top-up recipient's phone details. */
		recipientPhone: {
			/** This indicates the ISO code of the receiving mobile number's country. */
			countryCode?: string;
			/** This indicates the mobile number receiving the top-up. */
			number?: string;
		};
		/** This contains information on the top-up sender's phone details. */
		senderPhone?: {
			/** This indicates the ISO code of the sender's country. */
			countryCode?: string;
			/** This indicates the mobile number of the top-up's sender. */
			number?: string;
		};
	};
	'giftCards.createOrder': {
		/** This indicates the product identification number of the gift card to be purchased/ordered. */
		productId: number;
		/** This indicates the number of gift cards to be ordered. */
		quantity: number;
		/** This indicates the price of the gift card to be purchased. <br><br> _Note that this must be specified using a price listed in any of the following sections <br> <br> 1. The **fixedRecipientDenominations** section of the gift card product's details — for gift cards where **denominationType**… */
		unitPrice: number;
		/** This is a unique reference assigned to a gift card order before it is purchased. <br> <br> _Ensure you change the sample custom identifier in the payload before making a request so as to avoid any errors._ */
		customIdentifier?: string;
		/** This optional object allows the passage of additional information that may be required for some products. */
		productAdditionalRequirements?: {
			/** The unique identifier for the user purchasing the giftcard. Only applicable to certain products. */
			userId?: string;
		};
		/** This indicates the name on the gift card receipt upon purchase. */
		senderName: string;
		/** This indicates the recipient's email for the gift card purchase. If absent, no email will be sent from Reloadly's end. */
		recipientEmail?: string;
		/** This is an object that contains details of the recipient's mobile number. It can be used as a second layer of authentication for recipients of gift card purchases. */
		recipientPhoneDetails?: {
			/** This indicates the ISO code of the country where the recipient's mobile number is registered. */
			countryCode?: string;
			/** This indicates the mobile number of the recipient.Note that the mobile number format must adhere to the standard <a href='https://en.wikipedia.org/wiki/E.164'>E.164 numbering plan</a>. */
			phoneNumber?: string;
		};
		/** Set it to true if your users want to pre-order the gift card. If you omit this parameter, it will default to false */
		preOrder?: boolean;
	};
	'giftCards.getBalance': Record<string, never>;
	'giftCards.getCountry': {
		/** The country's ISO Code. */
		countrycode: string;
	};
	'giftCards.getDiscount': {
		/** The product's identification number. */
		productId: number;
	};
	'giftCards.getFxRate': {
		/** This indicates the code of the currency for which the fx-rate will be fetched. */
		currencyCode?: string;
		/** Indicates the amount to convert using the fx-rate. */
		amount?: string;
	};
	'giftCards.getProduct': {
		/** The product's identification number. */
		productid: number;
	};
	'giftCards.getRedeemInstructions': {
		/** The gift card product's ID. */
		productId: number;
	};
	'giftCards.getTransaction': {
		/** Indicates the identification number of the transaction to be retrieved. */
		transactionId: string | number;
	};
	'giftCards.listCategories': Record<string, never>;
	'giftCards.listCountries': Record<string, never>;
	'giftCards.listDiscounts': {
		/** Indicates the number of gift card products offering discounts to be retrieved on a page. */
		size?: number;
		/** Indicates the page of the list of gift card products offering discounts. */
		page?: number;
	};
	'giftCards.listProducts': {
		/** This indicates the number of gift card products to be retrieved on a page. */
		size?: number;
		/** This indicates the page of the product list being retrieved. */
		page?: number;
		/** Indicates the name of the gift card product. */
		productName?: string;
		/** Indicates the ISO code of the country whose gift card products are to be retrieved. */
		countryCode?: string;
		/** Indicates the unique identifier of the category. */
		productCategoryId?: string;
		/** Indicates the list of gift card products with the **denominationType** property specified as **RANGE** are to be retrieved. */
		includeRange?: boolean;
		/** Indicates the list of gift card products with the **denominationType** property specified as **FIXED** are to be retrieved. */
		includeFixed?: boolean;
		/** This is used to retrieve gift card products that are globally available. */
		global?: boolean;
	};
	'giftCards.listProductsForCountry': {
		/** The ISO code of the country you want to display available gift cards for. */
		countrycode: string;
	};
	'giftCards.listRedeemInstructions': Record<string, never>;
	'giftCards.listTransactions': {
		/** This indicates the number of transactions to be retrieved on a page. */
		size?: number;
		/** This indicates the page of the transactions list being retrieved. */
		page?: number;
		/** This is the unique reference assigned to the gift card order before it was purchased. */
		customIdentifier?: string;
		/** Indicates the start date for the range of transactions to be retrieved. */
		startDate?: string;
		/** Indicates the end date for the range of transactions to be retrieved. */
		endDate?: string;
	};
	'utilities.getBalance': Record<string, never>;
	'utilities.getTransaction': {
		/** The utility payment's identification number. */
		id: number;
	};
	'utilities.listBillers': {
		/** This is the unique identification number of each biller. It uniquely identifies the biller servicing the utility. */
		id?: number;
		/** This indicates the biller's name. In situations where the biller's name is exceptionally long, partial names are used. */
		name?: string;
		/** This indicates the type of utility payment handled by the biller. Values included are **ELECTRICITY_BILL_PAYMENT**, **WATER_BILL_PAYMENT**, **TV_BILL_PAYMENT** and **INTERNET_BILL_PAYMENT**. */
		type?: string;
		/** This indicates the payment service type being rendered by the utility biller service. Examples are **PREPAID** and **POSTPAID**. */
		serviceType?: string;
		/** This indicates the <a href="https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes">ISO code</a> of the country where the utility biller is operating in. */
		countryISOCode?: string;
		/** This indicates the page of the billers list being retrieved. Default value is 1. */
		page?: number;
		/** This indicates the number of billers to be retrieved on a page. Default value is 20. */
		size?: number;
	};
	'utilities.listTransactions': {
		/** The reference ID you may have specified while placing the transaction. */
		referenceId?: string;
		/** The page to be retrieved from the transaction list. */
		page?: number;
		/** Number of items to include in a single page. */
		size?: number;
		/** Indicates the start date for the range of transactions to be retrieved. */
		startDate?: string;
		/** Indicates the end date for the range of transactions to be retrieved. */
		endDate?: string;
		/** The transaction's status. Can be either **PROCESSING**, **SUCCESSFUL**, **FAILED**, or **REFUNDED**. */
		status?: string;
		/** The biller's service type. Can be either **PREPAID** or **POSTPAID**. */
		serviceType?: string;
		/** The biller's type. Can be either **ELECTRICITY_BILL_PAYMENT**, **WATER_BILL_PAYMENT**, **TV_BILL_PAYMENT**, or **INTERNET_BILL_PAYMENT** */
		billerType?: string;
		/** Indicates the <a href="https://en.wikipedia.org/wiki/ISO_3166-1">ISO code</a> of the country where the biller is located. */
		billerCountryCode?: string;
	};
	'utilities.payBill': {
		/** This indicates the account, reference, or card number of the subscriber or recipient of the bill payment. */
		subscriberAccountNumber: string;
		/** This indicates the amount to be paid. */
		amount: number;
		/** Indicates the unique id for fixed amounts. This is only applicable to billers with fixed denomination type. */
		amountId?: number;
		/** The biller identifiation number you would have retrieved from the **Get Billers** endpoint. */
		billerId: number;
		/** Indicates if the amount being presented is in the local currency of the biller. If this parameter is not provided or is set to false, then the payment will be presented in the user's wallet currency. */
		useLocalAmount?: boolean;
		/** A unique string that you may choose to provide. If you provide one, it will be tied to the transaction. You can query back your transaction with this **referenceId** as well. <br> <br> _Ensure you change the sample custom identifier in the payload before making a request so as to avoid any errors._ */
		referenceId?: string;
		/** This optional object allows the passage of extra information that may be required by some billers. */
		additionalInfo?: {
			/** The unique identifier for the invoice. Only applicable to certain <a href='https://developers.reloadly.com/utility-payments/billers-with-additional-requirements#sen-elec-electricity' target='_blank'>billers</a>. */
			invoiceId?: string;
		};
	};
};

type ReloadlyDocumentedOutputs = {
	'airtime.detectOperator': ReloadlyAirtimeAutoDetectAnOperatorResponse200;
	'airtime.getBalance': ReloadlyAirtimeAccountsBalanceResponse200;
	'airtime.getCommission': ReloadlyAirtimeGetCommissionByIdResponse200;
	'airtime.getCountry': ReloadlyAirtimeGetCountryByIsoResponse200;
	'airtime.getFxRate': ReloadlyAirtimeFxRateResponse200;
	'airtime.getNumberPortability': ReloadlyAirtimeNumberLookupGetResponse200;
	'airtime.getOperator': ReloadlyAirtimeGetOperatorByIdResponse200;
	'airtime.getPromotion': ReloadlyAirtimeGetPromotionByIdResponse200;
	'airtime.getTopupStatus': ReloadlyAirtimeTopUpsStatusResponse200;
	'airtime.getTransaction': ReloadlyAirtimeGetTransactionByIdResponse200;
	'airtime.listCommissions': ReloadlyAirtimeGetAllCommissionsResponse200;
	'airtime.listCountries': ReloadlyAirtimeGetAllCountriesResponse200;
	'airtime.listOperators': ReloadlyAirtimeGetAllOperatorsResponse200;
	'airtime.listOperatorsForCountry': ReloadlyAirtimeGetOperatorByIsoResponse200;
	'airtime.listPromotions': ReloadlyAirtimeGetAllPromotionsResponse200;
	'airtime.listPromotionsForCountry': ReloadlyAirtimeGetPromotionByIsoResponse200;
	'airtime.listPromotionsForOperator': ReloadlyAirtimeGetPromotionByOperatorIdResponse200;
	'airtime.listTransactions': ReloadlyAirtimeGetAllTransactionsResponse200;
	'airtime.lookupNumberPortability': ReloadlyAirtimeNumberLookupPostResponse200;
	'airtime.sendTopup': ReloadlyAirtimeTopUpsResponse200;
	'airtime.sendTopupAsync': ReloadlyAirtimeTopUpsAsyncResponse200;
	'giftCards.createOrder': ReloadlyGiftCardsOrderAGiftCardResponse200;
	'giftCards.getBalance': ReloadlyGiftCardsAccountsBalanceResponse200;
	'giftCards.getCountry': ReloadlyGiftCardsGetCountryByIsoResponse200;
	'giftCards.getDiscount': ReloadlyGiftCardsGetDiscountByProductIdResponse200;
	'giftCards.getFxRate': ReloadlyGiftCardsFxRateResponse200;
	'giftCards.getProduct': ReloadlyGiftCardsGetProductByIdResponse200;
	'giftCards.getRedeemInstructions': ReloadlyGiftCardsGetRedeemInstructionsByProductIdResponse200;
	'giftCards.getTransaction': ReloadlyGiftCardsGetTransactionByIdResponse200;
	'giftCards.listCategories': ReloadlyGiftCardsGetAllCategoriesResponse200;
	'giftCards.listCountries': ReloadlyGiftCardsGetAllCountriesResponse200;
	'giftCards.listDiscounts': ReloadlyGiftCardsGetAllDiscountsResponse200;
	'giftCards.listProducts': ReloadlyGiftCardsGetAllProductsResponse200;
	'giftCards.listProductsForCountry': ReloadlyGiftCardsGetProductByIsoResponse200;
	'giftCards.listRedeemInstructions': ReloadlyGiftCardsGetAllRedeemInstructionsResponse200;
	'giftCards.listTransactions': ReloadlyGiftCardsGetAllTransactionsResponse200;
	'utilities.getBalance': ReloadlyUtilitiesAccountsBalanceResponse200;
	'utilities.getTransaction': ReloadlyUtilitiesGetTransactionByIdResponse200;
	'utilities.listBillers': ReloadlyUtilitiesGetAllBillersResponse200;
	'utilities.listTransactions': ReloadlyUtilitiesGetAllTransactionsResponse200;
	'utilities.payBill': ReloadlyUtilitiesPayBillResponse200;
};

export type ReloadlyCompletedResponse = {
	success: true;
	status: number;
	body?: unknown;
};
export type ReloadlyOperationOutputs = {
	[Id in ReloadlyOperationId]:
		| ReloadlyDocumentedOutputs[Id]
		| ReloadlyCompletedResponse;
};
