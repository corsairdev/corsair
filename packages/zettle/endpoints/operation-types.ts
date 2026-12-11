// Generated from Zettle's OpenAPI spec (https://github.com/iZettle/api-documentation/blob/master/,
// fetched 2026-12-11); zettle-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type ZettleJsonValue =
	| null
	| boolean
	| number
	| string
	| ZettleJsonValue[]
	| { [key: string]: ZettleJsonValue | undefined };

export const ZETTLE_OPERATION_IDS = [
	'account.get',
	'finance.getBalance',
	'finance.getPayoutInfo',
	'finance.listTransactions',
	'inventory.getLocationBalance',
	'inventory.getProductBalance',
	'inventory.getSelectedBalances',
	'inventory.getStoreBalance',
	'inventory.listLocations',
	'inventory.startTracking',
	'inventory.stopTracking',
	'inventory.updateBalance',
	'products.create',
	'products.listCategories',
	'products.update',
	'purchases.get',
	'purchases.list',
	'subscriptions.delete',
	'subscriptions.list',
] as const;

export type ZettleOperationId = (typeof ZETTLE_OPERATION_IDS)[number];

export type ZettleOperationInputs = {
	'account.get': Record<string, never>;
	'finance.getBalance': {
		/** The type of a merchant's Zettle account. You can use one of the following account types: - PRELIMINARY account where transactions are to be confirmed. - LIQUID account where transactions are to be paid out to the merchant. */
		accountTypeGroup: 'PRELIMINARY' | 'LIQUID';
		/** Used to fetch account balance at a certain point in time. The time is specified in UTC. If this parameter is used, any transaction after that point will be ignored. If not, the balance of all transactions at the current point in time is returned. */
		at?: string;
	};
	'finance.getPayoutInfo': {
		/** Used to fetch payouts at a certain point in time. The time is specified in UTC. If this parameter is used, any transaction after that time will be ignored. If not, the account balance at the current point in time is returned. */
		at?: string;
	};
	'finance.listTransactions': {
		/** The type of a merchant's Zettle account. You can use one of the following account types: - PRELIMINARY account where transactions are to be confirmed. - LIQUID account where transactions are to be paid out to the merchant. */
		accountTypeGroup: 'PRELIMINARY' | 'LIQUID';
		/** The start time in UTC (inclusive) from when the transactions will be fetched. */
		start: string;
		/** The end time in UTC (exclusive) before when the transactions will be fetched. */
		end: string;
		/** Specifies the transaction types to fetch. Multiple transaction types can be specified. Available transaction types are: | Transaction type | Description | Applicable for account type | |-------------------------|-------------|-----------------------------| | ADJUSTMENT | A bookkeeping adjustment… */
		includeTransactionType?: Array<
			| 'ADJUSTMENT'
			| 'ADVANCE'
			| 'ADVANCE_DOWNPAYMENT'
			| 'ADVANCE_FEE_DOWNPAYMENT'
			| 'CASHBACK'
			| 'FAILED_PAYOUT'
			| 'FROZEN_FUNDS'
			| 'INVOICE_PAYMENT'
			| 'INVOICE_PAYMENT_FEE'
			| 'PAYMENT'
			| 'PAYMENT_FEE'
			| 'PAYMENT_PAYOUT'
			| 'PAYOUT'
		>;
		/** The maximum number of transactions to return in a response. You must specify limit with any integer greater than 0. To avoid a big dataset in a response, use limit and offset together to set response pagination. For example, to return only three transactions at a time from a collection of… */
		limit?: number;
		/** The number of transactions to skip before beginning to return in a response. You must specify offset with any integer greater than or equal to 0. Use limit and offset together to set pagination on the response to avoid returning a big dataset. */
		offset?: number;
	};
	'inventory.getLocationBalance': {
		/** Identifier issued by or recorded in Zettle. */
		locationUuid: string;
	};
	'inventory.getProductBalance': {
		/** Identifier issued by or recorded in Zettle. */
		locationUuid: string;
		/** Identifier issued by or recorded in Zettle. */
		productUuid: string;
	};
	'inventory.getSelectedBalances': {
		locationType: 'STORE' | 'SOLD' | 'BIN' | 'SUPPLIER';
		productUuids: Array<string>;
	};
	'inventory.getStoreBalance': Record<string, never>;
	'inventory.listLocations': Record<string, never>;
	'inventory.startTracking': {
		/** Identifier issued by or recorded in Zettle. */
		productUuid: string;
	};
	'inventory.stopTracking': {
		/** Identifier issued by or recorded in Zettle. */
		productUuid: string;
	};
	'inventory.updateBalance': {
		changes: Array<{
			/** Identifier issued by or recorded in Zettle. */
			productUuid: string;
			/** Identifier issued by or recorded in Zettle. */
			variantUuid: string;
			/** Identifier issued by or recorded in Zettle. */
			fromLocationUuid: string;
			/** Identifier issued by or recorded in Zettle. */
			toLocationUuid: string;
			change: number;
		}>;
		/** Identifier issued by or recorded in Zettle. */
		returnBalanceForLocationUuid?: string;
		/** Identifier issued by or recorded in Zettle. */
		externalUuid?: string;
	};
	'products.create': {
		/** Identifier issued by or recorded in Zettle. */
		uuid: string;
		name: string;
		description?: string | null;
		presentation?: {
			imageUrl?: string | null;
		};
		variants: Array<{
			/** Identifier issued by or recorded in Zettle. */
			uuid: string;
			name?: string;
			description?: string | null;
			sku?: string | null;
			barcode?: string | null;
			price?: {
				amount: number;
				currencyId: string;
			} | null;
			costPrice?: {
				amount: number;
				currencyId: string;
			} | null;
			vatPercentage?: string | null;
			options?: Array<{
				name: string;
				value: string;
			}>;
		}>;
		vatPercentage?: string | null;
		category?: {
			/** Identifier issued by or recorded in Zettle. */
			uuid: string;
			name: string;
		};
		variantOptionDefinitions?: {
			definitions: Array<{
				name: string;
				properties: Array<{
					value: string;
				}>;
			}>;
		};
	};
	'products.listCategories': Record<string, never>;
	'products.update': {
		/** Identifier issued by or recorded in Zettle. */
		productUuid: string;
		name?: string;
		description?: string | null;
		presentation?: {
			imageUrl?: string | null;
		};
		variants?: Array<{
			/** Identifier issued by or recorded in Zettle. */
			uuid: string;
			name?: string;
			description?: string | null;
			sku?: string | null;
			barcode?: string | null;
			price?: {
				amount: number;
				currencyId: string;
			} | null;
			costPrice?: {
				amount: number;
				currencyId: string;
			} | null;
			vatPercentage?: string | null;
			options?: Array<{
				name: string;
				value: string;
			}>;
		}>;
		vatPercentage?: string | null;
		category?: {
			/** Identifier issued by or recorded in Zettle. */
			uuid: string;
			name: string;
		};
		variantOptionDefinitions?: {
			definitions: Array<{
				name: string;
				properties: Array<{
					value: string;
				}>;
			}>;
		};
	};
	'purchases.get': {
		/** Identifier issued by or recorded in Zettle. */
		purchaseUuid: string;
	};
	'purchases.list': {
		lastPurchaseHash?: string;
		startDate?: string;
		endDate?: string;
		limit?: number;
		descending?: boolean;
	};
	'subscriptions.delete': {
		/** Identifier issued by or recorded in Zettle. */
		subscriptionUuid: string;
	};
	'subscriptions.list': Record<string, never>;
};

