// Generated with endpoints/operation-types.ts from Reloadly's OpenAPI spec:
// one entry per operation in reloadly-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { reloadlySchemaEntry } from './openapi-schema';
import { createReloadlyOperation as op } from './operations';

export const reloadlyEndpointsNested = {
	airtime: {
		detectOperator: op('airtime.detectOperator'),
		getBalance: op('airtime.getBalance'),
		getCommission: op('airtime.getCommission'),
		getCountry: op('airtime.getCountry'),
		getFxRate: op('airtime.getFxRate'),
		getNumberPortability: op('airtime.getNumberPortability'),
		getOperator: op('airtime.getOperator'),
		getPromotion: op('airtime.getPromotion'),
		getTopupStatus: op('airtime.getTopupStatus'),
		getTransaction: op('airtime.getTransaction'),
		listCommissions: op('airtime.listCommissions'),
		listCountries: op('airtime.listCountries'),
		listOperators: op('airtime.listOperators'),
		listOperatorsForCountry: op('airtime.listOperatorsForCountry'),
		listPromotions: op('airtime.listPromotions'),
		listPromotionsForCountry: op('airtime.listPromotionsForCountry'),
		listPromotionsForOperator: op('airtime.listPromotionsForOperator'),
		listTransactions: op('airtime.listTransactions'),
		lookupNumberPortability: op('airtime.lookupNumberPortability'),
		sendTopup: op('airtime.sendTopup'),
		sendTopupAsync: op('airtime.sendTopupAsync'),
	},
	giftCards: {
		createOrder: op('giftCards.createOrder'),
		getBalance: op('giftCards.getBalance'),
		getCountry: op('giftCards.getCountry'),
		getDiscount: op('giftCards.getDiscount'),
		getFxRate: op('giftCards.getFxRate'),
		getProduct: op('giftCards.getProduct'),
		getRedeemInstructions: op('giftCards.getRedeemInstructions'),
		getTransaction: op('giftCards.getTransaction'),
		listCategories: op('giftCards.listCategories'),
		listCountries: op('giftCards.listCountries'),
		listDiscounts: op('giftCards.listDiscounts'),
		listProducts: op('giftCards.listProducts'),
		listProductsForCountry: op('giftCards.listProductsForCountry'),
		listRedeemInstructions: op('giftCards.listRedeemInstructions'),
		listTransactions: op('giftCards.listTransactions'),
	},
	utilities: {
		getBalance: op('utilities.getBalance'),
		getTransaction: op('utilities.getTransaction'),
		listBillers: op('utilities.listBillers'),
		listTransactions: op('utilities.listTransactions'),
		payBill: op('utilities.payBill'),
	},
} as const;

