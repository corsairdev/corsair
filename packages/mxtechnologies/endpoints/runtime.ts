import type { z } from 'zod';
import type {
	MXTechnologiesEnvironment,
	MXTechnologiesRequestOptions,
} from '../client';
import { makeMXTechnologiesRequest } from '../client';
import type {
	MXTechnologiesEndpointInputs,
	MXTechnologiesEndpointOutputs,
} from './types';

type MXOperationRequestOptions = Omit<
	MXTechnologiesRequestOptions,
	'method' | 'environment'
>;
type MXOperationDefinition<K extends keyof MXTechnologiesEndpointInputs> = {
	method: MXTechnologiesRequestOptions['method'];
	route: string;
	requestOptions: (
		input: MXTechnologiesEndpointInputs[K],
	) => MXOperationRequestOptions;
};

function includesArrayQuery<T extends { includes?: string[] }>(
	query: T | undefined,
) {
	if (!query?.includes?.length) return query;
	const { includes, ...rest } = query;
	return { ...rest, 'includes[]': includes };
}

export const MXTechnologiesOperationDefinitions = {
	achReturnsReadACHReturn: {
		method: 'GET',
		route: '/ach_returns/{ach_return_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['achReturnsReadACHReturn'],
		) => ({ path: input.path }),
	},
	achReturnsListACHReturns: {
		method: 'GET',
		route: '/ach_returns',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['achReturnsListACHReturns'],
		) => ({ query: input.query }),
	},
	achReturnsCreateACHReturn: {
		method: 'POST',
		route: '/ach_returns',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['achReturnsCreateACHReturn'],
		) => ({ body: input.body }),
	},
	categoriesListDefaultCategories: {
		method: 'GET',
		route: '/categories/default',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['categoriesListDefaultCategories'],
		) => ({ query: input.query }),
	},
	categoriesReadDefaultCategory: {
		method: 'GET',
		route: '/categories/{category_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['categoriesReadDefaultCategory'],
		) => ({ path: input.path }),
	},
	dataExchangeListUsers: {
		method: 'GET',
		route: '/data_exchange/users',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeListUsers'],
		) => ({ query: input.query, headers: input.headers }),
	},
	dataExchangeReadUser: {
		method: 'GET',
		route: '/data_exchange/users/{user_identifier}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeReadUser'],
		) => ({ path: input.path, headers: input.headers }),
	},
	dataExchangeListAccounts: {
		method: 'GET',
		route: '/data_exchange/users/{user_identifier}/accounts',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeListAccounts'],
		) => ({ path: input.path, query: input.query, headers: input.headers }),
	},
	dataExchangeReadAccount: {
		method: 'GET',
		route: '/data_exchange/users/{user_identifier}/accounts/{account_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeReadAccount'],
		) => ({ path: input.path, headers: input.headers }),
	},
	dataExchangeReadAccountPerMember: {
		method: 'GET',
		route:
			'/data_exchange/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeReadAccountPerMember'],
		) => ({ path: input.path, headers: input.headers }),
	},
	dataExchangeListGrantsByIssuer: {
		method: 'GET',
		route: '/data_exchange/issuer/{issuer_client_guid}/grants',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeListGrantsByIssuer'],
		) => ({ path: input.path, query: input.query }),
	},
	dataExchangeReadGrant: {
		method: 'GET',
		route: '/data_exchange/grant',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeReadGrant'],
		) => ({ query: input.query }),
	},
	dataExchangeListGrantsByGrantee: {
		method: 'GET',
		route: '/data_exchange/grantee/{grantee_client_guid}/grants',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeListGrantsByGrantee'],
		) => ({ path: input.path, query: input.query }),
	},
	dataExchangeCreateToken: {
		method: 'POST',
		route:
			'/data_exchange/grantee/{grantee_client_guid}/grants/{grant_guid}/token',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeCreateToken'],
		) => ({ path: input.path }),
	},
	dataExchangeListTransactionsByUser: {
		method: 'GET',
		route: '/data_exchange/users/{user_identifier}/transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeListTransactionsByUser'],
		) => ({ path: input.path, query: input.query, headers: input.headers }),
	},
	dataExchangeListTransactionsByAccount: {
		method: 'GET',
		route:
			'/data_exchange/users/{user_identifier}/accounts/{account_guid}/transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeListTransactionsByAccount'],
		) => ({ path: input.path, query: input.query, headers: input.headers }),
	},
	dataExchangeListTransactionsByAccountPerMember: {
		method: 'GET',
		route:
			'/data_exchange/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeListTransactionsByAccountPerMember'],
		) => ({ path: input.path, query: input.query, headers: input.headers }),
	},
	dataExchangeReadTransaction: {
		method: 'GET',
		route:
			'/data_exchange/users/{user_identifier}/transactions/{transaction_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeReadTransaction'],
		) => ({ path: input.path, headers: input.headers }),
	},
	dataExchangeReadTransactionByAccountPerMember: {
		method: 'GET',
		route:
			'/data_exchange/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['dataExchangeReadTransactionByAccountPerMember'],
		) => ({ path: input.path, headers: input.headers }),
	},
	institutionsListInstitutions: {
		method: 'GET',
		route: '/institutions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['institutionsListInstitutions'],
		) => ({ query: includesArrayQuery(input.query) }),
	},
	institutionsListFavoriteInstitutions: {
		method: 'GET',
		route: '/institutions/favorites',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['institutionsListFavoriteInstitutions'],
		) => ({ query: input.query }),
	},
	institutionsReadInstitution: {
		method: 'GET',
		route: '/institutions/{institution_identifier}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['institutionsReadInstitution'],
		) => ({ path: input.path, query: includesArrayQuery(input.query) }),
	},
	institutionsListInstitutionCredentials: {
		method: 'GET',
		route: '/institutions/{institution_identifier}/credentials',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['institutionsListInstitutionCredentials'],
		) => ({ path: input.path, query: input.query }),
	},
	merchantsReadMerchantLocation: {
		method: 'GET',
		route: '/merchant_locations/{merchant_location_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['merchantsReadMerchantLocation'],
		) => ({ path: input.path }),
	},
	merchantsListMerchants: {
		method: 'GET',
		route: '/merchants',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['merchantsListMerchants'],
		) => ({ query: input.query }),
	},
	merchantsReadMerchant: {
		method: 'GET',
		route: '/merchants/{merchant_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['merchantsReadMerchant'],
		) => ({ path: input.path }),
	},
	transactionsEnhanceTransactions: {
		method: 'POST',
		route: '/transactions/enhance',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsEnhanceTransactions'],
		) => ({ body: input.body }),
	},
	usersListUsers: {
		method: 'GET',
		route: '/users',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['usersListUsers'],
		) => ({ query: input.query }),
	},
	usersCreateUser: {
		method: 'POST',
		route: '/users',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['usersCreateUser'],
		) => ({ body: input.body }),
	},
	usersReadUser: {
		method: 'GET',
		route: '/users/{user_identifier}',
		requestOptions: (input: MXTechnologiesEndpointInputs['usersReadUser']) => ({
			path: input.path,
		}),
	},
	usersUpdateUser: {
		method: 'PUT',
		route: '/users/{user_identifier}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['usersUpdateUser'],
		) => ({ path: input.path, body: input.body }),
	},
	usersDeleteUser: {
		method: 'DELETE',
		route: '/users/{user_identifier}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['usersDeleteUser'],
		) => ({ path: input.path }),
	},
	accountsListUserAccounts: {
		method: 'GET',
		route: '/users/{user_identifier}/accounts',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsListUserAccounts'],
		) => ({ path: input.path, query: input.query }),
	},
	accountsCreateManualAccount: {
		method: 'POST',
		route: '/users/{user_identifier}/accounts',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsCreateManualAccount'],
		) => ({ path: input.path, body: input.body }),
	},
	accountsReadAccount: {
		method: 'GET',
		route: '/users/{user_guid}/accounts/{account_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsReadAccount'],
		) => ({ path: input.path, query: input.query }),
	},
	accountsDeleteManualAccount: {
		method: 'DELETE',
		route: '/users/{user_guid}/accounts/{account_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsDeleteManualAccount'],
		) => ({ path: input.path, headers: input.headers }),
	},
	accountsListAccountNumbersByAccount: {
		method: 'GET',
		route:
			'/users/{user_identifier}/accounts/{account_identifier}/account_numbers',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsListAccountNumbersByAccount'],
		) => ({ path: input.path, query: input.query }),
	},
	accountsListAccountNumbersByAccountPerMember: {
		method: 'GET',
		route:
			'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/account_numbers',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsListAccountNumbersByAccountPerMember'],
		) => ({ path: input.path, query: input.query }),
	},
	categoriesListDateRangeCategoryTotalsByAccount: {
		method: 'GET',
		route:
			'/users/{user_guid}/accounts/{account_guid}/date_range_category_totals',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['categoriesListDateRangeCategoryTotalsByAccount'],
		) => ({ path: input.path, query: input.query }),
	},
	categoriesListCategoryTotalsByUser: {
		method: 'GET',
		route: '/users/{user_guid}/date_range_category_totals',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['categoriesListCategoryTotalsByUser'],
		) => ({ path: input.path, query: input.query }),
	},
	accountsBlockAccount: {
		method: 'PUT',
		route: '/users/{user_guid}/accounts/{account_guid}/block',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsBlockAccount'],
		) => ({ path: input.path, headers: input.headers }),
	},
	insightsListInsightsByAccount: {
		method: 'GET',
		route: '/users/{user_guid}/accounts/{account_guid}/insights',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['insightsListInsightsByAccount'],
		) => ({ path: input.path, query: input.query }),
	},
	accountsMergeAccounts: {
		method: 'POST',
		route: '/users/{user_guid}/accounts/merge',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsMergeAccounts'],
		) => ({ path: input.path, body: input.body }),
	},
	accountsListAccountBalancesByMonth: {
		method: 'GET',
		route:
			'/users/{user_guid}/accounts/{account_guid}/monthly_account_balances',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsListAccountBalancesByMonth'],
		) => ({ path: input.path, query: input.query }),
	},
	transactionsListTransactions: {
		method: 'GET',
		route: '/users/{user_identifier}/transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsListTransactions'],
		) => ({ path: input.path, query: includesArrayQuery(input.query) }),
	},
	transactionsListTransactionsByAccount: {
		method: 'GET',
		route: '/users/{user_identifier}/accounts/{account_guid}/transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsListTransactionsByAccount'],
		) => ({ path: input.path, query: includesArrayQuery(input.query) }),
	},
	transactionsCreateManualTransaction: {
		method: 'POST',
		route: '/users/{user_identifier}/accounts/{account_guid}/transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsCreateManualTransaction'],
		) => ({ path: input.path, headers: input.headers, body: input.body }),
	},
	transactionsListTransactionsByAccountPerMember: {
		method: 'GET',
		route:
			'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsListTransactionsByAccountPerMember'],
		) => ({ path: input.path, query: includesArrayQuery(input.query) }),
	},
	categoriesListCategories: {
		method: 'GET',
		route: '/users/{user_guid}/categories',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['categoriesListCategories'],
		) => ({ path: input.path, query: input.query }),
	},
	categoriesCreateCategory: {
		method: 'POST',
		route: '/users/{user_guid}/categories',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['categoriesCreateCategory'],
		) => ({ path: input.path, headers: input.headers, body: input.body }),
	},
	categoriesListDefaultCategoriesByUser: {
		method: 'GET',
		route: '/users/{user_guid}/categories/default',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['categoriesListDefaultCategoriesByUser'],
		) => ({ path: input.path, query: input.query }),
	},
	categoriesReadCategory: {
		method: 'GET',
		route: '/users/{user_guid}/categories/{category_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['categoriesReadCategory'],
		) => ({ path: input.path }),
	},
	categoriesUpdateCategory: {
		method: 'PUT',
		route: '/users/{user_guid}/categories/{category_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['categoriesUpdateCategory'],
		) => ({ path: input.path, headers: input.headers, body: input.body }),
	},
	categoriesDeleteCategory: {
		method: 'DELETE',
		route: '/users/{user_guid}/categories/{category_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['categoriesDeleteCategory'],
		) => ({ path: input.path, headers: input.headers }),
	},
	insightsListInsightsUser: {
		method: 'GET',
		route: '/users/{user_guid}/insights',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['insightsListInsightsUser'],
		) => ({ path: input.path, query: input.query }),
	},
	insightsListCategoriesInsight: {
		method: 'GET',
		route: '/users/{user_guid}/insights/{insight_guid}/categories',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['insightsListCategoriesInsight'],
		) => ({ path: input.path, query: input.query }),
	},
	insightsListAccountsInsight: {
		method: 'GET',
		route: '/users/{user_guid}/insights/{insight_guid}/accounts',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['insightsListAccountsInsight'],
		) => ({ path: input.path, query: input.query }),
	},
	insightsListMerchantsInsight: {
		method: 'GET',
		route: '/users/{user_guid}/insights/{insight_guid}/merchants',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['insightsListMerchantsInsight'],
		) => ({ path: input.path, query: input.query }),
	},
	insightsListRepeatingTransactionsInsight: {
		method: 'GET',
		route:
			'/users/{user_identifier}/insights/{insight_guid}/repeating_transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['insightsListRepeatingTransactionsInsight'],
		) => ({ path: input.path, query: input.query }),
	},
	insightsListTransactionsInsight: {
		method: 'GET',
		route: '/users/{user_guid}/insights/{insight_guid}/transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['insightsListTransactionsInsight'],
		) => ({ path: input.path, query: input.query }),
	},
	insightsReadInsightUser: {
		method: 'GET',
		route: '/users/{user_guid}/insights/{insight_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['insightsReadInsightUser'],
		) => ({ path: input.path, query: input.query }),
	},
	insightsUpdateInsight: {
		method: 'PUT',
		route: '/users/{user_guid}/insights/{insight_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['insightsUpdateInsight'],
		) => ({ path: input.path, body: input.body }),
	},
	membersListMembers: {
		method: 'GET',
		route: '/users/{user_identifier}/members',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersListMembers'],
		) => ({ path: input.path, query: input.query }),
	},
	membersCreateMember: {
		method: 'POST',
		route: '/users/{user_identifier}/members',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersCreateMember'],
		) => ({ path: input.path, headers: input.headers, body: input.body }),
	},
	membersReadMember: {
		method: 'GET',
		route: '/users/{user_identifier}/members/{member_identifier}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersReadMember'],
		) => ({ path: input.path, headers: input.headers }),
	},
	membersUpdateMember: {
		method: 'PUT',
		route: '/users/{user_identifier}/members/{member_identifier}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersUpdateMember'],
		) => ({ path: input.path, headers: input.headers, body: input.body }),
	},
	membersDeleteMember: {
		method: 'DELETE',
		route: '/users/{user_identifier}/members/{member_identifier}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersDeleteMember'],
		) => ({ path: input.path }),
	},
	accountsListAccountNumbersByMember: {
		method: 'GET',
		route: '/users/{user_guid}/members/{member_guid}/account_numbers',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsListAccountNumbersByMember'],
		) => ({ path: input.path, query: input.query }),
	},
	accountsListAccountOwnersByMember: {
		method: 'GET',
		route:
			'/users/{user_identifier}/members/{member_identifier}/account_owners',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsListAccountOwnersByMember'],
		) => ({ path: input.path, query: input.query }),
	},
	membersAccountVerification: {
		method: 'POST',
		route:
			'/users/{user_identifier}/members/{member_identifier}/account_verification',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersAccountVerification'],
		) => ({ path: input.path }),
	},
	identityMatchCreateIdentityMatch: {
		method: 'POST',
		route:
			'/users/{user_identifier}/members/{member_identifier}/identity_match',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['identityMatchCreateIdentityMatch'],
		) => ({ path: input.path, body: input.body }),
	},
	accountsListMemberAccounts: {
		method: 'GET',
		route: '/users/{user_identifier}/members/{member_identifier}/accounts',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsListMemberAccounts'],
		) => ({ path: input.path, query: input.query }),
	},
	accountsReadAccountByMember: {
		method: 'GET',
		route:
			'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsReadAccountByMember'],
		) => ({ path: input.path, query: input.query }),
	},
	accountsUpdateAccountByMember: {
		method: 'PUT',
		route:
			'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['accountsUpdateAccountByMember'],
		) => ({ path: input.path, headers: input.headers, body: input.body }),
	},
	membersAggregateAccountBalances: {
		method: 'POST',
		route: '/users/{user_identifier}/members/{member_identifier}/balance',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersAggregateAccountBalances'],
		) => ({ path: input.path }),
	},
	membersListMemberChallenges: {
		method: 'GET',
		route: '/users/{user_identifier}/members/{member_identifier}/challenges',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersListMemberChallenges'],
		) => ({ path: input.path, query: input.query }),
	},
	membersListMemberCredentials: {
		method: 'GET',
		route: '/users/{user_identifier}/members/{member_identifier}/credentials',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersListMemberCredentials'],
		) => ({ path: input.path, query: input.query }),
	},
	investmentHoldingsListHoldingsByMember: {
		method: 'GET',
		route: '/users/{user_guid}/members/{member_guid}/investment_holdings',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['investmentHoldingsListHoldingsByMember'],
		) => ({ path: input.path, query: input.query }),
	},
	investmentHoldingsListHoldings: {
		method: 'GET',
		route: '/users/{user_guid}/investment_holdings',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['investmentHoldingsListHoldings'],
		) => ({ path: input.path, query: input.query }),
	},
	investmentHoldingsReadHolding: {
		method: 'GET',
		route: '/users/{user_guid}/investment_holdings/{holding_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['investmentHoldingsReadHolding'],
		) => ({ path: input.path }),
	},
	investmentHoldingsListHoldingsByAccount: {
		method: 'GET',
		route: '/users/{user_guid}/accounts/{account_guid}/investment_holdings',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['investmentHoldingsListHoldingsByAccount'],
		) => ({ path: input.path, query: input.query }),
	},
	investmentHoldingsDeactivateUser: {
		method: 'GET',
		route: '/users/{user_guid}/investment_holdings_deactivate',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['investmentHoldingsDeactivateUser'],
		) => ({ path: input.path }),
	},
	membersIdentityVerification: {
		method: 'POST',
		route:
			'/users/{user_identifier}/members/{member_identifier}/identity_verification',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersIdentityVerification'],
		) => ({ path: input.path }),
	},
	widgetsCreateOauthAuthorizationUrl: {
		method: 'POST',
		route:
			'/users/{user_identifier}/members/{member_identifier}/oauth/authorization_url',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['widgetsCreateOauthAuthorizationUrl'],
		) => ({ path: input.path, body: input.body }),
	},
	membersResumeAggregation: {
		method: 'PUT',
		route: '/users/{user_identifier}/members/{member_identifier}/resume',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersResumeAggregation'],
		) => ({ path: input.path, body: input.body }),
	},
	statementsListStatementsByMember: {
		method: 'GET',
		route: '/users/{user_identifier}/members/{member_identifier}/statements',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['statementsListStatementsByMember'],
		) => ({ path: input.path, query: input.query }),
	},
	statementsAggregateStatements: {
		method: 'POST',
		route: '/users/{user_identifier}/members/{member_identifier}/statements',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['statementsAggregateStatements'],
		) => ({ path: input.path }),
	},
	statementsReadStatementByMember: {
		method: 'GET',
		route:
			'/users/{user_identifier}/members/{member_identifier}/statements/{statement_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['statementsReadStatementByMember'],
		) => ({ path: input.path }),
	},
	statementsDownloadStatementPDF: {
		method: 'GET',
		route:
			'/users/{user_identifier}/members/{member_identifier}/statements/{statement_guid}.pdf',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['statementsDownloadStatementPDF'],
		) => ({ path: input.path, responseType: 'binary' }),
	},
	membersReadMemberStatus: {
		method: 'GET',
		route: '/users/{user_identifier}/members/{member_identifier}/status',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersReadMemberStatus'],
		) => ({ path: input.path, headers: input.headers }),
	},
	transactionsListTransactionsByMember: {
		method: 'GET',
		route: '/users/{user_identifier}/members/{member_identifier}/transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsListTransactionsByMember'],
		) => ({ path: input.path, query: includesArrayQuery(input.query) }),
	},
	membersAggregateTransactions: {
		method: 'POST',
		route: '/users/{user_identifier}/members/{member_identifier}/transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersAggregateTransactions'],
		) => ({ path: input.path }),
	},
	membersAggregateTransactionHistory: {
		method: 'POST',
		route:
			'/users/{user_identifier}/members/{member_identifier}/transaction_history',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['membersAggregateTransactionHistory'],
		) => ({ path: input.path }),
	},
	spendingPlansListSpendingPlanIterationItems: {
		method: 'GET',
		route:
			'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansListSpendingPlanIterationItems'],
		) => ({ path: input.path, query: input.query }),
	},
	spendingPlansCreateSpendingPlanIterationItem: {
		method: 'POST',
		route:
			'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansCreateSpendingPlanIterationItem'],
		) => ({ path: input.path, body: input.body }),
	},
	spendingPlansListSpendingPlans: {
		method: 'GET',
		route: '/users/{user_guid}/spending_plans',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansListSpendingPlans'],
		) => ({ path: input.path, query: input.query }),
	},
	spendingPlansCreateSpendingPlan: {
		method: 'POST',
		route: '/users/{user_guid}/spending_plans',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansCreateSpendingPlan'],
		) => ({ path: input.path, body: input.body }),
	},
	spendingPlansReadSpendingPlanAccount: {
		method: 'GET',
		route:
			'/users/{user_guid}/spending_plans/{spending_plan_guid}/spending_plan_accounts/{spending_plan_account_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansReadSpendingPlanAccount'],
		) => ({ path: input.path }),
	},
	spendingPlansDeleteSpendingPlanAccount: {
		method: 'DELETE',
		route:
			'/users/{user_guid}/spending_plans/{spending_plan_guid}/spending_plan_accounts/{spending_plan_account_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansDeleteSpendingPlanAccount'],
		) => ({ path: input.path }),
	},
	spendingPlansReadSpendingPlanIterationItem: {
		method: 'GET',
		route:
			'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items/{iteration_item_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansReadSpendingPlanIterationItem'],
		) => ({ path: input.path }),
	},
	spendingPlansUpdateSpendingPlanIterationItem: {
		method: 'PUT',
		route:
			'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items/{iteration_item_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansUpdateSpendingPlanIterationItem'],
		) => ({ path: input.path, body: input.body }),
	},
	spendingPlansDeleteSpendingPlanIterationItem: {
		method: 'DELETE',
		route:
			'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items/{iteration_item_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansDeleteSpendingPlanIterationItem'],
		) => ({ path: input.path }),
	},
	spendingPlansReadSpendingPlanUser: {
		method: 'GET',
		route: '/users/{user_guid}/spending_plans/{spending_plan_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansReadSpendingPlanUser'],
		) => ({ path: input.path }),
	},
	spendingPlansDeleteSpendingPlan: {
		method: 'DELETE',
		route: '/users/{user_guid}/spending_plans/{spending_plan_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansDeleteSpendingPlan'],
		) => ({ path: input.path }),
	},
	spendingPlansListSpendingPlanAccounts: {
		method: 'GET',
		route:
			'/users/{user_guid}/spending_plans/{spending_plan_guid}/spending_plan_accounts',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansListSpendingPlanAccounts'],
		) => ({ path: input.path, query: input.query }),
	},
	spendingPlansListSpendingPlanIterations: {
		method: 'GET',
		route: '/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansListSpendingPlanIterations'],
		) => ({ path: input.path, query: input.query }),
	},
	spendingPlansReadCurrentSpendingPlanIteration: {
		method: 'GET',
		route:
			'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansReadCurrentSpendingPlanIteration'],
		) => ({ path: input.path }),
	},
	spendingPlansReadSpendingPlanIteration: {
		method: 'GET',
		route:
			'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/{iteration_number}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['spendingPlansReadSpendingPlanIteration'],
		) => ({ path: input.path }),
	},
	taggingsListTaggings: {
		method: 'GET',
		route: '/users/{user_guid}/taggings',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['taggingsListTaggings'],
		) => ({ path: input.path, query: input.query }),
	},
	taggingsCreateTagging: {
		method: 'POST',
		route: '/users/{user_guid}/taggings',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['taggingsCreateTagging'],
		) => ({ path: input.path, body: input.body }),
	},
	taggingsReadTagging: {
		method: 'GET',
		route: '/users/{user_guid}/taggings/{tagging_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['taggingsReadTagging'],
		) => ({ path: input.path }),
	},
	taggingsUpdateTagging: {
		method: 'PUT',
		route: '/users/{user_guid}/taggings/{tagging_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['taggingsUpdateTagging'],
		) => ({ path: input.path, body: input.body }),
	},
	taggingsDeleteTagging: {
		method: 'DELETE',
		route: '/users/{user_guid}/taggings/{tagging_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['taggingsDeleteTagging'],
		) => ({ path: input.path }),
	},
	tagsListTags: {
		method: 'GET',
		route: '/users/{user_guid}/tags',
		requestOptions: (input: MXTechnologiesEndpointInputs['tagsListTags']) => ({
			path: input.path,
			query: input.query,
		}),
	},
	tagsCreateTag: {
		method: 'POST',
		route: '/users/{user_guid}/tags',
		requestOptions: (input: MXTechnologiesEndpointInputs['tagsCreateTag']) => ({
			path: input.path,
			body: input.body,
		}),
	},
	tagsReadTag: {
		method: 'GET',
		route: '/users/{user_guid}/tags/{tag_guid}',
		requestOptions: (input: MXTechnologiesEndpointInputs['tagsReadTag']) => ({
			path: input.path,
		}),
	},
	tagsUpdateTag: {
		method: 'PUT',
		route: '/users/{user_guid}/tags/{tag_guid}',
		requestOptions: (input: MXTechnologiesEndpointInputs['tagsUpdateTag']) => ({
			path: input.path,
			body: input.body,
		}),
	},
	tagsDeleteTag: {
		method: 'DELETE',
		route: '/users/{user_guid}/tags/{tag_guid}',
		requestOptions: (input: MXTechnologiesEndpointInputs['tagsDeleteTag']) => ({
			path: input.path,
		}),
	},
	transactionsListTransactionsByTag: {
		method: 'GET',
		route: '/users/{user_identifier}/tags/{tag_guid}/transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsListTransactionsByTag'],
		) => ({ path: input.path, query: includesArrayQuery(input.query) }),
	},
	transactionRulesListTransactionRules: {
		method: 'GET',
		route: '/users/{user_guid}/transaction_rules',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionRulesListTransactionRules'],
		) => ({ path: input.path, query: input.query }),
	},
	transactionRulesCreateTransactionRule: {
		method: 'POST',
		route: '/users/{user_guid}/transaction_rules',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionRulesCreateTransactionRule'],
		) => ({ path: input.path, body: input.body }),
	},
	transactionRulesReadTransactionRule: {
		method: 'GET',
		route: '/users/{user_guid}/transaction_rules/{transaction_rule_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionRulesReadTransactionRule'],
		) => ({ path: input.path }),
	},
	transactionRulesUpdateTransactionRule: {
		method: 'PUT',
		route: '/users/{user_guid}/transaction_rules/{transaction_rule_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionRulesUpdateTransactionRule'],
		) => ({ path: input.path, body: input.body }),
	},
	transactionRulesDeleteTransactionRule: {
		method: 'DELETE',
		route: '/users/{user_guid}/transaction_rules/{transaction_rule_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionRulesDeleteTransactionRule'],
		) => ({ path: input.path }),
	},
	transactionsReadTransaction: {
		method: 'GET',
		route: '/users/{user_guid}/transactions/{transaction_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsReadTransaction'],
		) => ({ path: input.path, query: includesArrayQuery(input.query) }),
	},
	transactionsUpdateTransaction: {
		method: 'PUT',
		route: '/users/{user_guid}/transactions/{transaction_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsUpdateTransaction'],
		) => ({ path: input.path, body: input.body }),
	},
	transactionsDeleteManualTransactions: {
		method: 'DELETE',
		route: '/users/{user_guid}/transactions/{transaction_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsDeleteManualTransactions'],
		) => ({ path: input.path }),
	},
	transactionsReadTransactionByAccount: {
		method: 'GET',
		route:
			'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsReadTransactionByAccount'],
		) => ({ path: input.path, query: includesArrayQuery(input.query) }),
	},
	transactionsUpdateTransactionByAccount: {
		method: 'PUT',
		route:
			'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsUpdateTransactionByAccount'],
		) => ({ path: input.path, body: input.body }),
	},
	widgetsRequestWidgetURL: {
		method: 'POST',
		route: '/users/{user_identifier}/widget_urls',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['widgetsRequestWidgetURL'],
		) => ({ path: input.path, headers: input.headers, body: input.body }),
	},
	budgetsAutoGenerateBudgets: {
		method: 'POST',
		route: '/users/{user_guid}/budgets/generate',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['budgetsAutoGenerateBudgets'],
		) => ({ path: input.path }),
	},
	budgetsListAllBudgets: {
		method: 'GET',
		route: '/users/{user_guid}/budgets',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['budgetsListAllBudgets'],
		) => ({ path: input.path, query: input.query }),
	},
	budgetsCreateBudget: {
		method: 'POST',
		route: '/users/{user_guid}/budgets',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['budgetsCreateBudget'],
		) => ({ path: input.path, headers: input.headers, body: input.body }),
	},
	budgetsReadSpecificBudget: {
		method: 'GET',
		route: '/users/{user_guid}/budgets/{budget_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['budgetsReadSpecificBudget'],
		) => ({ path: input.path }),
	},
	budgetsUpdateSpecificBudget: {
		method: 'PUT',
		route: '/users/{user_guid}/budgets/{budget_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['budgetsUpdateSpecificBudget'],
		) => ({ path: input.path, headers: input.headers, body: input.body }),
	},
	budgetsDeleteBudget: {
		method: 'DELETE',
		route: '/users/{user_guid}/budgets/{budget_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['budgetsDeleteBudget'],
		) => ({ path: input.path, headers: input.headers }),
	},
	goalsListGoals: {
		method: 'GET',
		route: '/users/{user_guid}/goals',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['goalsListGoals'],
		) => ({ path: input.path, query: input.query }),
	},
	goalsCreateGoal: {
		method: 'POST',
		route: '/users/{user_guid}/goals',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['goalsCreateGoal'],
		) => ({ path: input.path, headers: input.headers, body: input.body }),
	},
	goalsReadGoal: {
		method: 'GET',
		route: '/users/{user_guid}/goals/{goal_guid}',
		requestOptions: (input: MXTechnologiesEndpointInputs['goalsReadGoal']) => ({
			path: input.path,
		}),
	},
	goalsUpdateGoal: {
		method: 'PUT',
		route: '/users/{user_guid}/goals/{goal_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['goalsUpdateGoal'],
		) => ({ path: input.path, headers: input.headers, body: input.body }),
	},
	goalsDeleteGoal: {
		method: 'DELETE',
		route: '/users/{user_guid}/goals/{goal_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['goalsDeleteGoal'],
		) => ({ path: input.path, headers: input.headers }),
	},
	goalsRepositionGoals: {
		method: 'PUT',
		route: '/users/{user_guid}/goals/reposition',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['goalsRepositionGoals'],
		) => ({ path: input.path, body: input.body }),
	},
	notificationsListNotifications: {
		method: 'GET',
		route: '/users/{user_guid}/notifications',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['notificationsListNotifications'],
		) => ({ path: input.path, query: input.query }),
	},
	notificationsCreateNotification: {
		method: 'POST',
		route: '/users/{user_guid}/notifications',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['notificationsCreateNotification'],
		) => ({ path: input.path, body: input.body }),
	},
	notificationsReadNotifications: {
		method: 'GET',
		route: '/users/{user_guid}/notifications/{notification_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['notificationsReadNotifications'],
		) => ({ path: input.path }),
	},
	transactionsRepeatingTransactions: {
		method: 'GET',
		route: '/users/{user_guid}/repeating_transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsRepeatingTransactions'],
		) => ({ path: input.path }),
	},
	transactionsReadRepeatingTransaction: {
		method: 'GET',
		route:
			'/users/{user_guid}/repeating_transactions/{repeating_transaction_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsReadRepeatingTransaction'],
		) => ({ path: input.path }),
	},
	insightsListInsightsByTransaction: {
		method: 'GET',
		route: '/users/{user_guid}/transactions/{transaction_guid}/insights',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['insightsListInsightsByTransaction'],
		) => ({ path: input.path, query: input.query }),
	},
	transactionsCreateSplitTransactions: {
		method: 'POST',
		route: '/users/{user_guid}/transactions/{transaction_guid}/split',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsCreateSplitTransactions'],
		) => ({ path: input.path, body: input.body }),
	},
	transactionsDeleteSplitTransactions: {
		method: 'DELETE',
		route: '/users/{user_guid}/transactions/{transaction_guid}/split',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsDeleteSplitTransactions'],
		) => ({ path: input.path }),
	},
	transactionsCreateSplitTransactionsbyAccount: {
		method: 'POST',
		route:
			'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}/split',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsCreateSplitTransactionsbyAccount'],
		) => ({ path: input.path, body: input.body }),
	},
	transactionsDeleteSplitTransactionsbyAccount: {
		method: 'DELETE',
		route:
			'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}/split',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['transactionsDeleteSplitTransactionsbyAccount'],
		) => ({ path: input.path }),
	},
	monthlyCashFlowProfilesReadMonthlyCashFlowProfile: {
		method: 'GET',
		route: '/users/{user_identifier}/monthly_cash_flow_profile',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['monthlyCashFlowProfilesReadMonthlyCashFlowProfile'],
		) => ({ path: input.path }),
	},
	monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile: {
		method: 'PUT',
		route: '/users/{user_identifier}/monthly_cash_flow_profile',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile'],
		) => ({ path: input.path, body: input.body }),
	},
	microdepositsListUserMicrodeposits: {
		method: 'GET',
		route: '/users/{user_guid}/micro_deposits',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['microdepositsListUserMicrodeposits'],
		) => ({ path: input.path }),
	},
	microdepositsCreateMicrodeposit: {
		method: 'POST',
		route: '/users/{user_guid}/micro_deposits',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['microdepositsCreateMicrodeposit'],
		) => ({ path: input.path, body: input.body }),
	},
	microdepositsReadUserMicrodeposit: {
		method: 'GET',
		route: '/users/{user_guid}/micro_deposits/{micro_deposit_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['microdepositsReadUserMicrodeposit'],
		) => ({ path: input.path }),
	},
	microdepositsDeleteMicrodeposit: {
		method: 'DELETE',
		route: '/users/{user_guid}/micro_deposits/{micro_deposit_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['microdepositsDeleteMicrodeposit'],
		) => ({ path: input.path }),
	},
	microdepositsListUserVerifications: {
		method: 'GET',
		route: '/users/{user_guid}/account_verifications',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['microdepositsListUserVerifications'],
		) => ({ path: input.path }),
	},
	rewardsListRewards: {
		method: 'GET',
		route: '/users/{user_identifier}/members/{member_identifier}/rewards',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['rewardsListRewards'],
		) => ({ path: input.path }),
	},
	rewardsAggregateRewards: {
		method: 'POST',
		route: '/users/{user_identifier}/members/{member_identifier}/rewards',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['rewardsAggregateRewards'],
		) => ({ path: input.path }),
	},
	rewardsReadRewards: {
		method: 'GET',
		route:
			'/users/{user_identifier}/members/{member_identifier}/rewards/{reward_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['rewardsReadRewards'],
		) => ({ path: input.path }),
	},
	rewardsCreditCard: {
		method: 'GET',
		route: '/credit_card_products/{credit_card_product_guid}',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['rewardsCreditCard'],
		) => ({ path: input.path }),
	},
	verifiableCredentialsGetIdentityData: {
		method: 'GET',
		route: '/vc/users/{user_guid}/members/{member_guid}/customers',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['verifiableCredentialsGetIdentityData'],
		) => ({ path: input.path }),
	},
	verifiableCredentialsGetAccountsData: {
		method: 'GET',
		route: '/vc/users/{user_guid}/members/{member_guid}/accounts',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['verifiableCredentialsGetAccountsData'],
		) => ({ path: input.path }),
	},
	verifiableCredentialsGetTransactionsData: {
		method: 'GET',
		route: '/vc/users/{user_guid}/accounts/{account_guid}/transactions',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['verifiableCredentialsGetTransactionsData'],
		) => ({ path: input.path, query: input.query }),
	},
	microdepositsVerifyMicrodeposit: {
		method: 'PUT',
		route: '/users/{user_guid}/micro_deposits/{micro_deposit_guid}/verify',
		requestOptions: (
			input: MXTechnologiesEndpointInputs['microdepositsVerifyMicrodeposit'],
		) => ({ path: input.path, body: input.body }),
	},
} as const satisfies {
	[K in keyof MXTechnologiesEndpointInputs]: MXOperationDefinition<K>;
};

export async function executeMXOperation<
	K extends keyof MXTechnologiesEndpointInputs,
>(
	context: { key: string; environment?: MXTechnologiesEnvironment },
	// `unknown` is needed because endpoint callers may provide unvalidated agent input.
	rawInput: unknown,
	inputSchema: z.ZodType<MXTechnologiesEndpointInputs[K]>,
	outputSchema: z.ZodType<MXTechnologiesEndpointOutputs[K]>,
	definition: MXOperationDefinition<K>,
): Promise<MXTechnologiesEndpointOutputs[K]> {
	let input: MXTechnologiesEndpointInputs[K];
	try {
		input = inputSchema.parse(rawInput);
	} catch {
		throw new Error('Invalid MX Platform API input');
	}
	const requestOptions = definition.requestOptions(input);
	// `unknown` because the provider response is untrusted until the matching output schema validates it.
	const response: unknown = await makeMXTechnologiesRequest(
		definition.route,
		context.key,
		{
			method: definition.method,
			environment: context.environment,
			...requestOptions,
		},
	);
	try {
		return outputSchema.parse(response);
	} catch {
		throw new Error(
			'MX Platform API response did not match its documented schema',
		);
	}
}