export type ZettleOperationOutputs = {
	'account.get': {
		/** Identifier issued by or recorded in Zettle. */
		uuid?: string | null;
		/** Identifier issued by or recorded in Zettle. */
		organizationUuid?: string | null;
	};
	'finance.getBalance': {
		/** The account balance in the currency's smallest unit. For example, 300 with currency GBP is £3. It can be negative when refunds are greater than sales. */
		totalBalance?: number | null;
		/** The currency of the account. For example, GBP. */
		currencyId?: string | null;
	};
	'finance.getPayoutInfo': {
		/** The account balance in the currency's smallest unit. For example, 300 with currency GBP is £3. It can be negative when refunds are greater than sales. */
		totalBalance?: number | null;
		/** The currency of the account. For example, GBP. */
		currencyId?: string | null;
		/** The amount of money to be paid out to the merchant in the currency's smallest unit. For example, 300 with currency GBP is £3. */
		nextPayoutAmount?: number | null;
		/** The amount of discounts that remain in merchant's vouchers in the currency's smallest unit. The vouchers are offered by Zettle. For example, a merchant has a voucher worthy £100 from a Zettle marketing campaign. For a transaction of £200, Zettle will subtract £2 as transaction fee on the… */
		discountRemaining?: number | null;
		/** The period between each payout that is set by the merchant. It can be DAILY, WEEKLY or MONTHLY. */
		periodicity?: string | null;
	};
	'finance.listTransactions': Array<{
		/** The time when a transaction is made in the merchant's Zettle account. It's not the timestamp when a card transaction or a purchase was made. For example, transactions in the merchant's liquid account may take effect hours after card transactions or purchases take place. */
		timestamp?: string | null;
		/** The amount of money of a transaction in the currency's smallest unit. For example, 300 with currency GBP is £3. Depending on the transaction and the transaction type, the amount can be negative. One example for this is the PAYMENT transaction type in the case of a refund. */
		amount?: string | null;
		/** The transaction type. */
		originatorTransactionType?: string | null;
		/** The identifier of the originating transaction as UUID version 1. */
		originatorTransactionUuid?: string | null;
	}>;
	'inventory.getLocationBalance': {
		/** Identifier issued by or recorded in Zettle. */
		locationUuid?: string | null;
		trackedProducts?: Array<string> | null;
		variants?: Array<{
			/** Identifier issued by or recorded in Zettle. */
			locationUuid?: string | null;
			locationType?: string | null;
			/** Identifier issued by or recorded in Zettle. */
			productUuid?: string | null;
			/** Identifier issued by or recorded in Zettle. */
			variantUuid?: string | null;
			balance?: (number | string) | null;
		}> | null;
		latest?: number | null;
	};
	'inventory.getProductBalance': {
		/** Identifier issued by or recorded in Zettle. */
		locationUuid?: string | null;
		trackedProducts?: Array<string> | null;
		variants?: Array<{
			/** Identifier issued by or recorded in Zettle. */
			locationUuid?: string | null;
			locationType?: string | null;
			/** Identifier issued by or recorded in Zettle. */
			productUuid?: string | null;
			/** Identifier issued by or recorded in Zettle. */
			variantUuid?: string | null;
			balance?: (number | string) | null;
		}> | null;
		latest?: number | null;
	};
	'inventory.getSelectedBalances': {
		/** Identifier issued by or recorded in Zettle. */
		locationUuid?: string | null;
		trackedProducts?: Array<string> | null;
		variants?: Array<{
			/** Identifier issued by or recorded in Zettle. */
			locationUuid?: string | null;
			locationType?: string | null;
			/** Identifier issued by or recorded in Zettle. */
			productUuid?: string | null;
			/** Identifier issued by or recorded in Zettle. */
			variantUuid?: string | null;
			balance?: (number | string) | null;
		}> | null;
		latest?: number | null;
	};
	'inventory.getStoreBalance': {
		/** Identifier issued by or recorded in Zettle. */
		locationUuid?: string | null;
		trackedProducts?: Array<string> | null;
		variants?: Array<{
			/** Identifier issued by or recorded in Zettle. */
			locationUuid?: string | null;
			locationType?: string | null;
			/** Identifier issued by or recorded in Zettle. */
			productUuid?: string | null;
			/** Identifier issued by or recorded in Zettle. */
			variantUuid?: string | null;
			balance?: (number | string) | null;
		}> | null;
		latest?: number | null;
	};
	'inventory.listLocations': Array<{
		/** Identifier issued by or recorded in Zettle. */
		uuid?: string | null;
		type?: string | null;
		name?: string | null;
	}>;
	'inventory.startTracking': {
		/** Identifier issued by or recorded in Zettle. */
		locationUuid?: string | null;
		trackedProducts?: Array<string> | null;
		variants?: Array<{
			/** Identifier issued by or recorded in Zettle. */
			locationUuid?: string | null;
			locationType?: string | null;
			/** Identifier issued by or recorded in Zettle. */
			productUuid?: string | null;
			/** Identifier issued by or recorded in Zettle. */
			variantUuid?: string | null;
			balance?: (number | string) | null;
		}> | null;
		latest?: number | null;
	};
	'inventory.stopTracking': {
		/** Zettle accepted the call; it answered with no body. */
		success: true;
	};
	'inventory.updateBalance': {
		/** Identifier issued by or recorded in Zettle. */
		locationUuid?: string | null;
		trackedProducts?: Array<string> | null;
		variants?: Array<{
			/** Identifier issued by or recorded in Zettle. */
			locationUuid?: string | null;
			locationType?: string | null;
			/** Identifier issued by or recorded in Zettle. */
			productUuid?: string | null;
			/** Identifier issued by or recorded in Zettle. */
			variantUuid?: string | null;
			balance?: (number | string) | null;
		}> | null;
		latest?: number | null;
	};
	'products.create': {
		/** Zettle accepted the call; it answered with no body. */
		success: true;
	};
	'products.listCategories': {
		categories?: Array<{
			/** Identifier issued by or recorded in Zettle. */
			uuid?: string | null;
			name?: string | null;
		}> | null;
	};
	'products.update': {
		/** Zettle accepted the call; it answered with no body. */
		success: true;
	};
	'purchases.get': {
		/** Identifier issued by or recorded in Zettle. */
		purchaseUUID?: string | null;
		/** Identifier issued by or recorded in Zettle. */
		purchaseUuid?: string | null;
		purchaseNumber?: number | null;
		amount?: number | null;
		vatAmount?: number | null;
		currency?: string | null;
		timestamp?: string | null;
		products?: Array<Record<string, ZettleJsonValue>> | null;
		payments?: Array<Record<string, ZettleJsonValue>> | null;
	};
	'purchases.list': {
		purchases?: Array<{
			/** Identifier issued by or recorded in Zettle. */
			purchaseUUID?: string | null;
			/** Identifier issued by or recorded in Zettle. */
			purchaseUuid?: string | null;
			purchaseNumber?: number | null;
			amount?: number | null;
			vatAmount?: number | null;
			currency?: string | null;
			timestamp?: string | null;
			products?: Array<Record<string, ZettleJsonValue>> | null;
			payments?: Array<Record<string, ZettleJsonValue>> | null;
		}> | null;
		firstPurchaseHash?: string | null;
		lastPurchaseHash?: string | null;
		linkUrls?: Array<string> | null;
	};
	'subscriptions.delete': {
		/** Zettle accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.list': Array<{
		/** Identifier issued by or recorded in Zettle. */
		uuid?: string | null;
		transportName?: string | null;
		eventNames?: Array<string> | null;
		updated?: string | null;
		destination?: string | null;
		status?: string | null;
	}>;
};