export const reloadlyEndpointSchemas = {
	'airtime.detectOperator': reloadlySchemaEntry('airtime.detectOperator'),
	'airtime.getBalance': reloadlySchemaEntry('airtime.getBalance'),
	'airtime.getCommission': reloadlySchemaEntry('airtime.getCommission'),
	'airtime.getCountry': reloadlySchemaEntry('airtime.getCountry'),
	'airtime.getFxRate': reloadlySchemaEntry('airtime.getFxRate'),
	'airtime.getNumberPortability': reloadlySchemaEntry(
		'airtime.getNumberPortability',
	),
	'airtime.getOperator': reloadlySchemaEntry('airtime.getOperator'),
	'airtime.getPromotion': reloadlySchemaEntry('airtime.getPromotion'),
	'airtime.getTopupStatus': reloadlySchemaEntry('airtime.getTopupStatus'),
	'airtime.getTransaction': reloadlySchemaEntry('airtime.getTransaction'),
	'airtime.listCommissions': reloadlySchemaEntry('airtime.listCommissions'),
	'airtime.listCountries': reloadlySchemaEntry('airtime.listCountries'),
	'airtime.listOperators': reloadlySchemaEntry('airtime.listOperators'),
	'airtime.listOperatorsForCountry': reloadlySchemaEntry(
		'airtime.listOperatorsForCountry',
	),
	'airtime.listPromotions': reloadlySchemaEntry('airtime.listPromotions'),
	'airtime.listPromotionsForCountry': reloadlySchemaEntry(
		'airtime.listPromotionsForCountry',
	),
	'airtime.listPromotionsForOperator': reloadlySchemaEntry(
		'airtime.listPromotionsForOperator',
	),
	'airtime.listTransactions': reloadlySchemaEntry('airtime.listTransactions'),
	'airtime.lookupNumberPortability': reloadlySchemaEntry(
		'airtime.lookupNumberPortability',
	),
	'airtime.sendTopup': reloadlySchemaEntry('airtime.sendTopup'),
	'airtime.sendTopupAsync': reloadlySchemaEntry('airtime.sendTopupAsync'),
	'giftCards.createOrder': reloadlySchemaEntry('giftCards.createOrder'),
	'giftCards.getBalance': reloadlySchemaEntry('giftCards.getBalance'),
	'giftCards.getCountry': reloadlySchemaEntry('giftCards.getCountry'),
	'giftCards.getDiscount': reloadlySchemaEntry('giftCards.getDiscount'),
	'giftCards.getFxRate': reloadlySchemaEntry('giftCards.getFxRate'),
	'giftCards.getProduct': reloadlySchemaEntry('giftCards.getProduct'),
	'giftCards.getRedeemInstructions': reloadlySchemaEntry(
		'giftCards.getRedeemInstructions',
	),
	'giftCards.getTransaction': reloadlySchemaEntry('giftCards.getTransaction'),
	'giftCards.listCategories': reloadlySchemaEntry('giftCards.listCategories'),
	'giftCards.listCountries': reloadlySchemaEntry('giftCards.listCountries'),
	'giftCards.listDiscounts': reloadlySchemaEntry('giftCards.listDiscounts'),
	'giftCards.listProducts': reloadlySchemaEntry('giftCards.listProducts'),
	'giftCards.listProductsForCountry': reloadlySchemaEntry(
		'giftCards.listProductsForCountry',
	),
	'giftCards.listRedeemInstructions': reloadlySchemaEntry(
		'giftCards.listRedeemInstructions',
	),
	'giftCards.listTransactions': reloadlySchemaEntry(
		'giftCards.listTransactions',
	),
	'utilities.getBalance': reloadlySchemaEntry('utilities.getBalance'),
	'utilities.getTransaction': reloadlySchemaEntry('utilities.getTransaction'),
	'utilities.listBillers': reloadlySchemaEntry('utilities.listBillers'),
	'utilities.listTransactions': reloadlySchemaEntry(
		'utilities.listTransactions',
	),
	'utilities.payBill': reloadlySchemaEntry('utilities.payBill'),
} satisfies RequiredPluginEndpointSchemas<typeof reloadlyEndpointsNested>;

export const reloadlyEndpointMeta = {
	'airtime.detectOperator': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a mobile number by making a request using the mobile number and the ISO code of the country where it is registered.',
	},
	'airtime.getBalance': {
		riskLevel: 'read',
		description: "Retrieve the details of your account's balance.",
	},
	'airtime.getCommission': {
		riskLevel: 'read',
		description:
			"Retrieve the details of a discount being offered by an operator by making a request with the operator's identification number.",
	},
	'airtime.getCountry': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a country by making a request with its ISO code.',
	},
	'airtime.getFxRate': {
		riskLevel: 'read',
		description:
			'Retrieve the foreign exchange rate details of an operator by making a request with its identification number.',
	},
	'airtime.getNumberPortability': {
		riskLevel: 'destructive',
		description:
			'The GET method receives the mobile number and the given ISO code of the country where the mobile number is registered as path parameters to make this request. A developer may make use of the GET method when retrieving the details of a number under the following circumstances &#9679; &nbsp; The number details to be retrieved need to be cached. &#9679; &nbsp; The number details to be retrieved are not sensitive - this is determined by the use case involved. &#9679; &nbsp; Details for a single mobile number are required.',
	},
	'airtime.getOperator': {
		riskLevel: 'read',
		description:
			'Retrieve the details of an operator by making a request with its identification number.',
	},
	'airtime.getPromotion': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a promotion by making a request with its identification number.',
	},
	'airtime.getTopupStatus': {
		riskLevel: 'read',
		description:
			'Retrieve the real-time status of a top-up by making a request with its identification number.',
	},
	'airtime.getTransaction': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a top-up transaction by making a request with its identification number.',
	},
	'airtime.listCommissions': {
		riskLevel: 'read',
		description:
			'Retrieve the details of every discount being issued by all the airtime and data operators available on Reloadly.',
	},
	'airtime.listCountries': {
		riskLevel: 'read',
		description:
			'Retrieve the details of every country where a top-up can be made.',
	},
	'airtime.listOperators': {
		riskLevel: 'read',
		description:
			'Retrieve the details of every operator that can be used to send or receive a top-up.',
	},
	'airtime.listOperatorsForCountry': {
		riskLevel: 'read',
		description:
			"Retrieve the details of all the operators within a particular country by making a request with the country's ISO code.",
	},
	'airtime.listPromotions': {
		riskLevel: 'read',
		description:
			'Retrieve the details of every promotion being issued by any operator available on Reloadly.',
	},
	'airtime.listPromotionsForCountry': {
		riskLevel: 'read',
		description:
			'Retrieve the details of every promotion going on in a country by making a request with its ISO code.',
	},
	'airtime.listPromotionsForOperator': {
		riskLevel: 'read',
		description:
			"Retrieve the details of every promotion being ofered by an operator by making a request with the operator's identification number.",
	},
	'airtime.listTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve the details of every top-up transaction carried out on your Reloadly account.',
	},
	'airtime.lookupNumberPortability': {
		riskLevel: 'destructive',
		description:
			'The POST method receives the mobile number and the given ISO code of the country where the mobile number is registered as body parameters to make this request. A developer may make use of the POST method when retrieving the details of a number under the following conditions &#9679; &nbsp; The number details to be retrieved are not to be stored or cached. &#9679; &nbsp; The number details to be retrieved are sensitive and need to be protected. &#9679; &nbsp; Details for multiple mobile numbers are required.',
	},
	'airtime.sendTopup': {
		riskLevel: 'destructive',
		description:
			'Recharge a mobile number with airtime or data by making a request with its operator details.',
	},
	'airtime.sendTopupAsync': {
		riskLevel: 'destructive',
		description:
			'This endpoint helps users by returning a transactionId for every top-up transaction made. This ID can then be used to requery the transaction and get its real-time status. This guide provides more information on how to work with async top-ups.',
	},
	'giftCards.createOrder': {
		riskLevel: 'destructive',
		description:
			'Order a gift card product by making a request with its details.',
	},
	'giftCards.getBalance': {
		riskLevel: 'read',
		description: "Retrieve the details of your account's balance.",
	},
	'giftCards.getCountry': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a country by making a request with its ISO code.',
	},
	'giftCards.getDiscount': {
		riskLevel: 'read',
		description:
			"Retrieve the discount details of a giftcard product by making a request with the product's identification number.",
	},
	'giftCards.getFxRate': {
		riskLevel: 'read',
		description:
			'Retrieve the foreign exchange rate details of a product by making a request with its product ID.',
	},
	'giftCards.getProduct': {
		riskLevel: 'read',
		description:
			"Retrieve the details of a giftcard product by making a request with the gift card product's identification number.",
	},
	'giftCards.getRedeemInstructions': {
		riskLevel: 'read',
		description:
			'Retrieve the redeem instruction details of a gift card product by making a request with its product ID.',
	},
	'giftCards.getTransaction': {
		riskLevel: 'read',
		description:
			'Retrieve information on a gift card transaction by making a request with its transaction identification number.',
	},
	'giftCards.listCategories': {
		riskLevel: 'read',
		description: 'Retrieve the details of every gift card category.',
	},
	'giftCards.listCountries': {
		riskLevel: 'read',
		description:
			'Retrieve the details of every country where a gift card order can be made.',
	},
	'giftCards.listDiscounts': {
		riskLevel: 'read',
		description:
			'Retrieve the details of all available discounts on gift card products that can be purchased on Reloadly.',
	},
	'giftCards.listProducts': {
		riskLevel: 'read',
		description:
			'Retrieve the details of every gift card product that can be purchased on Reloadly. Note that a gift card product may have one or more brands attached to it. For example, an Amazon gift card product may have Amazon UK and Amazon US as two brands attached to the Amazon product.',
	},
	'giftCards.listProductsForCountry': {
		riskLevel: 'read',
		description:
			"Retrieve the details of every giftcard product available to a country by making a request with the country's ISO code.",
	},
	'giftCards.listRedeemInstructions': {
		riskLevel: 'read',
		description:
			'Retrieve the redeem instruction details of every gift card product that can be purchased via Reloadly.',
	},
	'giftCards.listTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve information on all gift card transactions made on an account.',
	},
	'utilities.getBalance': {
		riskLevel: 'read',
		description: "Retrieve the details of your account's balance.",
	},
	'utilities.getTransaction': {
		riskLevel: 'read',
		description:
			"Retrieve the details of a utility payment by making a request with the payment's identification number.",
	},
	'utilities.listBillers': {
		riskLevel: 'read',
		description:
			'Retrieve the details of every utility payment service / biller you can access via Reloadly.',
	},
	'utilities.listTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve information on all utility payment transactions made on your account. Results can be paginated for your convenience.',
	},
	'utilities.payBill': {
		riskLevel: 'destructive',
		description:
			'Make a utility payment with a biller. A payment is synonymous to a transaction.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof reloadlyEndpointsNested>;
